import { cache } from "react"
import { prisma } from "@/lib/prisma"

export const PAGE_SIZE = 24

const stops = { orderBy: { order: "asc" } } as const

// deleteTokenHash는 화면에 필요 없으므로 조회 단계에서 빼서 브라우저로 새어 나갈 길을 없앤다
const omit = { deleteTokenHash: true } as const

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
export const getCourse = cache((id: string) =>
  prisma.course.findUnique({ where: { id }, omit, include: { stops } }),
)

export type CourseWithStops = NonNullable<Awaited<ReturnType<typeof getCourse>>>
