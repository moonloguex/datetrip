// 코스 입력값의 규칙과 검증. 화면(글자 수 제한)과 서버(최종 검증)가 같은 값을 쓴다.
// 서버 액션은 화면을 거치지 않고 직접 호출할 수 있어, 타입 선언과 별개로 unknown에서 다시 확인한다.

export const REGIONS = [
  "서울",
  "경기·인천",
  "강원",
  "충청",
  "전라",
  "부산·경상",
  "제주",
] as const

export const LIMITS = {
  title: 40,
  description: 200,
  placeName: 30,
  memo: 100,
  minPlaces: 2,
  maxPlaces: 10,
} as const

export type PlaceInput = {
  name: string
  memo: string | null
  latitude: number
  longitude: number
  kakaoPlaceId: string | null
}

export type CourseInput = {
  title: string
  region: string
  description: string | null
  places: PlaceInput[]
}

type Parsed<T> = { ok: true; data: T } | { ok: false; error: string }

// 제어 문자와 글자 방향을 뒤집는 문자. 이름을 다른 글자처럼 보이게 속이는 데 쓰인다.
// 이모지를 잇는 U+200D는 남긴다.
const UNSAFE_CHARS =
  /[\u0000-\u0008\u000B-\u001F\u007F-\u009F\u200B\u200E\u200F\u202A-\u202E\u2060-\u2069\uFEFF]/g

function cleanText(value: unknown): string {
  if (typeof value !== "string") return ""
  return value
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .replace(UNSAFE_CHARS, "")
    .replace(/[^\S\n]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

function cleanLine(value: unknown): string {
  return cleanText(value).replace(/\s+/g, " ")
}

/** 카카오맵은 국내 지도라 그 밖의 좌표는 잘못된 값이다. */
function isInKorea(lat: unknown, lng: unknown): boolean {
  return (
    typeof lat === "number" && lat >= 32 && lat <= 39.5 &&
    typeof lng === "number" && lng >= 124 && lng <= 132.5
  )
}

export function isKakaoPlaceId(value: unknown): value is string {
  return typeof value === "string" && /^\d{1,15}$/.test(value)
}

export function parsePin(value: unknown): Parsed<string | null> {
  if (value === "" || value === null || value === undefined) return { ok: true, data: null }
  if (typeof value !== "string" || !/^\d{4}$/.test(value)) {
    return { ok: false, error: "수정 비밀번호는 숫자 4자리로 입력해 주세요" }
  }
  return { ok: true, data: value }
}

export function parseCourseInput(raw: unknown): Parsed<CourseInput> {
  const fail = (error: string) => ({ ok: false, error }) as const
  const body = (raw ?? {}) as Record<string, unknown>

  const title = cleanLine(body.title)
  if (!title) return fail("코스 제목을 입력해 주세요")
  if (title.length > LIMITS.title) return fail(`제목은 ${LIMITS.title}자까지 쓸 수 있어요`)

  const region = REGIONS.find((r) => r === body.region)
  if (!region) return fail("지역을 골라 주세요")

  const description = cleanText(body.description)
  if (description.length > LIMITS.description) {
    return fail(`소개는 ${LIMITS.description}자까지 쓸 수 있어요`)
  }

  const rawPlaces = Array.isArray(body.places) ? body.places : []
  if (rawPlaces.length < LIMITS.minPlaces) return fail(`장소를 ${LIMITS.minPlaces}곳 이상 추가해 주세요`)
  if (rawPlaces.length > LIMITS.maxPlaces) return fail(`장소는 ${LIMITS.maxPlaces}곳까지 넣을 수 있어요`)

  const places: PlaceInput[] = []
  for (const [i, item] of rawPlaces.entries()) {
    const place = (item ?? {}) as Record<string, unknown>
    const name = cleanLine(place.name)
    const memo = cleanText(place.memo)
    if (!name) return fail(`${i + 1}번째 장소의 이름을 입력해 주세요`)
    if (name.length > LIMITS.placeName) return fail(`장소 이름은 ${LIMITS.placeName}자까지 쓸 수 있어요`)
    if (memo.length > LIMITS.memo) return fail(`장소 메모는 ${LIMITS.memo}자까지 쓸 수 있어요`)
    if (!isInKorea(place.latitude, place.longitude)) {
      return fail(`${i + 1}번째 장소의 위치를 지도에서 찍어 주세요`)
    }
    places.push({
      name,
      memo: memo || null,
      latitude: place.latitude as number,
      longitude: place.longitude as number,
      kakaoPlaceId: isKakaoPlaceId(place.kakaoPlaceId) ? place.kakaoPlaceId : null,
    })
  }

  return { ok: true, data: { title, region, description: description || null, places } }
}
