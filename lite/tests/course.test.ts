import assert from "node:assert/strict"
import { test } from "node:test"
import { deriveArea, parseCourse, shortCategory, toShareText } from "../src/lib/course"
import { createDeleteToken, hashToken, matchesToken } from "../src/lib/deleteToken"
import { distanceKm, formatKm, totalKm } from "../src/lib/distance"
import { allowInMemory } from "../src/lib/rateLimit"

const stop = (over = {}) => ({
  kakaoPlaceId: "123",
  name: "어니언 성수",
  category: "음식점 > 카페",
  address: "서울 성동구 아차산로9길 8",
  latitude: 37.5447,
  longitude: 127.0582,
  memo: "",
  ...over,
})
const course = (over = {}) => ({ title: "성수 산책", note: "", author: "", stops: [stop(), stop()], ...over })

test("올바른 코스는 앞뒤 공백을 지우고 통과한다", () => {
  const result = parseCourse(course({ title: "  성수 산책 " }))
  assert.ok(result.ok)
  assert.equal(result.data.title, "성수 산책")
})

test("잘못된 입력은 모두 거절한다", () => {
  const bad = [
    null,
    "문자열",
    course({ title: " " }),
    course({ title: "가".repeat(41) }),
    course({ stops: [stop()] }),
    course({ stops: Array(11).fill(stop()) }),
    course({ stops: "아님" }),
    course({ stops: [stop(), null] }),
    course({ stops: [stop(), stop({ kakaoPlaceId: "../evil" })] }),
    course({ stops: [stop(), stop({ latitude: "NaN" })] }),
    course({ stops: [stop(), stop({ longitude: -73 })] }),
    course({ stops: [stop(), stop({ memo: "가".repeat(101) })] }),
    course({ note: "여기로 https://spam.example" }),
    course({ stops: [stop(), stop({ memo: "WWW.spam.example" })] }),
  ]
  for (const input of bad) assert.equal(parseCourse(input).ok, false, JSON.stringify(input))
})

test("지역은 가장 많은 곳, 동률이면 먼저 가는 곳", () => {
  assert.equal(deriveArea(["서울 마포구 a", "서울 성동구 b", "서울 성동구 c"]), "서울 성동구")
  assert.equal(deriveArea(["서울 마포구 a", "서울 성동구 b"]), "서울 마포구")
})

test("공유 글에는 순서, 주소, 메모, 링크가 담긴다", () => {
  const text = toShareText(
    {
      title: "성수 산책",
      area: "서울 성동구",
      note: null,
      stops: [
        { name: "A", address: "주소1", memo: "창가" },
        { name: "B", address: "주소2", memo: null },
      ],
    },
    "https://x.test/c/1",
  )
  assert.equal(text, '성수 산책 (서울 성동구)\n\n1. A\n   주소1\n   "창가"\n2. B\n   주소2\n\nhttps://x.test/c/1')
})

test("카테고리와 거리 표시", () => {
  assert.equal(shortCategory("음식점 > 카페 > 커피전문점"), "커피전문점")
  assert.equal(shortCategory(""), "")
  const seoul = { latitude: 37.5665, longitude: 126.978 }
  const busan = { latitude: 35.1796, longitude: 129.0756 }
  assert.ok(Math.abs(distanceKm(seoul, busan) - 325) < 5)
  assert.equal(totalKm([seoul]), 0)
  assert.equal(formatKm(0.456), "460m")
  assert.equal(formatKm(1.23), "1.2km")
})

test("삭제 열쇠는 원본만 통과한다", () => {
  const token = createDeleteToken()
  assert.ok(matchesToken(token, hashToken(token)))
  assert.equal(matchesToken(createDeleteToken(), hashToken(token)), false)
  assert.equal(matchesToken(hashToken(token), hashToken(token)), false)
})

test("메모리 제한은 IP별로 세고 시간이 지나면 풀린다", () => {
  for (let i = 0; i < 5; i++) assert.ok(allowInMemory("create", "1.1.1.1", 0))
  assert.equal(allowInMemory("create", "1.1.1.1", 1000), false)
  assert.ok(allowInMemory("create", "2.2.2.2", 1000))
  assert.ok(allowInMemory("create", "1.1.1.1", 600_000))
})
