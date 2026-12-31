import assert from "node:assert/strict"
import { test } from "node:test"
import { findBlockedContent, parseCourse } from "../src/lib/course"

test("링크와 연락처는 모양을 바꿔 써도 막는다", () => {
  const blocked = [
    "https://spam.example",
    "tg://resolve",
    "www.spam.example",
    "bit.ly/abc",
    "naver.com",
    "naver.com으로 오세요",
    "ｎａｖｅｒ．ｃｏｍ",
    "naver[.]com",
    "naver(.)com",
    "naver(dot)com",
    "naver 닷 com",
    "na\u200Bver.c\u200Dom",
    "nav\uFEFFer.com",
    "010-1234-5678",
    "010 1234 5678",
    "010.1234.5678",
    "01012345678",
    "02-123-4567",
    "0507-1234-5678",
    "1588-1234",
    "문의 15771234",
    "+82 10 1234 5678",
    "오픈 채팅 문의",
    "카톡 ID abc",
    "DM 주세요",
  ]
  for (const text of blocked) assert.notEqual(findBlockedContent(text), null, text)
})

test("평범한 글은 통과한다", () => {
  const allowed = ["Mr.Kim", "3.5km", "2026-12-31", "12,000원", "1592-1598년 임진왜란", "1500 2000원", "09:00-18:00", "A.P.C. 매장"]
  for (const text of allowed) assert.equal(findBlockedContent(text), null, text)
})

test("모든 입력칸을 검사하고, 어떤 규칙에 걸렸는지는 알리지 않는다", () => {
  const stop = (over = {}) => ({ kakaoPlaceId: null, name: "카페", latitude: 37.5, longitude: 127, memo: "", ...over })
  const course = (over = {}) => ({ title: "산책", area: "성수", note: "", author: "", stops: [stop(), stop()], ...over })
  assert.ok(parseCourse(course()).ok)
  const spam = "bit.ly/abc"
  const inputs = [
    ...["title", "area", "note", "author"].map((field) => course({ [field]: spam })),
    course({ stops: [stop(), stop({ name: spam })] }),
    course({ stops: [stop(), stop({ memo: "010-1234-5678" })] }),
  ]
  for (const input of inputs) {
    assert.deepEqual(parseCourse(input), { ok: false, error: "링크나 연락처는 넣을 수 없어요" })
  }
})
