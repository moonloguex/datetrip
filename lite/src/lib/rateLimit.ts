// 로그인이 없으면 누구나 글을 쓰고 카카오 검색 한도를 쓸 수 있으므로 IP당 횟수를 제한한다.
//
// Upstash(Redis)가 있으면 모든 서버가 횟수를 공유한다. 없거나 장애가 나면 메모리로 대신한다.
// Vercel은 서버 인스턴스를 여러 개 띄우므로 메모리 방식은 인스턴스마다 따로 세는 느슨한 제한이다.

import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"

const RULES = {
  // 회사·통신사처럼 여러 명이 한 IP를 쓰는 경우를 고려해 너무 조이지 않는다
  create: { max: 5, windowSec: 600 },
  edit: { max: 20, windowSec: 600 },
  report: { max: 5, windowSec: 600 },
  search: { max: 60, windowSec: 60 },
} as const

type Action = keyof typeof RULES

const url = process.env.UPSTASH_REDIS_REST_URL
const token = process.env.UPSTASH_REDIS_REST_TOKEN
// 장애 때 기본 재시도(약 4초)를 다 기다리면 검색이 멈춘 것처럼 보이므로 한 번만 재시도한다
const redis = url && token ? new Redis({ url, token, retry: { retries: 1 } }) : null

const limiters = new Map<Action, Ratelimit>()
function getLimiter(action: Action, client: Redis): Ratelimit {
  let limiter = limiters.get(action)
  if (!limiter) {
    const { max, windowSec } = RULES[action]
    limiter = new Ratelimit({
      redis: client,
      limiter: Ratelimit.slidingWindow(max, `${windowSec} s`),
      prefix: `datetrip-lite:${action}`,
      // 켜면 방문자 IP가 든 통계가 만료 없이 쌓인다
      analytics: false,
      // 0이면 시간 초과 때 "통과" 대신 끝까지 기다린다. 장애 시 아래 catch에서 메모리 제한으로 넘긴다
      timeout: 0,
    })
    limiters.set(action, limiter)
  }
  return limiter
}

const MAX_KEYS = 5000
const hits = new Map<string, number[]>()

export function allowInMemory(action: Action, ip: string, now = Date.now()): boolean {
  const { max, windowSec } = RULES[action]
  const key = `${action}:${ip}`
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowSec * 1000)
  const allowed = recent.length < max
  if (allowed) recent.push(now)

  // 다시 넣어 최근 사용 순서로 두고, IP를 바꿔 가며 메모리를 채우지 못하게 오래된 것부터 버린다
  hits.delete(key)
  hits.set(key, recent)
  if (hits.size > MAX_KEYS) hits.delete(hits.keys().next().value!)
  return allowed
}

export async function isAllowed(action: Action, headers: Pick<Headers, "get">): Promise<boolean> {
  // Vercel은 이 헤더를 실제 접속 IP로 덮어쓰므로 방문자가 위조할 수 없다
  const ip = headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (!redis) return allowInMemory(action, ip)
  try {
    return (await getLimiter(action, redis).limit(ip)).success
  } catch (error) {
    console.error("[rateLimit] Redis 확인 실패, 메모리 제한으로 대체:", error)
    return allowInMemory(action, ip)
  }
}
