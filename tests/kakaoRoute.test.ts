import { afterEach, beforeEach, mock, test } from "node:test"
import assert from "node:assert/strict"
import { getWalkLegs, parseWalkResponse } from "@/lib/kakaoRoute"

const ok = {
  status: "OK",
  route: {
    properties: { totalDistance: 640, totalTime: 580 },
    legs: [{ steps: [{ path: { points: [[127.04, 37.54], [127.05, 37.55]] } }, { path: null }] }],
  },
}
const points = [0, 1, 2, 3, 4, 5].map((i) => ({ latitude: 37.54 + i * 0.005, longitude: 127.04 }))

beforeEach(() => {
  process.env.KAKAO_REST_API_KEY = "test"
  mock.method(console, "error", () => {})
})
afterEach(() => mock.restoreAll())

test("좌표를 [위도, 경도]로 뒤집고 경로가 없으면 null", () => {
  assert.deepEqual(parseWalkResponse(ok), {
    meters: 640, seconds: 580, path: [[37.54, 127.04], [37.55, 127.05]],
  })
  assert.equal(parseWalkResponse({ status: "NOT_FOUND" }), null)
  assert.equal(parseWalkResponse(null), null)
})

test("한 구간이 실패해도 나머지 구간은 자기 자리에 남는다", async () => {
  let n = 0
  mock.method(globalThis, "fetch", async () =>
    n++ === 1 ? new Response("", { status: 500 }) : Response.json(ok))
  const legs = await getWalkLegs(points)
  assert.deepEqual(legs.map(Boolean), [true, false, true, true, true])
})

test("쿼터 초과면 남은 구간을 더 부르지 않는다", async () => {
  const f = mock.method(globalThis, "fetch", async () => new Response("", { status: 429 }))
  assert.deepEqual(await getWalkLegs(points), [null, null, null, null, null])
  assert.ok(f.mock.callCount() <= 3)
})

test("키가 없거나 걸어갈 거리가 아니면 호출하지 않는다", async () => {
  const f = mock.method(globalThis, "fetch", async () => Response.json(ok))
  assert.deepEqual(await getWalkLegs([points[0], { latitude: 35.1, longitude: 129.0 }]), [null])
  delete process.env.KAKAO_REST_API_KEY
  await getWalkLegs(points)
  assert.equal(f.mock.callCount(), 0)
})
