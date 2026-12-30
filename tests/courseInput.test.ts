import { test } from "node:test"
import assert from "node:assert/strict"
import { LIMITS, parseCourseInput, parsePin } from "@/lib/courseInput"
import { kakaoMapUrl } from "@/lib/kakaoLink"

const place = { name: "서울숲", memo: "", latitude: 37.54, longitude: 127.04, kakaoPlaceId: "123" }
const course = { title: "성수 산책", region: "서울", description: "", places: [place, place] }

test("올바른 입력은 정리해서 통과시키고 모르는 필드는 버린다", () => {
  const result = parseCourseInput({
    ...course,
    title: "  성수\n 산책\u202E ",
    hiddenAt: null,
    places: [{ ...place, address: "서울 성동구" }, place],
  })
  assert.ok(result.ok)
  assert.equal(result.data.title, "성수 산책")
  assert.equal(result.data.description, null)
  assert.deepEqual(Object.keys(result.data).sort(), ["description", "places", "region", "title"])
  // 주소처럼 카카오에서 온 값이 섞여 와도 저장 대상에 들어가지 않는다
  assert.deepEqual(result.data.places[0], { ...place, memo: null })
})

test("화면을 거치지 않은 잘못된 요청을 거절한다", () => {
  const bad: unknown[] = [
    null,
    "text",
    { ...course, title: " " },
    { ...course, title: "가".repeat(LIMITS.title + 1) },
    { ...course, region: "도쿄" },
    { ...course, places: [place] },
    { ...course, places: Array(LIMITS.maxPlaces + 1).fill(place) },
    { ...course, places: [place, null] },
    { ...course, places: [place, { ...place, name: "" }] },
    { ...course, places: [place, { ...place, latitude: "37.5" }] },
    { ...course, places: [place, { ...place, latitude: NaN }] },
    { ...course, places: [place, { ...place, longitude: 139.7 }] },
  ]
  for (const input of bad) assert.equal(parseCourseInput(input).ok, false, JSON.stringify(input))
})

test("숫자가 아닌 카카오 장소 ID는 버려서 링크가 다른 사이트로 가지 않는다", () => {
  const result = parseCourseInput({ ...course, places: [{ ...place, kakaoPlaceId: "1/../@evil.com" }, place] })
  assert.ok(result.ok)
  assert.equal(result.data.places[0].kakaoPlaceId, null)
  assert.equal(kakaoMapUrl(result.data.places[1]), "https://place.map.kakao.com/123")
  assert.equal(
    kakaoMapUrl({ ...place, name: "a,b/c", kakaoPlaceId: null }),
    "https://map.kakao.com/link/map/a%20b%2Fc,37.54,127.04",
  )
})

test("비밀번호는 비우거나 숫자 4자리여야 한다", () => {
  assert.deepEqual(parsePin(""), { ok: true, data: null })
  assert.deepEqual(parsePin("0420"), { ok: true, data: "0420" })
  for (const pin of ["123", "12345", "12a4", 1234, "１２３４"]) assert.equal(parsePin(pin).ok, false)
})
