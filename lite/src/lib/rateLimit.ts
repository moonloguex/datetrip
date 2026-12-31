// 로그인이 없으면 누구나 글을 쓰고 카카오 검색 한도를 쓸 수 있으므로 IP당 횟수를 제한한다.
//
// Upstash(Redis)가 있으면 모든 서버가 횟수를 공유한다. 없거나 장애가 나면 메모리로 대신한다.
// Vercel은 서버 인스턴스를 여러 개 띄우므로 메모리 방식은 인스턴스마다 따로 세는 느슨한 제한이다.

import { Ratelimit } from "@upstash/ratelimit"
import { Redis } from "@upstash/redis"
import { reportError, reportProblem } from "@/lib/report"

const RULES = {
  // 회사·통신사처럼 여러 명이 한 IP를 쓰는 경우를 고려해 너무 조이지 않는다
  create: { max: 5, windowSec: 600 },
  // IP를 바꿔 가며 올리는 도배를 막는 사이트 전체 상한. 키는 GLOBAL_KEY 하나만 쓴다
  createGlobal: { max: 30, windowSec: 3600 },
  edit: { max: 20, windowSec: 600 },
  report: { max: 5, windowSec: 600 },
  search: { max: 60, windowSec: 60 },
  health: { max: 30, windowSec: 60 },
} as const

type Action = keyof typeof RULES

export const GLOBAL_KEY = "global"

const url = process.env.UPSTASH_REDIS_REST_URL
const token = process.env.UPSTASH_REDIS_REST_TOKEN
// 장애 때 기본 재시도(약 4초)를 다 기다리면 검색이 멈춘 것처럼 보이므로 한 번만 재시도한다
const redis = url && token ? new Redis({ url, token, retry: { retries: 1 } }) : null

let hasCheckedSetup = false
/** 운영에서 Upstash가 빠지면 제한이 인스턴스마다 따로 세져 크게 느슨해진다. 서비스는 멈추지 않고 기록만 남긴다. */
function warnIfNotShared() {
  // 모듈을 읽을 때 확인하면 빌드 중에도 기록되므로 첫 요청 때 한 번만 확인한다
  if (hasCheckedSetup) return
  hasCheckedSetup = true
  if (process.env.VERCEL_ENV === "production" && !redis) {
    reportProblem("rateLimit", "운영 환경에 Upstash가 설정되지 않아 횟수 제한이 서버마다 따로 동작합니다")
  }
}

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

/** 시간이 지난 기록을 지운다. 그대로 두면 다시 오지 않는 방문자의 IP가 메모리에 계속 남는다. */
function dropExpired(now: number) {
  for (const [key, times] of hits) {
    const { windowSec } = RULES[key.slice(0, key.indexOf(":")) as Action]
    if (times.every((t) => now - t >= windowSec * 1000)) hits.delete(key)
  }
}

/** 메모리에 기록이 남아 있는 키의 수. 테스트에서 정리 여부를 확인할 때 쓴다. */
export const countInMemory = () => hits.size

export function allowInMemory(action: Action, id: string, now = Date.now()): boolean {
  dropExpired(now)
  const { max, windowSec } = RULES[action]
  const key = `${action}:${id}`
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowSec * 1000)
  const allowed = recent.length < max
  if (allowed) recent.push(now)

  // 다시 넣어 최근 사용 순서로 두고, IP를 바꿔 가며 메모리를 채우지 못하게 오래된 것부터 버린다
  hits.delete(key)
  hits.set(key, recent)
  if (hits.size > MAX_KEYS) hits.delete(hits.keys().next().value!)
  return allowed
}

export async function isAllowedKey(action: Action, key: string): Promise<boolean> {
  warnIfNotShared()
  if (!redis) return allowInMemory(action, key)
  try {
    return (await getLimiter(action, redis).limit(key)).success
  } catch (error) {
    reportError("rateLimit", "Redis 확인 실패, 메모리 제한으로 대체", error)
    return allowInMemory(action, key)
  }
}

export async function isAllowed(action: Action, headers: Pick<Headers, "get">): Promise<boolean> {
  // Vercel은 이 헤더를 실제 접속 IP로 덮어쓰므로 방문자가 위조할 수 없다
  return isAllowedKey(action, headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown")
}

const noticedAt = new Map<Action, number>()

export function isFirstNoticeInMemory(action: Action, now = Date.now()): boolean {
  const last = noticedAt.get(action)
  if (last !== undefined && now - last < RULES[action].windowSec * 1000) return false
  noticedAt.set(action, now)
  return true
}

/** 상한에 닿았다는 알림을 보낼 차례인지. 막힌 요청마다 알리면 도배가 Slack 채널로 옮겨 온다. */
export async function isFirstNotice(action: Action): Promise<boolean> {
  if (!redis) return isFirstNoticeInMemory(action)
  try {
    // NX: 값이 없을 때만 쓴다. 여러 서버가 동시에 물어도 한 곳만 성공한다. EX: 제한 시간이 지나면 스스로 사라진다
    const saved = await redis.set(`datetrip-lite:notice:${action}`, 1, { nx: true, ex: RULES[action].windowSec })
    return saved === "OK"
  } catch (error) {
    reportError("rateLimit", "Redis 알림 확인 실패, 메모리로 대체", error)
    return isFirstNoticeInMemory(action)
  }
}
