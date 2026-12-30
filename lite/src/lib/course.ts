// 서버와 브라우저가 함께 쓰는 코스 규칙. DB나 Node 전용 기능을 import하지 않는다.

export const LIMITS = { title: 40, note: 200, author: 12, memo: 100, minStops: 2, maxStops: 10 } as const

export type StopInput = {
  kakaoPlaceId: string
  name: string
  category: string
  address: string
  latitude: number
  longitude: number
  memo: string
}

export type CourseInput = {
  title: string
  note: string
  author: string
  stops: StopInput[]
}

type ParseResult = { ok: true; data: CourseInput } | { ok: false; error: string }

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null
const text = (v: unknown) => (typeof v === "string" ? v.trim() : "")

// 로그인 없는 게시판에 오는 스팸은 대부분 링크 홍보다. 코스 글에 링크가 필요한 경우는 드물어 통째로 막는다.
const hasLink = (s: string) => /https?:\/\/|www\./i.test(s)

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
  if (!title) return fail("코스 이름을 적어주세요")
  if (title.length > LIMITS.title) return fail(`코스 이름은 ${LIMITS.title}자까지 쓸 수 있어요`)
  if (note.length > LIMITS.note) return fail(`한 줄 소개는 ${LIMITS.note}자까지 쓸 수 있어요`)
  if (author.length > LIMITS.author) return fail(`닉네임은 ${LIMITS.author}자까지 쓸 수 있어요`)

  const rawStops = Array.isArray(input.stops) ? input.stops : []
  if (rawStops.length < LIMITS.minStops) return fail(`장소를 ${LIMITS.minStops}곳 이상 추가해주세요`)
  if (rawStops.length > LIMITS.maxStops) return fail(`장소는 ${LIMITS.maxStops}곳까지 추가할 수 있어요`)

  const stops: StopInput[] = []
  for (const raw of rawStops) {
    if (!isRecord(raw)) return fail("장소 정보가 올바르지 않아요")
    const stop: StopInput = {
      kakaoPlaceId: text(raw.kakaoPlaceId),
      name: text(raw.name),
      category: text(raw.category),
      address: text(raw.address),
      latitude: Number(raw.latitude),
      longitude: Number(raw.longitude),
      memo: text(raw.memo),
    }
    const isValid =
      // 장소 링크 주소에 들어가는 값이라 숫자만 허용한다
      /^\d{1,20}$/.test(stop.kakaoPlaceId) &&
      stop.name.length >= 1 && stop.name.length <= 100 &&
      stop.category.length <= 100 &&
      stop.address.length >= 1 && stop.address.length <= 200 &&
      // 카카오 장소 검색은 국내만 다루므로 한국 범위를 벗어난 좌표는 조작된 값이다
      stop.latitude >= 32 && stop.latitude <= 40 &&
      stop.longitude >= 123 && stop.longitude <= 133
    if (!isValid) return fail("장소 정보가 올바르지 않아요")
    if (stop.memo.length > LIMITS.memo) return fail(`장소 메모는 ${LIMITS.memo}자까지 쓸 수 있어요`)
    stops.push(stop)
  }

  const allTexts = [title, note, author, ...stops.flatMap((s) => [s.name, s.category, s.address, s.memo])]
  if (allTexts.some(hasLink)) return fail("링크는 넣을 수 없어요")

  return { ok: true, data: { title, note, author, stops } }
}

/** 가장 많은 장소가 속한 "시·도 시·군·구". 입력 칸을 하나 줄이려고 주소에서 계산한다. */
export function deriveArea(addresses: string[]): string {
  const counts = new Map<string, number>()
  for (const address of addresses) {
    const area = address.split(/\s+/).slice(0, 2).join(" ")
    counts.set(area, (counts.get(area) ?? 0) + 1)
  }
  // 정렬은 순서를 유지하므로 동률이면 먼저 방문하는 지역이 남는다
  return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? ""
}

/** "음식점 > 카페 > 커피전문점" → "커피전문점" */
export function shortCategory(category: string): string {
  return category.split(">").at(-1)?.trim() ?? ""
}

type ShareableCourse = {
  title: string
  area: string
  note: string | null
  stops: { name: string; address: string; memo: string | null }[]
}

/** 메신저에 붙여넣으면 사이트에 들어오지 않아도 코스를 따라갈 수 있는 글. */
export function toShareText(course: ShareableCourse, url: string): string {
  const stops = course.stops.map((s, i) =>
    [`${i + 1}. ${s.name}`, `   ${s.address}`, s.memo && `   "${s.memo}"`].filter(Boolean).join("\n"),
  )
  return [`${course.title} (${course.area})`, course.note, "", ...stops, "", url]
    .filter((line) => line !== null)
    .join("\n")
}
