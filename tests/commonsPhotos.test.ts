import assert from "node:assert/strict"
import { test } from "node:test"
import { SEED_TRIPS } from "../prisma/seed-data"
import {
  COMMONS_PHOTOS,
  WIKIMEDIA_PREFIX,
  commonsFileName,
  migratedPhotoUrl,
  toCommonsPhoto,
} from "../src/lib/commonsPhotos"

const BASE = "https://upload.wikimedia.org/wikipedia/commons"

test("축소본과 원본 주소에서 파일 이름을 꺼낸다", () => {
  assert.equal(commonsFileName(`${BASE}/thumb/9/93/63_Building.jpg/960px-63_Building.jpg`), "63 Building.jpg")
  assert.equal(commonsFileName(`${BASE}/b/b3/Cheongdam-dong.jpg`), "Cheongdam-dong.jpg")
  assert.equal(
    commonsFileName(`${BASE}/thumb/2/2e/%EB%B0%A9%EC%82%B0%EC%8B%9C%EC%9E%A5.jpg/960px-x.jpg`),
    "방산시장.jpg",
  )
  assert.equal(commonsFileName("https://upload.wikimedia.org/wikipedia/en/a/ab/x.jpg"), null)
  assert.equal(commonsFileName("https://example.com/wikipedia/commons/a/ab/x.jpg"), null)
})

test("시드의 위키미디어 주소는 모두 파일 이름을 읽을 수 있다", () => {
  const urls = SEED_TRIPS.flatMap((t) => t.places.map((p) => p.imageUrl ?? "")).filter((u) =>
    u.startsWith(WIKIMEDIA_PREFIX),
  )
  assert.ok(urls.length > 0)
  for (const url of urls) assert.ok(commonsFileName(url), url)
})

test("커먼즈 응답의 HTML을 걷어내고 출처를 만든다", () => {
  const photo = toCommonsPhoto("https://a", "Some Park.jpg", "https://commons.wikimedia.org/wiki/File:Some_Park.jpg", {
    Artist: { value: '<a href="//x">Kim &amp; Lee</a>' },
    LicenseShortName: { value: "CC BY-SA 4.0" },
    LicenseUrl: { value: "http://creativecommons.org/licenses/by-sa/4.0" },
    DateTimeOriginal: { value: '2019-05-01<div style="display: none;">date QS:P571,+1999</div>' },
  })
  assert.equal(photo?.author, "Kim & Lee")
  assert.equal(photo?.year, "2019")
  assert.equal(photo?.title, "Some Park")
  assert.equal(photo?.licenseUrl, "https://creativecommons.org/licenses/by-sa/4.0")
})

test("저작자나 이용 조건이 없으면 기록을 만들지 않고, 링크로 못 쓰는 값은 버린다", () => {
  assert.equal(toCommonsPhoto("a", "b.jpg", "c", { Artist: { value: "Kim" } }), null)
  assert.equal(toCommonsPhoto("a", "b.jpg", "c", { LicenseShortName: { value: "CC0" } }), null)
  const photo = toCommonsPhoto("a", "b.jpg", "c", {
    Artist: { value: "Kim" },
    LicenseShortName: { value: "CC0" },
    LicenseUrl: { value: "javascript:alert(1)" },
    DateTimeOriginal: { value: "2098-01-01" },
  })
  assert.equal(photo?.year, null)
  assert.equal(photo?.licenseUrl, null)
})

test("옮긴 사진만 새 주소로 바꾼다", () => {
  const base = { title: "", author: "", year: null, license: "", licenseUrl: null, sourceUrl: "" }
  const photos = [
    { ...base, originalUrl: "https://a", blobUrl: "https://blob/a" },
    { ...base, originalUrl: "https://b", blobUrl: null },
  ]
  assert.equal(migratedPhotoUrl("https://a", photos), "https://blob/a")
  assert.equal(migratedPhotoUrl("https://b", photos), "https://b")
  assert.equal(migratedPhotoUrl("/photos/c.jpg", photos), "/photos/c.jpg")
})

test("출처 기록에 같은 사진이 두 번 들어가지 않는다", () => {
  assert.equal(new Set(COMMONS_PHOTOS.map((p) => p.originalUrl)).size, COMMONS_PHOTOS.length)
})
