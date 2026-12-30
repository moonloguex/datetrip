"use server"

import { randomBytes } from "node:crypto"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"
import type { Prisma } from "@prisma/client"
import { isPassword, parseCourse, REPORT_REASONS, type CourseInput } from "@/lib/course"
import { authorize, type Credential } from "@/lib/editAuth"
import { prisma } from "@/lib/prisma"
import { isAllowed } from "@/lib/rateLimit"
import { createEditToken, hashPassword, hashToken } from "@/lib/secrets"

type Failure = { ok: false; error: string }
type CreateResult = { ok: true; id: string; editToken: string } | Failure
type Result = { ok: true } | Failure

const fail = (error: string): Failure => ({ ok: false, error })

const toCourseData = ({ title, area, note, author }: CourseInput) => ({
  title,
  area,
  note: note || null,
  author: author || null,
})

const toStopData = ({ stops }: CourseInput) =>
  stops.map((s, i) => ({ ...s, memo: s.memo || null, order: i + 1 }))

export async function createCourse(input: unknown, password: unknown): Promise<CreateResult> {
  const parsed = parseCourse(input)
  if (!parsed.ok) return parsed
  if (password !== "" && !isPassword(password)) return fail("비밀번호는 숫자 4자리로 적어주세요")

  // 입력 실수로 등록 횟수를 쓰지 않도록 검증 뒤에 확인한다
  if (!(await isAllowed("create", await headers()))) {
    return fail("짧은 시간에 너무 많이 등록했어요. 10분 뒤에 다시 시도해주세요")
  }

  // 제목으로 주소를 만들면 충돌 처리가 필요하다. 짧은 무작위 값(8바이트)은 겹칠 일이 사실상 없다
  const id = randomBytes(8).toString("base64url")
  const editToken = createEditToken()

  try {
    await prisma.course.create({
      data: {
        id,
        ...toCourseData(parsed.data),
        editTokenHash: hashToken(editToken),
        passwordHash: password ? await hashPassword(password) : null,
        stops: { create: toStopData(parsed.data) },
      },
    })
  } catch (error) {
    console.error("[createCourse] 저장 실패:", error)
    return fail("저장하지 못했어요. 잠시 후 다시 시도해주세요")
  }

  revalidatePath("/")
  return { ok: true, id, editToken }
}

/** 권한 확인과 변경을 한 트랜잭션에서 처리한다. */
async function changeCourse(
  id: unknown,
  credential: Credential,
  change: (tx: Prisma.TransactionClient, id: string) => Promise<unknown>,
): Promise<Result> {
  if (typeof id !== "string") return fail("코스를 찾을 수 없어요")
  if (!(await isAllowed("edit", await headers()))) {
    return fail("짧은 시간에 너무 많이 시도했어요. 10분 뒤에 다시 시도해주세요")
  }
  try {
    const error = await prisma.$transaction(async (tx) => {
      const denied = await authorize(tx, id, credential)
      if (!denied) await change(tx, id)
      return denied
    })
    if (error) return fail(error)
  } catch (error) {
    console.error("[changeCourse] 실패:", error)
    return fail("처리하지 못했어요. 잠시 후 다시 시도해주세요")
  }
  revalidatePath("/")
  revalidatePath(`/c/${id}`)
  return { ok: true }
}

export async function updateCourse(id: unknown, credential: Credential, input: unknown): Promise<Result> {
  const parsed = parseCourse(input)
  if (!parsed.ok) return parsed
  return changeCourse(id, credential, async (tx, courseId) => {
    // 순서 변경·추가·삭제를 따로 비교하는 것보다 통째로 바꾸는 편이 단순하다. 트랜잭션이라 중간 상태는 보이지 않는다
    await tx.stop.deleteMany({ where: { courseId } })
    await tx.course.update({
      where: { id: courseId },
      data: { ...toCourseData(parsed.data), stops: { create: toStopData(parsed.data) } },
    })
  })
}

export async function deleteCourse(id: unknown, credential: Credential): Promise<Result> {
  return changeCourse(id, credential, (tx, courseId) => tx.course.delete({ where: { id: courseId } }))
}

export async function reportCourse(id: unknown, reason: unknown): Promise<Result> {
  if (typeof id !== "string" || typeof reason !== "string" || !Object.hasOwn(REPORT_REASONS, reason)) {
    return fail("신고 이유를 골라주세요")
  }
  if (!(await isAllowed("report", await headers()))) {
    return fail("짧은 시간에 너무 많이 신고했어요. 10분 뒤에 다시 시도해주세요")
  }
  try {
    if (!(await prisma.course.findUnique({ where: { id }, select: { id: true } }))) return fail("이미 삭제된 코스예요")
    await prisma.report.create({ data: { courseId: id, reason } })
  } catch (error) {
    console.error("[reportCourse] 실패:", error)
    return fail("신고하지 못했어요. 잠시 후 다시 시도해주세요")
  }
  return { ok: true }
}
