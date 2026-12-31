import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"
import { OVERSEAS_VENDORS } from "../src/lib/legal"

test("국외 이전 업체마다 법이 정한 항목을 빠짐없이 적는다", () => {
  assert.equal(OVERSEAS_VENDORS.length, 5)
  for (const vendor of OVERSEAS_VENDORS) {
    for (const [field, value] of Object.entries(vendor)) assert.ok(value.trim(), `${vendor.name}: ${field}`)
  }
})

test("약관과 방침에 이 사이트에 없는 기능을 적지 않는다", () => {
  for (const path of ["src/lib/legal.ts", "src/app/terms/page.tsx", "src/app/privacy/page.tsx"]) {
    // "좋아요"는 "~해도 좋아요"처럼 평범한 말로도 쓰여 여기서는 검사하지 않는다
    assert.doesNotMatch(readFileSync(path, "utf8"), /로그인|회원|탈퇴|OAuth|인공지능|\bAI\b|사진|댓글|결제/, path)
  }
})
