// Upstash Ratelimit + Redis.
// 환경변수 없으면 graceful pass — dev 또는 셋업 전 환경에서 막힘 없이 동작.
// production에서 UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN 설정 시 자동 활성화.
//
// 정책 (모두 IP당 sliding window):
//   - /api/*    : 분당 60회 (실제 사용 패턴엔 영향 없음)
//   - 문의 폼   : 10분당 5회. 통신사·회사 공유 IP 뒤의 여러 사용자를 고려해 1~2회로 조이지 않음

import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

const url = process.env.UPSTASH_REDIS_REST_URL
const token = process.env.UPSTASH_REDIS_REST_TOKEN

export const hasRateLimitEnabled = !!url && !!token

let _ratelimit: Ratelimit | null = null
let _inquiryRatelimit: Ratelimit | null = null

function getRatelimit(): Ratelimit | null {
  if (!hasRateLimitEnabled) return null
  if (!_ratelimit) {
    _ratelimit = new Ratelimit({
      redis: new Redis({ url: url!, token: token! }),
      limiter: Ratelimit.slidingWindow(60, "1 m"),
      // analytics를 켜면 방문자 IP가 든 통계가 만료 없이 쌓여, 개인정보처리방침의 자동 만료(약 20분)와 어긋남.
      // Upstash 대시보드 통계용일 뿐 제한 동작에는 쓰이지 않음
      analytics: false,
      // 모든 /api/* 요청이 이 확인을 기다림. Redis 장애 때 재시도(약 4초)를 다 기다리지 않고 통과시킴
      timeout: 1000,
      prefix: "datetrip:ratelimit",
    })
  }
  return _ratelimit
}

function getInquiryRatelimit(): Ratelimit | null {
  if (!hasRateLimitEnabled) return null
  if (!_inquiryRatelimit) {
    _inquiryRatelimit = new Ratelimit({
      redis: new Redis({ url: url!, token: token! }),
      limiter: Ratelimit.slidingWindow(5, "10 m"),
      // prefix를 분리하지 않으면 /api/* 호출 횟수가 문의 한도를 소모함
      prefix: "datetrip:ratelimit:inquiry",
    })
  }
  return _inquiryRatelimit
}

export function getClientIp(headers: Pick<Headers, "get">): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "unknown"
  )
}

export async function checkRateLimit(identifier: string): Promise<{
  success: boolean
  remaining: number
  reset: number
}> {
  const ratelimit = getRatelimit()
  if (!ratelimit) {
    return { success: true, remaining: 999, reset: 0 }
  }

  try {
    const result = await ratelimit.limit(identifier)
    // timeout은 예외 없이 통과로 처리되므로, 제한이 꺼진 사실을 알 수 있게 따로 남김
    if (result.reason === "timeout") {
      console.error("[ratelimit] Redis 응답 시간 초과, 통과 처리")
    }
    return {
      success: result.success,
      remaining: result.remaining,
      reset: result.reset,
    }
  } catch (error) {
    // proxy에서 예외가 나면 로그인(/api/auth/*)까지 전부 500이 됨.
    // 제한이 잠시 풀리는 것보다 서비스 전체가 멈추는 손해가 커서 통과시킴
    console.error("[ratelimit] API 한도 확인 실패, 통과 처리:", error)
    return { success: true, remaining: 0, reset: 0 }
  }
}

export async function isInquiryAllowed(ip: string): Promise<boolean> {
  const ratelimit = getInquiryRatelimit()
  if (!ratelimit) return true

  try {
    const { success } = await ratelimit.limit(ip)
    return success
  } catch (error) {
    // Redis 장애 때 정상 문의까지 잃는 것이 스팸 몇 건보다 손해가 크므로 통과시킴
    console.error("[ratelimit] 문의 한도 확인 실패, 통과 처리:", error)
    return true
  }
}
