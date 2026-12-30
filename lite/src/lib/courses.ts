import { cache } from "react"
import { getEditorHash } from "@/lib/editorCookie"
import { prisma } from "@/lib/prisma"

export const PAGE_SIZE = 24

const stops = { orderBy: { order: "asc" } } as const

// 수정 권한에 관한 값은 조회 단계에서 빼서 브라우저로 새어 나갈 길을 없앤다
const omit = { editTokenHash: true, passwordHash: true, passwordFails: true, passwordLockedUntil: true } as const

export async function listCourses({ q, area, page }: { q: string; area: string; page: number }) {
  const contains = { contains: q, mode: "insensitive" } as const
  const rows = await prisma.course.findMany({
    where: {
      ...(area && { area }),
      ...(q && {
        OR: [{ title: contains }, { area: contains }, { note: contains }, { stops: { some: { name: contains } } }],
      }),
    },
    omit,
    include: { stops },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    // 한 개 더 읽어서 다음 페이지가 있는지 COUNT 쿼리 없이 안다
    skip: (page - 1) * PAGE_SIZE,
    take: PAGE_SIZE + 1,
  })
  return { courses: rows.slice(0, PAGE_SIZE), hasNext: rows.length > PAGE_SIZE }
}

export async function listTopAreas(): Promise<string[]> {
  const rows = await prisma.course.groupBy({
    by: ["area"],
    _count: true,
    orderBy: [{ _count: { area: "desc" } }, { area: "asc" }],
    take: 8,
  })
  return rows.map((r) => r.area)
}

// 상세 페이지에서 메타데이터와 본문이 같은 코스를 각각 요청하므로, cache로 한 요청에 쿼리를 한 번만 보낸다
export const getCourse = cache(async (id: string) => {
  const course = await prisma.course.findUnique({
    where: { id },
    omit: { ...omit, passwordHash: false, editTokenHash: false },
    include: { stops },
  })
  if (!course) return null
  // 해시 대신 비밀번호가 있는지, 이 브라우저가 등록했는지만 넘긴다
  const { passwordHash, editTokenHash, ...rest } = course
  return { ...rest, hasPassword: passwordHash !== null, isMine: editTokenHash === (await getEditorHash()) }
})

export type CourseWithStops = Awaited<ReturnType<typeof listCourses>>["courses"][number]
