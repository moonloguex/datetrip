import { after } from "next/server"
import * as Sentry from "@sentry/nextjs"

/** Vercel은 응답을 보내면 서버를 멈출 수 있다. 보내던 기록이 사라지지 않도록 끝날 때까지 기다리게 한다. */
function waitForSending() {
  if (!Sentry.isInitialized()) return
  try {
    after(async () => {
      await Sentry.flush(2000)
    })
  } catch {
    // after는 요청을 처리하는 동안에만 쓸 수 있다. 그 밖에서는 Sentry가 알아서 보낸다
  }
}

type Extra = { courseId?: string }

/**
 * 서버 로그와 Sentry에 함께 남긴다. 코스 내용이나 비밀번호는 넘기지 않는다.
 * extra의 타입을 코스 id로 좁혀 둔 이유도 실수로 입력값을 통째로 넣지 못하게 하려는 것이다.
 */
export function reportError(where: string, message: string, error: unknown, extra: Extra = {}) {
  console.error(`[${where}] ${message}:`, error)
  Sentry.captureException(error, { tags: { where }, extra })
  waitForSending()
}

/** 예외 객체가 없는 문제(설정 누락, 외부 서비스의 오류 응답 등)를 남긴다. */
export function reportProblem(where: string, message: string, level: "warning" | "error" = "warning") {
  console.error(`[${where}] ${message}`)
  Sentry.captureMessage(`[${where}] ${message}`, { level, tags: { where } })
  waitForSending()
}
