import { afterEach, test } from "node:test"
import assert from "node:assert/strict"
import { hashPin, keyedHash, verifyPin } from "@/lib/secret"

const env = process.env as Record<string, string | undefined>
afterEach(() => {
  delete env.APP_SECRET
  delete env.NODE_ENV
})

test("비밀번호는 매번 다른 해시로 저장되고 맞는 값만 통과한다", async () => {
  env.APP_SECRET = "a"
  const [first, second] = await Promise.all([hashPin("0420"), hashPin("0420")])
  assert.notEqual(first, second)
  assert.equal(first.includes("0420"), false)
  assert.equal(await verifyPin("0420", first), true)
  assert.equal(await verifyPin("0421", first), false)

  // DB만 유출된 경우: 비밀키가 다르면 맞는 숫자를 넣어도 일치하지 않는다
  env.APP_SECRET = "b"
  assert.equal(await verifyPin("0420", first), false)
})

test("production에서 비밀키가 없으면 약한 해시를 만들지 않고 실패한다", () => {
  env.NODE_ENV = "production"
  assert.throws(() => keyedHash("reporter", "1.2.3.4"), /APP_SECRET/)
})
