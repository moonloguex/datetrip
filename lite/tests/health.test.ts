import assert from "node:assert/strict"
import { mock, test } from "node:test"

delete process.env.UPSTASH_REDIS_REST_URL
delete process.env.UPSTASH_REDIS_REST_TOKEN

// prisma.ts는 globalThis에 이미 있는 클라이언트를 다시 쓴다. 가짜를 먼저 넣어 어떤 DB에도 접속하지 않는다
const query = mock.fn(async (): Promise<unknown> => [])
Object.assign(globalThis, { prisma: { $queryRaw: query } })
const load = () => import("../src/app/api/health/route")
const call = async (ip: string) =>
  (await load()).GET(new Request("http://localhost/api/health", { headers: { "x-forwarded-for": ip } }))

test("DB에 닿으면 200을 돌려주고 저장하지 않게 한다", async () => {
  const res = await call("1.1.1.1")
  assert.equal(res.status, 200)
  assert.equal(res.headers.get("cache-control"), "no-store")
  assert.deepEqual(await res.json(), { ok: true })
})

test("DB에 닿지 못하면 오류 내용 없이 503을 돌려준다", async (t) => {
  const error = mock.method(console, "error", () => {})
  t.after(() => error.mock.restore())
  query.mock.mockImplementationOnce(async () => {
    throw new Error("Can't reach database server at secret-host")
  })
  const res = await call("1.1.1.1")
  assert.equal(res.status, 503)
  assert.equal(await res.text(), '{"ok":false}')
  assert.equal(error.mock.callCount(), 1)
})

test("너무 자주 부르면 DB를 확인하지 않고 막는다", async () => {
  for (let i = 0; i < 30; i++) assert.equal((await call("2.2.2.2")).status, 200)
  const before = query.mock.callCount()
  assert.equal((await call("2.2.2.2")).status, 429)
  assert.equal(query.mock.callCount(), before)
})
