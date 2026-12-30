// 신고 처리용 운영 명령. 로그인이 없는 서비스라 관리자 화면 대신 DB 접속 권한을 가진 사람만 쓸 수 있게 했다.
//
//   npm run moderate                  신고된 코스 목록
//   npm run moderate hide <id>        가리기
//   npm run moderate restore <id>     다시 공개 (쌓인 신고도 지워 0부터 다시 센다)
//   npm run moderate delete <id>      영구 삭제

for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file)
  } catch {}
}

import { prisma } from "@/lib/prisma"

async function main() {
  const [command = "list", id] = process.argv.slice(2)

  if (command === "list") {
    const courses = await prisma.course.findMany({
      where: { OR: [{ reports: { some: {} } }, { hiddenAt: { not: null } }] },
      include: { reports: true, places: { orderBy: { order: "asc" } } },
      orderBy: { createdAt: "desc" },
    })
    for (const c of courses) {
      console.log(`${c.id}  ${c.hiddenAt ? "[가려짐]" : "[공개]"}  신고 ${c.reports.length}건  ${c.title}`)
      if (c.description) console.log(`    소개: ${c.description}`)
      console.log(`    장소: ${c.places.map((p) => (p.memo ? `${p.name} (${p.memo})` : p.name)).join(" → ")}`)
      console.log(`    이유: ${c.reports.map((r) => r.reason).join(", ") || "-"}`)
    }
    console.log(`총 ${courses.length}개`)
    return
  }

  if (!id) throw new Error("코스 ID가 필요합니다")
  if (command === "hide") {
    await prisma.course.update({ where: { id }, data: { hiddenAt: new Date() } })
  } else if (command === "restore") {
    await prisma.course.update({ where: { id }, data: { hiddenAt: null, reports: { deleteMany: {} } } })
  } else if (command === "delete") {
    await prisma.course.delete({ where: { id } })
  } else {
    throw new Error(`모르는 명령입니다: ${command}`)
  }
  console.log(`${command} 완료: ${id}`)
}

main()
  .catch((error) => {
    console.error(error)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
