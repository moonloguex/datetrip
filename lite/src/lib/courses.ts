import { cache } from "react"
import { getEditorHash } from "@/lib/editorCookie"
import { prisma } from "@/lib/prisma"

// 지도에 한꺼번에 표시할 최대 개수. 넘으면 최근 코스부터 보여주고 나머지는 검색으로 찾는다
export const MAX_COURSES = 300

// 수정 권한에 관한 값은 조회 단계에서 빼서 브라우저로 새어 나갈 길을 없앤다
const omit = { editTokenHash: true, passwordHash: true, passwordFails: true, passwordLockedUntil: true } as const

/** 목록과 지도에 필요한 값만 읽는다. 최대 300개를 브라우저로 보내므로 메모 등은 상세 화면에서만 읽는다. */
export async function listCourses({ q, area }: { q: string; area: string }) {
  const contains = { contains: q, mode: "insensitive" } as const
  return prisma.course.findMany({
    where: {
      hiddenAt: null,
      ...(area && { area }),
      ...(q && {
        OR: [{ title: contains }, { area: contains }, { note: contains }, { stops: { some: { name: contains } } }],
      }),
    },
    select: {
      id: true,
      title: true,
      note: true,
      area: true,
      stops: {
        select: { order: true, name: true, latitude: true, longitude: true },
        orderBy: { order: "asc" },
      },
    },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: MAX_COURSES,
  })
}

export type CourseSummary = Awaited<ReturnType<typeof listCourses>>[number]

export async function listTopAreas(): Promise<string[]> {
  const rows = await prisma.course.groupBy({
    by: ["area"],
    where: { hiddenAt: null },
    _count: true,
    orderBy: [{ _count: { area: "desc" } }, { area: "asc" }],
    take: 8,
  })
  return rows.map((r) => r.area)
}

// 상세 페이지에서 메타데이터와 본문이 같은 코스를 각각 요청하므로, cache로 한 요청에 쿼리를 한 번만 보낸다
export const getCourse = cache(async (id: string) => {
  const course = await prisma.course.findUnique({
    where: { id, hiddenAt: null },
    omit: { ...omit, passwordHash: false, editTokenHash: false },
    include: { stops: { orderBy: { order: "asc" } } },
  })
  if (!course) return null
  // 해시 대신 비밀번호가 있는지, 이 브라우저가 등록했는지만 넘긴다
  const { passwordHash, editTokenHash, ...rest } = course
  return { ...rest, hasPassword: passwordHash !== null, isMine: editTokenHash === (await getEditorHash()) }
})
