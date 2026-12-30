// IP당 횟수 제한 (Upstash Redis).
// 서버리스 함수는 요청마다 다른 인스턴스에서 돌 수 있어 메모리에 센 횟수는 맞지 않는다.
//
// - 개발 환경에서 키가 없으면 제한 없이 통과
// - production에서 키가 없으면 차단. 로그인이 없어 이 제한이 유일한 스팸 방어선이므로
//   설정을 빠뜨린 채 열리는 것을 막는다
// - Redis 일시 장애는 통과. 잠깐의 스팸보다 정상 등록을 잃는 손해가 크다

import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

type Window = Parameters<typeof Ratelimit.slidingWindow>[1]

// 통신사·카페 와이파이는 여러 사람이 IP 하나를 같이 쓰므로 1~2회로 조이지 않는다
const RULES = {
  create: [5, "1 h"],
  update: [30, "1 h"],
  unlock: [10, "10 m"],
  report: [10, "1 h"],
  search: [40, "1 m"],
} as const satisfies Record<string, readonly [number, Window]>

export type RateLimitKind = keyof typeof RULES

const limiters = new Map<RateLimitKind, Ratelimit>()

function getLimiter(kind: RateLimitKind): Ratelimit | null {
  const url = process.env.UPSTASH_REDIS_REST_URL
  const token = process.env.UPSTASH_REDIS_REST_TOKEN
  if (!url || !token) return null

  let limiter = limiters.get(kind)
  if (!limiter) {
    const [count, window] = RULES[kind]
    limiter = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(count, window),
      // 켜면 방문자 IP가 든 통계가 만료 없이 쌓인다
      analytics: false,
      timeout: 2000,
      prefix: `datetrip-lite:${kind}`,
    })
    limiters.set(kind, limiter)
  }
  return limiter
}

// Vercel이 이 헤더를 실제 접속 IP로 덮어쓰므로 방문자가 위조할 수 없다.
// 다른 곳에 배포한다면 앞단 프록시가 같은 일을 하는지 확인해야 한다.
export function getClientIp(headers: Pick<Headers, "get">): string {
  return headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
}

/** 통과하면 null, 막히면 사용자에게 보여줄 문구. */
export async function checkRateLimit(kind: RateLimitKind, ip: string): Promise<string | null> {
  const limiter = getLimiter(kind)
  if (!limiter) {
    if (process.env.NODE_ENV !== "production") return null
    console.error("[ratelimit] UPSTASH_REDIS_REST_URL/TOKEN이 없어 요청을 막았습니다")
    return "지금은 이 기능을 쓸 수 없어요"
  }

  try {
    const { success, reason } = await limiter.limit(ip)
    if (reason === "timeout") console.error("[ratelimit] 응답 시간 초과, 통과 처리")
    return success ? null : "요청이 너무 많아요. 잠시 뒤에 다시 시도해 주세요"
  } catch (error) {
    console.error("[ratelimit] 확인 실패, 통과 처리:", error)
    return null
  }
}
