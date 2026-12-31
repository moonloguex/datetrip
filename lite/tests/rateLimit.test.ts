import assert from "node:assert/strict"
import { mock, test } from "node:test"

// 개발자 컴퓨터에 진짜 Upstash 주소가 있어도 테스트가 접속하지 않게, 모듈을 읽기 전에 지운다
delete process.env.UPSTASH_REDIS_REST_URL
delete process.env.UPSTASH_REDIS_REST_TOKEN
const load = () => import("../src/lib/rateLimit")

test("전체 상한은 30번째까지 통과하고 31번째를 막는다", async () => {
  const { GLOBAL_KEY, isAllowedKey } = await load()
  for (let i = 1; i <= 30; i++) assert.equal(await isAllowedKey("createGlobal", GLOBAL_KEY), true, `${i}번째`)
  assert.equal(await isAllowedKey("createGlobal", GLOBAL_KEY), false)
})

test("상한 알림은 같은 시간대에 한 번만 보낸다", async () => {
  const { isFirstNoticeInMemory } = await load()
  assert.equal(isFirstNoticeInMemory("createGlobal", 0), true)
  assert.equal(isFirstNoticeInMemory("createGlobal", 3_599_999), false)
  assert.equal(isFirstNoticeInMemory("createGlobal", 3_600_000), true)
})

test("시간이 지난 IP 기록은 다음 요청 때 메모리에서 지운다", async () => {
  const { allowInMemory, countInMemory } = await load()
  const later = Date.now() + 10 * 3_600_000
  allowInMemory("create", "1.1.1.1", later)
  allowInMemory("search", "1.1.1.1", later)
  assert.equal(countInMemory(), 2)
  allowInMemory("create", "2.2.2.2", later + 600_000)
  assert.equal(countInMemory(), 1)
})

test("운영인데 Upstash가 없으면 한 번만 기록하고 요청은 막지 않는다", async (t) => {
  const error = mock.method(console, "error", () => {})
  const before = process.env.VERCEL_ENV
  process.env.VERCEL_ENV = "production"
  t.after(() => {
    error.mock.restore()
    if (before === undefined) delete process.env.VERCEL_ENV
    else process.env.VERCEL_ENV = before
  })
  // 앞선 테스트가 이미 첫 확인을 마쳤으므로, 주소를 달리해 새 인스턴스처럼 모듈을 다시 읽는다
  const path = "../src/lib/rateLimit.ts?fresh"
  const { isAllowedKey } = (await import(path)) as Awaited<ReturnType<typeof load>>
  assert.equal(await isAllowedKey("search", "3.3.3.3"), true)
  assert.equal(await isAllowedKey("search", "3.3.3.3"), true)
  assert.equal(error.mock.callCount(), 1)
})
