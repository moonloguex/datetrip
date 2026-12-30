"use server"

import { randomBytes } from "node:crypto"
import { headers } from "next/headers"
import { revalidatePath } from "next/cache"
import { deriveArea, parseCourse } from "@/lib/course"
import { createDeleteToken, hashToken, matchesToken } from "@/lib/deleteToken"
import { prisma } from "@/lib/prisma"
import { isAllowed } from "@/lib/rateLimit"

type CreateResult = { ok: true; id: string; deleteToken: string } | { ok: false; error: string }

export async function createCourse(input: unknown): Promise<CreateResult> {
  const parsed = parseCourse(input)
  if (!parsed.ok) return parsed

  // 입력 실수로 등록 횟수를 쓰지 않도록 검증 뒤에 확인한다
  if (!(await isAllowed("create", await headers()))) {
    return { ok: false, error: "짧은 시간에 너무 많이 등록했어요. 10분 뒤에 다시 시도해주세요" }
  }

  const { title, note, author, stops } = parsed.data
  // 제목으로 주소를 만들면 충돌 처리가 필요하다. 짧은 무작위 값(8바이트)은 겹칠 일이 사실상 없다
  const id = randomBytes(8).toString("base64url")
  const deleteToken = createDeleteToken()

  try {
    await prisma.course.create({
      data: {
        id,
        title,
        note: note || null,
        author: author || null,
        area: deriveArea(stops.map((s) => s.address)),
        deleteTokenHash: hashToken(deleteToken),
        stops: { create: stops.map((s, i) => ({ ...s, memo: s.memo || null, order: i + 1 })) },
      },
    })
  } catch (error) {
    console.error("[createCourse] 저장 실패:", error)
    return { ok: false, error: "저장하지 못했어요. 잠시 후 다시 시도해주세요" }
  }

  revalidatePath("/")
  return { ok: true, id, deleteToken }
}

export async function deleteCourse(id: unknown, token: unknown): Promise<{ ok: boolean }> {
  if (typeof id !== "string" || typeof token !== "string") return { ok: false }

  try {
    const course = await prisma.course.findUnique({ where: { id }, select: { deleteTokenHash: true } })
    if (!course || !matchesToken(token, course.deleteTokenHash)) return { ok: false }
    // 동시에 두 번 눌러도 오류가 나지 않도록 delete 대신 deleteMany를 쓴다
    await prisma.course.deleteMany({ where: { id } })
  } catch (error) {
    console.error("[deleteCourse] 삭제 실패:", error)
    return { ok: false }
  }

  revalidatePath("/")
  return { ok: true }
}
