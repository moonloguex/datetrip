import type { NextConfig } from "next"
import { withSentryConfig } from "@sentry/nextjs"

const nextConfig: NextConfig = {
  // 상위 폴더에도 package-lock.json이 있어 Next가 루트를 잘못 추측한다. 이 폴더로 고정한다.
  turbopack: { root: __dirname },
  outputFileTracingRoot: __dirname,
  // 브라우저에서 난 오류도 운영과 미리보기를 구분할 수 있게 한다
  env: { NEXT_PUBLIC_VERCEL_ENV: process.env.VERCEL_ENV },
}

const { SENTRY_AUTH_TOKEN, SENTRY_ORG, SENTRY_PROJECT } = process.env

export default withSentryConfig(nextConfig, {
  authToken: SENTRY_AUTH_TOKEN,
  org: SENTRY_ORG,
  project: SENTRY_PROJECT,
  // 소스맵은 오류 위치를 원래 코드로 보여줄 뿐이다. 업로드할 준비가 안 됐으면 건너뛰고 빌드는 계속한다
  sourcemaps: { disable: !(SENTRY_AUTH_TOKEN && SENTRY_ORG && SENTRY_PROJECT) },
  // 빌드 도구의 사용 통계를 Sentry에 보내지 않는다
  telemetry: false,
  silent: true,
})
