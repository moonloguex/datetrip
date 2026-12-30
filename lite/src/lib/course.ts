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
  if (allTexts.some(hasLink)) return fail("링크는 넣을 수 없어요")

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
