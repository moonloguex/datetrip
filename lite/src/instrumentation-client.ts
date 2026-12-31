import * as Sentry from "@sentry/nextjs"
import { startSentry } from "@/lib/sentry"

// VERCEL_ENV는 브라우저에서 읽을 수 없어 next.config.ts에서 이 이름으로 넘긴다.
// 화면 녹화(Replay)는 입력 중인 내용까지 남길 수 있어 켜지 않는다.
startSentry(Sentry.init, process.env.NEXT_PUBLIC_VERCEL_ENV)

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart
