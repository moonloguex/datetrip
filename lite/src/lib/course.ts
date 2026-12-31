// 서버와 브라우저가 함께 쓰는 코스 규칙. DB나 Node 전용 기능을 import하지 않는다.

export const LIMITS = { title: 40, note: 200, author: 12, memo: 100, area: 20, name: 40, minStops: 2, maxStops: 10 } as const

// 카카오 정책상 카카오 검색 결과에서는 장소 ID만 가져온다.
// 이름은 작성자가 입력한 값, 좌표는 작성자가 지도에 찍은 핀이다.
export type StopInput = {
  kakaoPlaceId: string | null
  name: string
  latitude: number
  longitude: number
  memo: string
}

export type CourseInput = {
  title: string
  area: string
  note: string
  author: string
  stops: StopInput[]
}

type ParseResult = { ok: true; data: CourseInput } | { ok: false; error: string }

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "")

// 로그인 없는 게시판에 오는 스팸은 대부분 링크나 연락처로 다른 곳에 데려가려는 글이다.
// 코스 글에 둘이 필요한 경우는 드물어 통째로 막는다.

// 모든 끝자리를 막으면 "Mr.Kim" 같은 평범한 글도 걸리므로, 홍보에 자주 쓰이는 것만 고른다
export const BLOCKED_TLDS = [
  "com", "net", "org", "kr", "co", "me", "ly", "io", "link", "site", "shop", "xyz", "info", "biz", "app", "dev", "page",
  "gg", "to", "so", "ai", "tv", "club", "online", "store", "top", "cc", "kakao",
] as const

// 띄어쓰기를 지운 소문자와 비교하므로 여기에도 띄어쓰기 없이 소문자로 적는다
export const SPAM_KEYWORDS = [
  "오픈채팅", "오픈톡", "카톡아이디", "카카오톡아이디", "카톡id", "텔레그램", "라인아이디", "dm주세요", "디엠주세요",
] as const

// 실제로 쓰이는 대표번호 앞자리. 15xx를 통째로 막으면 "1592-1598년 임진왜란" 같은 연도까지 걸린다
const BUSINESS_PREFIXES = [
  "1522", "1533", "1544", "1566", "1577", "1588", "1599", "1600", "1644", "1660", "1661", "1666", "1668", "1670", "1688",
  "1800", "1811", "1833", "1855", "1877", "1899",
] as const

// 정규식의 lookbehind((?<!...))는 구형 Safari에서 문법 오류가 나 화면 전체가 멈춘다. 대신 (?:^|\D)로 앞 글자를 확인한다
const SEPARATOR = "[\\s.-]*"
const BLOCKED_PATTERNS = {
  link: /[a-z][a-z0-9+.-]*:\/\/|www\./,
  // 뒤에 한글 조사가 붙어도("naver.com으로") 걸리도록, 영문·숫자·하이픈이 이어질 때만 다른 단어로 본다
  domain: new RegExp(`[a-z0-9-]\\.(?:${BLOCKED_TLDS.join("|")})(?![a-z0-9-])`),
  // 0507 같은 안심번호까지 포함해 앞자리는 2~4자리
  phone: new RegExp(`(?:^|\\D)0\\d{1,3}${SEPARATOR}\\d{3,4}${SEPARATOR}\\d{4}(?!\\d)`),
  businessPhone: new RegExp(`(?:^|\\D)(?:${BUSINESS_PREFIXES.join("|")})${SEPARATOR}\\d{4}(?!\\d)`),
  koreaCode: /\+\s*82/,
} as const

/** 전각 문자, 보이지 않는 문자, "[.]"처럼 검사를 피하려고 바꿔 쓴 글자를 원래 모양으로 되돌린다. */
const normalize = (s: string) =>
  s
    .normalize("NFKC")
    .replace(/[\u200B-\u200D\uFEFF]/g, "")
    .toLowerCase()
    .replace(/\[\.\]|\(\.\)|\(dot\)| 닷 /g, ".")

/** 넣을 수 없는 링크나 연락처가 있으면 걸린 규칙 이름, 없으면 null. 저장하는 글은 바꾸지 않고 검사에만 쓴다. */
export function findBlockedContent(s: string): string | null {
  const normalized = normalize(s)
  for (const [rule, pattern] of Object.entries(BLOCKED_PATTERNS)) if (pattern.test(normalized)) return rule
  const compact = normalized.replace(/\s/g, "")
  return SPAM_KEYWORDS.some((keyword) => compact.includes(keyword)) ? "keyword" : null
}

/**
 * 서버 액션은 주소만 알면 누구나 임의의 값으로 호출할 수 있다.
 * TypeScript 타입은 실행 시점에 아무것도 막지 못하므로 unknown으로 받아 직접 확인한다.
 */
export function parseCourse(input: unknown): ParseResult {
  const fail = (error: string): ParseResult => ({ ok: false, error })
  if (!isRecord(input)) return fail("잘못된 요청이에요")

  const title = text(input.title)
  const note = text(input.note)
  const author = text(input.author)
  const area = text(input.area)
  if (!title) return fail("코스 이름을 적어주세요")
  if (title.length > LIMITS.title) return fail(`코스 이름은 ${LIMITS.title}자까지 쓸 수 있어요`)
  if (!area) return fail("동네를 적어주세요")
  if (area.length > LIMITS.area) return fail(`동네는 ${LIMITS.area}자까지 쓸 수 있어요`)
  if (note.length > LIMITS.note) return fail(`한 줄 소개는 ${LIMITS.note}자까지 쓸 수 있어요`)
  if (author.length > LIMITS.author) return fail(`닉네임은 ${LIMITS.author}자까지 쓸 수 있어요`)

  const rawStops = Array.isArray(input.stops) ? input.stops : []
  if (rawStops.length < LIMITS.minStops) return fail(`장소를 ${LIMITS.minStops}곳 이상 추가해주세요`)
  if (rawStops.length > LIMITS.maxStops) return fail(`장소는 ${LIMITS.maxStops}곳까지 추가할 수 있어요`)

  const stops: StopInput[] = []
  for (const raw of rawStops) {
    if (!isRecord(raw)) return fail("장소 정보가 올바르지 않아요")
    // 필요한 값만 골라 담으므로, 주소 같은 다른 값을 함께 보내도 저장되지 않는다
    const stop: StopInput = {
      kakaoPlaceId: text(raw.kakaoPlaceId) || null,
      name: text(raw.name),
      latitude: Number(raw.latitude),
      longitude: Number(raw.longitude),
      memo: text(raw.memo),
    }
    if (!stop.name) return fail("장소 이름을 적어주세요")
    if (stop.name.length > LIMITS.name) return fail(`장소 이름은 ${LIMITS.name}자까지 쓸 수 있어요`)
    const isValid =
      // 장소 링크 주소에 들어가는 값이라 숫자만 허용한다
      (stop.kakaoPlaceId === null || /^\d{1,20}$/.test(stop.kakaoPlaceId)) &&
      // 카카오맵은 국내만 다루므로 한국 범위를 벗어난 좌표는 조작된 값이다
      stop.latitude >= 32 && stop.latitude <= 40 &&
      stop.longitude >= 123 && stop.longitude <= 133
    if (!isValid) return fail("장소 정보가 올바르지 않아요")
    if (stop.memo.length > LIMITS.memo) return fail(`장소 메모는 ${LIMITS.memo}자까지 쓸 수 있어요`)
    stops.push(stop)
  }

  const allTexts = [title, area, note, author, ...stops.flatMap((s) => [s.name, s.memo])]
  // 어떤 규칙에 걸렸는지 알려주면 피해 가는 방법도 알려주는 셈이라 한 문구로만 안내한다
  if (allTexts.some((s) => findBlockedContent(s) !== null)) return fail("링크나 연락처는 넣을 수 없어요")

  return { ok: true, data: { title, area, note, author, stops } }
}

export const isPassword = (v: unknown): v is string => typeof v === "string" && /^\d{4}$/.test(v)

export const REPORT_REASONS = {
  spam: "광고나 도배예요",
  privacy: "개인정보가 있어요",
  offensive: "불쾌한 내용이에요",
  wrong: "장소 정보가 틀려요",
} as const

export type ReportReason = keyof typeof REPORT_REASONS

type LinkableStop = Pick<StopInput, "kakaoPlaceId" | "name" | "latitude" | "longitude">

/** 카카오 장소를 연결했으면 그 장소 페이지, 아니면 작성자가 찍은 핀 위치를 여는 링크. */
export function kakaoMapUrl(stop: LinkableStop): string {
  if (stop.kakaoPlaceId) return `https://place.map.kakao.com/${stop.kakaoPlaceId}`
  // 이 주소는 "이름,위도,경도"를 쉼표로 나누므로 이름 안의 쉼표는 지운다
  const name = encodeURIComponent(stop.name.replaceAll(",", " "))
  return `https://map.kakao.com/link/map/${name},${stop.latitude},${stop.longitude}`
}

export type ShareableCourse = {
  title: string
  area: string
  note: string | null
  stops: (LinkableStop & { memo: string | null })[]
}

/** 메신저에 붙여넣으면 사이트에 들어오지 않아도 코스를 따라갈 수 있는 글. */
export function toShareText(course: ShareableCourse, url: string): string {
  const stops = course.stops.map((s, i) =>
    [`${i + 1}. ${s.name}`, s.memo && `   "${s.memo}"`, `   ${kakaoMapUrl(s)}`].filter(Boolean).join("\n"),
  )
  return [`${course.title} (${course.area})`, course.note, "", ...stops, "", url]
    .filter((line) => line !== null)
    .join("\n")
}
