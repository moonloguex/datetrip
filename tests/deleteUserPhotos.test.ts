// 실제 Vercel Blob에는 접속하지 않음. SDK의 API 주소를 이 파일이 띄운 가짜 서버로 돌려
// SDK의 요청 형식, 페이지 처리, 재시도까지 실제 코드로 확인한다.
import assert from "node:assert/strict"
import { createServer } from "node:http"
import type { AddressInfo } from "node:net"
import { after, before, beforeEach, mock, test } from "node:test"

const HOST = "https://fake.public.blob.vercel-storage.com/"
let store = new Set<string>()
let failDelete = false
const purged: string[] = []
let failPurge = false

mock.module("@vercel/functions", {
  namedExports: {
    dangerouslyDeleteBySrcImage: async (urls: string[]) => {
      if (failPurge) throw new Error("429")
      assert.ok(urls.length <= 16)
      purged.push(...urls)
    },
  },
})

const server = createServer(async (req, res) => {
  const url = new URL(req.url!, "http://localhost")
  const send = (status: number, body: unknown) => {
    res.writeHead(status, { "content-type": "application/json" })
    res.end(JSON.stringify(body))
  }
  if (url.pathname.endsWith("/delete")) {
    if (failDelete) return send(503, { error: { code: "service_unavailable" } })
    let raw = ""
    for await (const chunk of req) raw += chunk
    for (const u of JSON.parse(raw).urls) store.delete(u.replace(HOST, ""))
    return send(200, {})
  }
  // 커서는 "마지막으로 돌려준 경로". 앞 페이지를 지워도 다음 페이지가 밀리지 않는다.
  const cursor = url.searchParams.get("cursor") ?? ""
  const limit = Number(url.searchParams.get("limit"))
  const matched = [...store]
    .sort()
    .filter((p) => p.startsWith(url.searchParams.get("prefix")!) && p > cursor)
  const page = matched.slice(0, limit)
  send(200, {
    blobs: page.map((pathname) => ({
      url: HOST + pathname,
      downloadUrl: HOST + pathname,
      pathname,
      size: 1,
      uploadedAt: new Date().toISOString(),
      etag: "x",
    })),
    hasMore: matched.length > limit,
    cursor: page.at(-1),
  })
})

let deleteUserPhotos: typeof import("../src/lib/userPhotos").deleteUserPhotos

before(async () => {
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve))
  const { port } = server.address() as AddressInfo
  process.env.VERCEL_BLOB_API_URL = `http://127.0.0.1:${port}`
  process.env.BLOB_READ_WRITE_TOKEN = "vercel_blob_rw_fake_fake"
  ;({ deleteUserPhotos } = await import("../src/lib/userPhotos"))
})
after(() => server.close())
beforeEach(() => {
  store = new Set()
  failDelete = false
  failPurge = false
  purged.length = 0
})

test("여러 페이지의 사진을 모두 지우고 다른 사람과 시드 사진은 남긴다", async () => {
  const others = ["places/user10/1.jpg", "places/user2/1.jpg", "places/user1-99.jpg"]
  others.forEach((p) => store.add(p))
  for (let i = 0; i < 250; i++) store.add(`places/user1/${i}.jpg`)

  await deleteUserPhotos("user1")

  assert.deepEqual([...store].sort(), others.sort())
  assert.equal(new Set(purged).size, 250)
})

test("사진이 없으면 그냥 통과한다", async () => {
  await deleteUserPhotos("user1")
})

test("CDN 캐시 비우기가 실패해도 원본은 지우고 통과한다", async (t) => {
  t.mock.method(console, "error", () => {})
  store.add("places/user1/1.jpg")
  failPurge = true
  await deleteUserPhotos("user1")
  assert.equal(store.size, 0)
})

test("Blob 장애가 이어지면 제한 시간 안에 실패하고, 복구 후 재시도하면 지워진다", async () => {
  store.add("places/user1/1.jpg")
  failDelete = true
  const start = Date.now()
  await assert.rejects(deleteUserPhotos("user1", 300), /시간 초과/)
  assert.ok(Date.now() - start < 900)
  assert.equal(store.size, 1)

  failDelete = false
  await deleteUserPhotos("user1")
  assert.equal(store.size, 0)
})
