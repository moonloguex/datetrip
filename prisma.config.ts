import { defineConfig } from "prisma/config"

// Prisma 설정 파일이 있으면 .env를 자동으로 읽지 않는다.
// Next.js와 같은 파일을 쓰도록 직접 읽고, 파일이 없는 배포 환경에서는 넘어간다.
for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file)
  } catch {}
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  engine: "classic",
  datasource: {
    // env()는 값이 없으면 예외를 던져 npm install(postinstall의 generate)까지 실패시킨다.
    // generate에는 DB가 필요 없으므로 빈 값을 허용한다.
    url: process.env.LITE_DATABASE_URL ?? "",
  },
})
