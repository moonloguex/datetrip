// 서버와 브라우저가 함께 쓰는 Sentry 설정.

import type { ErrorEvent, init } from "@sentry/nextjs"

type Options = NonNullable<Parameters<typeof init>[0]>
type TransactionEvent = Parameters<NonNullable<Options["beforeSendTransaction"]>>[0]
type SpanData = Record<string, unknown>

// 주소에는 Slack 웹훅 비밀값이나 검색어가 들어갈 수 있어 사이트 이름까지만 남긴다
const hideUrls = (text: string) => text.replace(/(https?:\/\/[^/\s?#"')]+)[^\s"')]*/g, "$1")
const dropQuery = (text: string) => text.replace(/[?#].*$/, "")

/** 오류 문구에 섞여 들어온 입력값을 지운다. */
function cleanMessage(message: string): string {
  let text = message
  // Prisma는 저장하려던 값을 오류 문구에 함께 적는다. 원인만 남긴다: 설정 오류는 "error:" 줄, 그 밖에는 마지막 줄
  if (text.includes("invocation")) {
    const lines = text.trim().split("\n")
    text = lines.find((line) => line.startsWith("error: ")) ?? lines[lines.length - 1]
  }
  // Upstash는 실패한 명령을 뒤에 붙이는데, 명령의 키에 방문자 IP가 들어 있다
  text = text.replace(/,? command was:[\s\S]*$/, "")
  return hideUrls(text).replace(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g, "[ip]")
}

// 성능 기록에는 헤더, 쿠키, 요청 본문, 전체 주소가 붙는다. 앞으로 늘어날 수 있으므로 지울 것 대신 남길 것을 고른다
const SAFE_SPAN_KEYS = [
  "sentry.op", "sentry.origin", "sentry.source", "sentry.sample_rate",
  "http.method", "http.request.method", "http.status_code", "http.response.status_code", "http.route", "next.route", "db.system",
]
const keepSafeData = (data: SpanData) => Object.fromEntries(Object.entries(data).filter(([key]) => SAFE_SPAN_KEYS.includes(key)))

/**
 * Sentry로 보내기 직전에 개인정보와 비밀값을 지운다.
 * sendDefaultPii: false만으로는 부족하다. 그래도 요청 본문(코스 내용, 수정 비밀번호)과 쿠키,
 * 외부로 보낸 요청 주소(Slack 웹훅)가 함께 전송된다 (tests/sentry.test.ts에서 확인).
 */
export function scrubEvent<T extends ErrorEvent | TransactionEvent>(event: T): T {
  delete event.user
  // 직전에 있었던 요청 주소와 콘솔 출력이 담긴다
  delete event.breadcrumbs

  if (event.request) {
    const { url, method, headers } = event.request
    const userAgent = headers?.["User-Agent"] ?? headers?.["user-agent"]
    event.request = {
      ...(url && { url: dropQuery(url) }),
      ...(method && { method }),
      ...(userAgent && { headers: { "User-Agent": userAgent } }),
    }
  }

  if (event.message) event.message = cleanMessage(event.message)
  if (event.transaction) event.transaction = dropQuery(hideUrls(event.transaction))
  for (const exception of event.exception?.values ?? []) {
    if (exception.value) exception.value = cleanMessage(exception.value)
  }

  const { trace, nextjs } = event.contexts ?? {}
  if (trace?.data) trace.data = keepSafeData(trace.data)
  // 검색어는 주소(/?q=...)에 들어 있다
  if (typeof nextjs?.request_path === "string") nextjs.request_path = dropQuery(nextjs.request_path)

  for (const span of event.spans ?? []) {
    span.data = keepSafeData(span.data) as typeof span.data
    if (span.description) span.description = dropQuery(hideUrls(span.description))
  }
  return event
}

export function sentryOptions(dsn: string, environment: string | undefined) {
  return {
    dsn,
    environment: environment ?? "development",
    sendDefaultPii: false,
    // 성능 기록은 무료 한도를 빨리 쓰므로 운영에서만 20번 중 1번 남긴다
    tracesSampleRate: environment === "production" ? 0.05 : 0,
    beforeSend: (event: ErrorEvent) => scrubEvent(event),
    beforeSendTransaction: (event: TransactionEvent) => scrubEvent(event),
  } satisfies Options
}

/** DSN이 없으면 켜지 않는다. 로컬 개발이나 Sentry를 쓰지 않는 배포도 그대로 동작한다. */
export function startSentry(start: (options: Options) => unknown, environment: string | undefined) {
  const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN
  if (dsn) start(sentryOptions(dsn, environment))
}
