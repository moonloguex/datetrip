import { parseCourse } from "../src/lib/course"
import { prisma } from "../src/lib/prisma"
import { createEditToken, hashToken } from "../src/lib/secrets"
import { SEED_COURSES } from "./seedCourses"

const AUTHOR = "데이트립 추천"

async function main() {
  // 이미 있는 코스는 건드리지 않아, 운영자가 고친 내용이 다시 실행해도 남는다
  const existing = await prisma.course.findMany({
    where: { id: { in: SEED_COURSES.map((c) => c.id) } },
    select: { id: true },
  })
  const existingIds = new Set(existing.map((c) => c.id))

  const missing = SEED_COURSES.filter((c) => !existingIds.has(c.id)).map(({ id, ...course }) => {
    // 추천 코스도 사용자가 올리는 코스와 같은 규칙을 통과해야 한다
    const parsed = parseCourse({ ...course, author: AUTHOR })
    if (!parsed.ok) throw new Error(`${course.title}: ${parsed.error}`)
    return { id, ...parsed.data }
  })

  // 원격 DB에 코스마다 따로 요청하면 왕복이 수백 번이라 두 번에 몰아 넣는다.
  // 트랜잭션으로 묶어 장소 없는 코스가 남지 않게 한다.
  await prisma.$transaction([
    prisma.course.createMany({
      data: missing.map(({ id, title, area, note, author }) => ({
        id,
        title,
        area,
        note,
        author,
        // 열쇠를 어디에도 남기지 않으므로 사이트에서는 아무도 수정할 수 없다. 운영자는 Prisma Studio로 고친다
        editTokenHash: hashToken(createEditToken()),
      })),
    }),
    prisma.stop.createMany({
      data: missing.flatMap((course) =>
        course.stops.map((stop, i) => ({ ...stop, memo: stop.memo || null, courseId: course.id, order: i + 1 })),
      ),
    }),
  ])

  console.log(`추천 코스 ${missing.length}개를 추가했어요 (이미 있던 코스 ${existingIds.size}개는 그대로)`)
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
