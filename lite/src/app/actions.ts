"use server"

import { randomBytes } from "node:crypto"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"
import type { Prisma } from "@prisma/client"
import { alertCourse, alertCreateLimit } from "@/lib/alert"
import { isPassword, parseCourse, REPORT_REASONS, type CourseInput, type ReportReason } from "@/lib/course"
import { authorize } from "@/lib/editAuth"
import { ensureEditorHash, getEditorHash } from "@/lib/editorCookie"
import { prisma } from "@/lib/prisma"
import { GLOBAL_KEY, isAllowed, isAllowedKey } from "@/lib/rateLimit"
import { reportError } from "@/lib/report"
import { hashPassword, hashToken } from "@/lib/secrets"

type Failure = { ok: false; error: string }
type CreateResult = { ok: true; id: string } | Failure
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

  // IP당 검사 뒤에 확인해야 한 사람이 막힌 요청을 반복해 전체 상한까지 써 버리지 못한다
  if (!(await isAllowedKey("createGlobal", GLOBAL_KEY))) {
    alertCreateLimit()
    return fail("지금 등록이 몰려서 잠시 쉬고 있어요. 조금 뒤에 다시 시도해주세요")
  }

  // 제목으로 주소를 만들면 충돌 처리가 필요하다. 짧은 무작위 값(8바이트)은 겹칠 일이 사실상 없다
  const id = randomBytes(8).toString("base64url")

  try {
    await prisma.course.create({
      data: {
        id,
        ...toCourseData(parsed.data),
        editTokenHash: await ensureEditorHash(),
        passwordHash: password ? await hashPassword(password) : null,
        stops: { create: toStopData(parsed.data) },
      },
    })
  } catch (error) {
    reportError("createCourse", "저장 실패", error, { courseId: id })
    return fail("저장하지 못했어요. 잠시 후 다시 시도해주세요")
  }

  alertCourse(id, "📍 새 코스")
  revalidatePath("/")
  return { ok: true, id }
}

/** 권한 확인과 변경을 한 트랜잭션에서 처리한다. */
async function changeCourse(
  id: unknown,
  password: unknown,
  change: (tx: Prisma.TransactionClient, id: string) => Promise<unknown>,
): Promise<Result> {
  if (typeof id !== "string") return fail("코스를 찾을 수 없어요")
  if (!(await isAllowed("edit", await headers()))) {
    return fail("짧은 시간에 너무 많이 시도했어요. 10분 뒤에 다시 시도해주세요")
  }
  const editorHash = await getEditorHash()
  try {
    const error = await prisma.$transaction(async (tx) => {
      const denied = await authorize(tx, id, editorHash, password)
      if (!denied) await change(tx, id)
      return denied
    })
    if (error) return fail(error)
  } catch (error) {
    reportError("changeCourse", "실패", error, { courseId: id })
    return fail("처리하지 못했어요. 잠시 후 다시 시도해주세요")
  }
  // 계속 쓰는 작성자의 쿠키가 만료되지 않도록 수명을 늘린다
  if (editorHash) await ensureEditorHash()
  revalidatePath("/")
  revalidatePath(`/c/${id}`)
  return { ok: true }
}

export async function updateCourse(id: unknown, password: unknown, input: unknown): Promise<Result> {
  const parsed = parseCourse(input)
  if (!parsed.ok) return parsed
  const result = await changeCourse(id, password, async (tx, courseId) => {
    // 순서 변경·추가·삭제를 따로 비교하는 것보다 통째로 바꾸는 편이 단순하다. 트랜잭션이라 중간 상태는 보이지 않는다
    await tx.stop.deleteMany({ where: { courseId } })
    await tx.course.update({
      where: { id: courseId },
      data: { ...toCourseData(parsed.data), stops: { create: toStopData(parsed.data) } },
    })
  })
  // 멀쩡한 코스를 올린 뒤 광고로 바꾸는 경우를 놓치지 않는다
  if (result.ok) alertCourse(String(id), "✏️ 코스 수정")
  return result
}

export async function deleteCourse(id: unknown, password: unknown): Promise<Result> {
  return changeCourse(id, password, (tx, courseId) => tx.course.delete({ where: { id: courseId } }))
}

export async function reportCourse(id: unknown, reason: unknown): Promise<Result> {
  if (typeof id !== "string" || typeof reason !== "string" || !Object.hasOwn(REPORT_REASONS, reason)) {
    return fail("신고 이유를 골라주세요")
  }
  if (!(await isAllowed("report", await headers()))) {
    return fail("짧은 시간에 너무 많이 신고했어요. 10분 뒤에 다시 시도해주세요")
  }
  try {
    if (!(await prisma.course.findUnique({ where: { id, hiddenAt: null }, select: { id: true } }))) return fail("이미 삭제된 코스예요")
    await prisma.report.create({ data: { courseId: id, reason } })
    const count = await prisma.report.count({ where: { courseId: id } })
    alertCourse(id, `🚨 신고 ${count}번째: ${REPORT_REASONS[reason as ReportReason]}`)
  } catch (error) {
    reportError("reportCourse", "실패", error, { courseId: id })
    return fail("신고하지 못했어요. 잠시 후 다시 시도해주세요")
  }
  return { ok: true }
}

/** 예전 수정 권한을 옮기기 전에 이 브라우저의 쿠키를 준비한다. */
export async function prepareEditor(): Promise<void> {
  await ensureEditorHash()
}

const MAX_CLAIMS = 100

/** 예전에 localStorage로 보관하던 코스별 열쇠를 확인해, 그 코스의 수정 권한을 지금 브라우저의 쿠키로 옮긴다. */
export async function claimCourses(tokens: unknown): Promise<boolean> {
  const editTokenHash = await getEditorHash()
  // 쿠키를 막아 둔 브라우저다. 예전 열쇠를 지우지 않도록 실패로 알린다
  if (!editTokenHash) return false
  if (typeof tokens !== "object" || tokens === null) return true
  if (!(await isAllowed("edit", await headers()))) return false

  const entries = Object.entries(tokens).slice(0, MAX_CLAIMS)
  try {
    // 열쇠가 맞는 코스만 바뀐다. 확인과 변경이 한 쿼리라 그 사이에 값이 달라질 틈이 없다
    await prisma.$transaction(
      entries
        .filter((entry): entry is [string, string] => typeof entry[1] === "string")
        .map(([id, token]) =>
          prisma.course.updateMany({ where: { id, editTokenHash: hashToken(token) }, data: { editTokenHash } }),
        ),
    )
  } catch (error) {
    reportError("claimCourses", "실패", error)
    return false
  }
  return true
}
