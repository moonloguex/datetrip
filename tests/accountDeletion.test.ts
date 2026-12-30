// DB, 로그인, Blob을 모두 모의 객체로 바꿔 탈퇴 순서와 실패 처리만 확인한다.
import assert from "node:assert/strict"
import { createRequire } from "node:module"
import { pathToFileURL } from "node:url"
import { beforeEach, mock, test } from "node:test"

const calls: string[] = []
let photoResults: Array<Error | null> = []
let dbError: Error | null = null
let copyError: Error | null = null
let session: { user: { id: string } } | null = null
let userExists = true
let revisionEffective = true

const src = (path: string) => new URL(`../src/${path}`, import.meta.url).href

mock.module("@sentry/nextjs", {
  namedExports: { captureException: () => calls.push("sentry") },
})
mock.module("next/cache", { namedExports: { revalidatePath: () => {} } })
// tsx는 src를 CommonJS로 불러오므로 이 패키지의 CommonJS 쪽 파일을 지정해야 mock이 걸린다.
const blobPath = createRequire(import.meta.url).resolve("@vercel/blob")
mock.module(pathToFileURL(blobPath).href, {
  namedExports: {
    put: async (path: string) => {
      calls.push("put")
      return { url: `https://blob/${path}` }
    },
    del: async (url: string) => calls.push(`del ${url.split("/").slice(3, 5).join("/")}`),
  },
})
mock.module(src("auth.ts"), { namedExports: { auth: async () => session } })
mock.module(src("lib/userPhotos.ts"), {
  namedExports: {
    userPhotoPrefix: (id: string) => `places/${id}/`,
    deleteUserPhotos: async (id: string, options?: { keepUrls?: Set<string> }) => {
      const kept = [...(options?.keepUrls ?? [])]
      calls.push(["photos", id, ...kept].join(" "))
      const error = photoResults.shift()
      if (error) throw error
      return kept
    },
    copyPhotosAnonymously: async (urls: string[]) => {
      if (urls.length > 0) calls.push("copy")
      if (copyError) throw copyError
      return new Map(urls.map((url) => [url, `${url}-copy`]))
    },
    discardPhotos: async (urls: string[]) => {
      if (urls.length > 0) calls.push(`discard ${urls.join(" ")}`)
    },
  },
})
mock.module(src("lib/termsRevision.ts"), {
  namedExports: { isTermsRevisionEffective: () => revisionEffective },
})
mock.module(src("lib/withdrawal.ts"), {
  namedExports: {
    getPublicTripPhotoUrls: async () => new Set(["pic"]),
    deleteUserKeepingPublicTrips: async (id: string, urls: Map<string, string>) => {
      calls.push(`db-keep ${id} ${[...urls].flat().join(">")}`)
      if (dbError) throw dbError
    },
  },
})
mock.module(src("lib/prisma.ts"), {
  namedExports: {
    prisma: {
      user: {
        delete: async () => {
          calls.push("db")
          if (dbError) throw dbError
        },
        findUnique: async () => (userExists ? { id: "u1" } : null),
      },
    },
  },
})

const load = async () => ({
  ...(await import("../src/app/actions/account")),
  ...(await import("../src/app/api/upload/route")),
})

beforeEach(() => {
  calls.length = 0
  photoResults = []
  dbError = null
  copyError = null
  session = { user: { id: "u1" } }
  userExists = true
  revisionEffective = true
  mock.method(console, "error", () => {})
})

test("사진, 계정, 남은 사진 순서로 지운다", async () => {
  const { deleteAccount } = await load()
  assert.deepEqual(await deleteAccount(), { ok: true })
  assert.deepEqual(calls, ["photos u1", "db", "photos u1"])
})

test("사진 삭제가 실패하면 계정을 지우지 않는다", async () => {
  const { deleteAccount } = await load()
  photoResults = [new Error("blob down")]
  assert.equal((await deleteAccount()).ok, false)
  assert.deepEqual(calls, ["photos u1", "sentry"])
})

test("계정 삭제가 실패하면 실패로 알린다", async () => {
  const { deleteAccount } = await load()
  dbError = new Error("db down")
  assert.equal((await deleteAccount()).ok, false)
  assert.deepEqual(calls, ["photos u1", "db"])
})

test("계정을 지운 뒤의 정리 실패는 기록하고 탈퇴는 성공시킨다", async () => {
  const { deleteAccount } = await load()
  photoResults = [null, new Error("blob down")]
  assert.deepEqual(await deleteAccount(), { ok: true })
  assert.deepEqual(calls, ["photos u1", "db", "photos u1", "sentry"])
})

test("로그인하지 않았으면 아무것도 지우지 않는다", async () => {
  const { deleteAccount } = await load()
  session = null
  assert.equal((await deleteAccount()).ok, false)
  assert.deepEqual(calls, [])
})

test("공개 코스를 남기면 사진을 복사하고 원본은 계정을 지운 뒤 정리한다", async () => {
  const { deleteAccount } = await load()
  assert.deepEqual(await deleteAccount({ keepPublicTrips: true }), { ok: true })
  assert.deepEqual(calls, ["photos u1 pic", "copy", "db-keep u1 pic>pic-copy", "photos u1"])
})

test("복사가 실패하면 계정을 지우지 않는다", async () => {
  const { deleteAccount } = await load()
  copyError = new Error("blob down")
  assert.equal((await deleteAccount({ keepPublicTrips: true })).ok, false)
  assert.deepEqual(calls, ["photos u1 pic", "copy", "sentry"])
})

test("코스를 넘기지 못하면 복사본을 지우고 원본은 둔다", async () => {
  const { deleteAccount } = await load()
  dbError = new Error("db down")
  assert.equal((await deleteAccount({ keepPublicTrips: true })).ok, false)
  assert.deepEqual(calls, [
    "photos u1 pic",
    "copy",
    "db-keep u1 pic>pic-copy",
    "discard pic-copy",
  ])
})

test("새 약관 시행 전에 남기기를 요청하면 아무것도 지우지 않고 거절한다", async () => {
  const { deleteAccount } = await load()
  revisionEffective = false
  assert.equal((await deleteAccount({ keepPublicTrips: true })).ok, false)
  assert.deepEqual(calls, [])
})

test("true가 아닌 값이 오면 모두 삭제한다", async () => {
  const { deleteAccount } = await load()
  await deleteAccount({ keepPublicTrips: "yes" as unknown as boolean })
  assert.deepEqual(calls, ["photos u1", "db", "photos u1"])
})

function uploadRequest() {
  const body = new FormData()
  body.append("file", new File(["x"], "a.jpg", { type: "image/jpeg" }))
  return new Request("http://localhost/api/upload", { method: "POST", body })
}

test("탈퇴한 사용자의 업로드는 되돌린다", async () => {
  const { POST } = await load()
  userExists = false
  assert.equal((await POST(uploadRequest())).status, 401)
  assert.deepEqual(calls, ["put", "del places/u1"])
})

test("일반 사용자의 업로드는 그대로 성공한다", async () => {
  const { POST } = await load()
  assert.equal((await POST(uploadRequest())).status, 200)
  assert.deepEqual(calls, ["put"])
})
