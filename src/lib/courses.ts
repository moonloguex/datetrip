import { cache } from "react"
import { Prisma } from "@prisma/client"
import { prisma } from "@/lib/prisma"
import { getEditorHash } from "@/lib/editAccess"

const PAGE_SIZE = 12

const placesInOrder = { orderBy: { order: "asc" } } as const

export async function listCourses(options: { region?: string; mine?: boolean; page: number }) {
  const editorHash = options.mine ? await getEditorHash() : null
  if (options.mine && !editorHash) return { courses: [], hasNext: false }

  const rows = await prisma.course.findMany({
    // 내 코스에는 가려진 것도 보여준다. 말없이 사라지면 작성자가 이유를 알 수 없다
    where: editorHash
      ? { editorHashes: { has: editorHash } }
      : { hiddenAt: null, region: options.region },
    select: {
      id: true,
      title: true,
      region: true,
      description: true,
      hiddenAt: true,
      createdAt: true,
      places: { ...placesInOrder, select: { name: true } },
    },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    skip: (options.page - 1) * PAGE_SIZE,
    // 전체 개수를 세지 않고 다음 페이지 유무만 알기 위해 하나 더 가져온다
    take: PAGE_SIZE + 1,
  })
  return { courses: rows.slice(0, PAGE_SIZE), hasNext: rows.length > PAGE_SIZE }
}

/**
 * 코스 하나. 가려진 코스는 수정 권한이 있는 브라우저에서만 보인다.
 * 해시 값들은 여기서 걷어내 화면 쪽으로 나가지 않게 한다.
 * cache: 같은 요청에서 메타데이터와 본문이 각각 불러도 DB는 한 번만 조회한다.
 */
export const getCourse = cache(async (id: string) => {
  const [row, editorHash] = await Promise.all([
    prisma.course.findUnique({ where: { id }, include: { places: placesInOrder } }),
    getEditorHash(),
  ])
  if (!row) return null

  const canEdit = editorHash !== null && row.editorHashes.includes(editorHash)
  if (row.hiddenAt && !canEdit) return null

  return {
    id: row.id,
    title: row.title,
    region: row.region,
    description: row.description,
    createdAt: row.createdAt,
    isHidden: row.hiddenAt !== null,
    canEdit,
    hasPin: row.pinHash !== null,
    places: row.places.map(({ id, name, memo, latitude, longitude, kakaoPlaceId }) => ({
      id, name, memo, latitude, longitude, kakaoPlaceId,
    })),
  }
})

export type CourseDetail = NonNullable<Awaited<ReturnType<typeof getCourse>>>

const FREE_ATTEMPTS = 5

/**
 * 비밀번호를 확인하기 전에 시도 횟수를 먼저 올린다.
 * "읽고 → 비교하고 → 올리기" 순서로 하면 동시에 수천 건을 보냈을 때 모두 0회로 읽혀 잠금이 뚫린다.
 * UPDATE 한 문장은 행 잠금 덕분에 하나씩 처리된다.
 *
 * 5번째부터 15분, 30분, 1시간… 최대 24시간 잠근다. 맞히면 unlockCourse가 0으로 되돌린다.
 */
export async function reservePinAttempt(courseId: string): Promise<boolean> {
  const updated = await prisma.$executeRaw(Prisma.sql`
    UPDATE "Course"
    SET "pinFailCount" = "pinFailCount" + 1,
        "pinLockedUntil" = CASE
          WHEN "pinFailCount" + 1 >= ${FREE_ATTEMPTS}
          THEN (now() AT TIME ZONE 'utc')
            + LEAST(15 * power(2, LEAST("pinFailCount" + 1 - ${FREE_ATTEMPTS}, 10)), 1440) * interval '1 minute'
          ELSE NULL
        END
    WHERE "id" = ${courseId}
      AND ("pinLockedUntil" IS NULL OR "pinLockedUntil" <= (now() AT TIME ZONE 'utc'))
  `)
  return updated === 1
}
