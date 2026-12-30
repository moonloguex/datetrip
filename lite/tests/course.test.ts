import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { SEED_COURSES } from "../prisma/seedCourses"
import { clusterCourses } from "../src/lib/cluster"
import { isPassword, kakaoMapUrl, parseCourse, toShareText } from "../src/lib/course"
import { lockUntil } from "../src/lib/editAuth"
import { createEditToken, hashPassword, hashToken, matchesHash, matchesPassword } from "../src/lib/secrets"
import { distanceKm, formatKm, totalKm } from "../src/lib/distance"
import { allowInMemory } from "../src/lib/rateLimit"

const stop = (over = {}) => ({
  kakaoPlaceId: "123",
  name: "어니언 성수",
  latitude: 37.5447,
  longitude: 127.0582,
  memo: "",
  ...over,
})
const course = (over = {}) => ({ title: "성수 산책", area: "성수", note: "", author: "", stops: [stop(), stop()], ...over })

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
    course({ area: "" }),
    course({ area: "가".repeat(21) }),
    course({ stops: [stop(), stop({ name: " " })] }),
    course({ stops: [stop(), stop({ name: "가".repeat(41) })] }),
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

test("카카오 응답값을 함께 보내도 저장 대상에서 빠진다", () => {
  const extra = stop({ address: "서울 성동구", category: "카페", phone: "02" })
  const result = parseCourse(course({ stops: [extra, stop({ kakaoPlaceId: null })] }))
  assert.ok(result.ok)
  assert.deepEqual(Object.keys(result.data.stops[0]).sort(), ["kakaoPlaceId", "latitude", "longitude", "memo", "name"])
  assert.equal(result.data.stops[1].kakaoPlaceId, null)
})

test("카카오맵 링크는 장소 ID가 없으면 핀 위치를 연다", () => {
  assert.equal(kakaoMapUrl(stop()), "https://place.map.kakao.com/123")
  assert.equal(
    kakaoMapUrl(stop({ kakaoPlaceId: null, name: "A, B" })),
    "https://map.kakao.com/link/map/A%20%20B,37.5447,127.0582",
  )
})

test("비밀번호는 숫자 4자리만, 해시는 매번 다르고 원본만 통과한다", async () => {
  assert.ok(isPassword("0123"))
  for (const bad of ["123", "12345", "12a4", 1234, null]) assert.equal(isPassword(bad), false)
  const hash = await hashPassword("0123")
  assert.notEqual(hash, await hashPassword("0123"))
  assert.ok(await matchesPassword("0123", hash))
  assert.equal(await matchesPassword("0124", hash), false)
})

test("5번 틀릴 때마다 잠금 시간이 두 배가 된다", () => {
  assert.equal(lockUntil(4, 0), null)
  assert.equal(lockUntil(5, 0)?.getTime(), 3_600_000)
  assert.equal(lockUntil(6, 0), null)
  assert.equal(lockUntil(15, 0)?.getTime(), 4 * 3_600_000)
})

test("공유 글에는 순서, 메모, 카카오맵 링크가 담긴다", () => {
  const text = toShareText(
    {
      title: "성수 산책",
      area: "성수",
      note: null,
      stops: [stop({ name: "A", memo: "창가" }), stop({ name: "B", memo: null })],
    },
    "https://x.test/c/1",
  )
  assert.equal(text, '성수 산책 (성수)\n\n1. A\n   "창가"\n   https://place.map.kakao.com/123\n2. B\n   https://place.map.kakao.com/123\n\nhttps://x.test/c/1')
})

test("거리 계산과 표시", () => {
  const seoul = { latitude: 37.5665, longitude: 126.978 }
  const busan = { latitude: 35.1796, longitude: 129.0756 }
  assert.ok(Math.abs(distanceKm(seoul, busan) - 325) < 5)
  assert.equal(totalKm([seoul]), 0)
  assert.equal(formatKm(0.456), "460m")
  assert.equal(formatKm(1.23), "1.2km")
})

test("수정 토큰의 해시는 같은 토큰일 때만 일치한다", () => {
  const token = createEditToken()
  assert.ok(matchesHash(hashToken(token), hashToken(token)))
  assert.equal(matchesHash(hashToken(createEditToken()), hashToken(token)), false)
  assert.equal(matchesHash(token, hashToken(token)), false)
})

test("빌드는 DB를 바꾸지 않고, 기존 앱의 DB 환경변수를 쓰지 않는다", () => {
  const { scripts } = JSON.parse(readFileSync("package.json", "utf8"))
  for (const name of ["build", "postinstall"]) assert.doesNotMatch(scripts[name], /migrate|db push/)
  const urls = [...readFileSync("prisma/schema.prisma", "utf8").matchAll(/env\("(\w+)"\)/g)].map((m) => m[1])
  assert.deepEqual(urls, ["LITE_DATABASE_URL", "LITE_DIRECT_URL"])
})

test("메모리 제한은 IP별로 세고 시간이 지나면 풀린다", () => {
  for (let i = 0; i < 5; i++) assert.ok(allowInMemory("create", "1.1.1.1", 0))
  assert.equal(allowInMemory("create", "1.1.1.1", 1000), false)
  assert.ok(allowInMemory("create", "2.2.2.2", 1000))
  assert.ok(allowInMemory("create", "1.1.1.1", 600_000))
})

test("지도를 축소하면 가까운 코스를 묶고, 확대하면 나눈다", () => {
  const at = (id: string, latitude: number, longitude: number) => ({ id, stops: [{ latitude, longitude }] })
  const courses = [at("성수1", 37.5447, 127.0582), at("성수2", 37.546, 127.066), at("부산", 35.1587, 129.1604)]
  const ids = (level: number) => clusterCourses(courses, level).map((c) => c.courses.map((x) => x.id))
  assert.deepEqual(ids(8), [["성수1", "성수2"], ["부산"]])
  assert.deepEqual(ids(3), [["성수1"], ["성수2"], ["부산"]])
  // 시작 장소가 같아도 최대로 확대하면 모두 보인다
  assert.equal(clusterCourses([courses[0], courses[0]], 1).length, 2)
  assert.deepEqual(clusterCourses([{ stops: [] }], 5), [])
})

test("추천 코스 100개는 등록 규칙을 지키고 id가 겹치지 않는다", () => {
  assert.equal(SEED_COURSES.length, 100)
  assert.equal(new Set(SEED_COURSES.map((c) => c.id)).size, 100)
  for (const course of SEED_COURSES) {
    assert.deepEqual({ title: course.title, ok: parseCourse(course).ok }, { title: course.title, ok: true })
    // 좌표를 잘못 적으면 한 코스의 장소가 터무니없이 멀어진다
    assert.ok(totalKm(course.stops) < 40, course.title)
  }
})
