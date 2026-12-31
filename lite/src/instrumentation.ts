import * as Sentry from "@sentry/nextjs"
import { startSentry } from "@/lib/sentry"

// Next.js가 서버를 켤 때 한 번 부른다
export function register() {
  startSentry(Sentry.init, process.env.VERCEL_ENV)
}

// 서버 컴포넌트처럼 직접 잡지 않은 서버 오류를 Next.js가 넘겨준다
export const onRequestError = Sentry.captureRequestError
