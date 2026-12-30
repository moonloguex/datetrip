"use server"

import { headers } from "next/headers"
import { revalidatePath } from "next/cache"
import { init } from "@paralleldrive/cuid2"
import { Prisma } from "@prisma/client"
import { prisma } from "@/lib/prisma"
import { parseCourseInput, parsePin, type CourseInput } from "@/lib/courseInput"
import { reservePinAttempt } from "@/lib/courses"
import { ensureEditorHash, getEditorHash } from "@/lib/editAccess"
import { checkRateLimit, getClientIp, type RateLimitKind } from "@/lib/ratelimit"
import { REPORT_REASONS } from "@/lib/reportReasons"
import { hashPin, keyedHash, verifyPin } from "@/lib/secret"

type Result<T = object> = ({ ok: true } & T) | { ok: false; error: string }

const createCourseId = init({ length: 10 })

// 서로 다른 IP 3곳이 신고하면 운영자가 보기 전까지 가린다
const REPORTS_TO_HIDE = 3

const fail = (error: string) => ({ ok: false, error }) as const

async function limit(kind: RateLimitKind) {
  return checkRateLimit(kind, getClientIp(await headers()))
}

function placeRows(places: CourseInput["places"]) {
  return places.map((place, order) => ({ ...place, order }))
}

/** 이 브라우저가 수정할 수 있는 코스인지를 where 조건에 넣어, 확인과 변경 사이에 틈이 없게 한다. */
async function editableWhere(id: unknown): Promise<Prisma.CourseWhereUniqueInput | null> {
  const editorHash = await getEditorHash()
  if (!editorHash || typeof id !== "string") return null
  return { id, editorHashes: { has: editorHash } }
}

const NO_ACCESS = "이 브라우저에는 수정 권한이 없어요"

function isNotFound(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025"
}

export async function createCourse(rawInput: unknown, rawPin: unknown): Promise<Result<{ id: string }>> {
  const input = parseCourseInput(rawInput)
  if (!input.ok) return input
  const pin = parsePin(rawPin)
  if (!pin.ok) return pin

  // 입력 실수로 등록 한도를 쓰지 않도록 검증 뒤에 센다
  const blocked = await limit("create")
  if (blocked) return fail(blocked)

  const { places, ...fields } = input.data
  const { id } = await prisma.course.create({
    data: {
      ...fields,
      id: createCourseId(),
      pinHash: pin.data ? await hashPin(pin.data) : null,
      editorHashes: [await ensureEditorHash()],
      places: { create: placeRows(places) },
    },
    select: { id: true },
  })
  revalidatePath("/")
  return { ok: true, id }
}

export async function updateCourse(id: unknown, rawInput: unknown): Promise<Result> {
  const input = parseCourseInput(rawInput)
  if (!input.ok) return input
  const where = await editableWhere(id)
  if (!where) return fail(NO_ACCESS)
  const blocked = await limit("update")
  if (blocked) return fail(blocked)

  const { places, ...fields } = input.data
  try {
    // 순서·추가·삭제를 따로 맞춰 보는 대신 장소를 통째로 바꾼다. 중첩 쓰기는 한 트랜잭션으로 처리된다
    await prisma.course.update({
      where,
      data: { ...fields, places: { deleteMany: {}, create: placeRows(places) } },
    })
  } catch (error) {
    if (isNotFound(error)) return fail(NO_ACCESS)
    throw error
  }
  revalidatePath("/")
  return { ok: true }
}

export async function deleteCourse(id: unknown): Promise<Result> {
  const where = await editableWhere(id)
  if (!where) return fail(NO_ACCESS)
  try {
    await prisma.course.delete({ where })
  } catch (error) {
    if (isNotFound(error)) return fail(NO_ACCESS)
    throw error
  }
  revalidatePath("/")
  return { ok: true }
}

/** 다른 기기에서 비밀번호를 맞히면 그 브라우저도 수정 권한 목록에 넣는다. */
export async function unlockCourse(id: unknown, rawPin: unknown): Promise<Result> {
  const pin = parsePin(rawPin)
  if (!pin.ok) return pin
  if (!pin.data || typeof id !== "string") return fail("비밀번호 4자리를 입력해 주세요")
  const blocked = await limit("unlock")
  if (blocked) return fail(blocked)

  const course = await prisma.course.findUnique({ where: { id }, select: { pinHash: true } })
  if (!course?.pinHash) return fail("비밀번호가 설정되지 않은 코스예요")
  if (!(await reservePinAttempt(id))) {
    return fail("비밀번호를 여러 번 틀려 잠겼어요. 나중에 다시 시도해 주세요")
  }
  if (!(await verifyPin(pin.data, course.pinHash))) return fail("비밀번호가 맞지 않아요")

  await prisma.course.update({
    where: { id },
    data: {
      pinFailCount: 0,
      pinLockedUntil: null,
      editorHashes: { push: await ensureEditorHash() },
    },
  })
  revalidatePath(`/c/${id}`)
  return { ok: true }
}

export async function reportCourse(id: unknown, rawReason: unknown): Promise<Result> {
  const reason = REPORT_REASONS.find((r) => r === rawReason)
  if (!reason || typeof id !== "string") return fail("신고 이유를 골라 주세요")
  const blocked = await limit("report")
  if (blocked) return fail(blocked)

  const reporterHash = keyedHash("reporter", getClientIp(await headers()))
  try {
    await prisma.courseReport.create({ data: { courseId: id, reporterHash, reason } })
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === "P2002") return fail("이미 신고한 코스예요")
      if (error.code === "P2003") return fail("삭제된 코스예요")
    }
    throw error
  }

  // 신고 저장과 한 트랜잭션으로 묶지 않는다. 동시에 들어온 신고끼리는 커밋 전 서로를 볼 수 없어
  // 둘 다 "아직 모자람"으로 셀 수 있다. 저장이 끝난 뒤 세면 마지막 신고가 반드시 전부 본다
  const count = await prisma.courseReport.count({ where: { courseId: id } })
  if (count >= REPORTS_TO_HIDE) {
    await prisma.course.updateMany({
      where: { id, hiddenAt: null },
      data: { hiddenAt: new Date() },
    })
    revalidatePath("/")
  }
  return { ok: true }
}
