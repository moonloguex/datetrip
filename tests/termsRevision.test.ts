import assert from "node:assert/strict"
import { test } from "node:test"
import { isTermsRevisionEffective } from "../src/lib/termsRevision"

test("한국 시간 시행일 0시부터 시행된다", () => {
  assert.equal(isTermsRevisionEffective(new Date("2027-01-10T14:59:59Z")), false)
  assert.equal(isTermsRevisionEffective(new Date("2027-01-10T15:00:00Z")), true)
})
