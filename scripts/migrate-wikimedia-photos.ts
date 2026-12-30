// 위키미디어에서 직접 불러오던 장소 사진을 Vercel Blob으로 옮기는 스크립트.
//
// 왜: 남의 서버 주소를 그대로 쓰면 그쪽에서 파일을 지우거나 이름을 바꿀 때 사진이 깨진다.
//     (2026-12-30 확인: 운영에서 깨진 주소 17개는 모두 원본이 사라진 것이었다.)
//     이미 사라진 사진은 내려받을 수 없으므로 fix-broken-place-images.ts를 먼저 실행할 것.
//
//   npx tsx scripts/migrate-wikimedia-photos.ts             미리 보기 (--dry-run과 같음, 아무것도 쓰지 않음)
//   npx tsx scripts/migrate-wikimedia-photos.ts --credits   출처 기록만 src/data/commonsPhotos.json에 저장
//   npx tsx scripts/migrate-wikimedia-photos.ts --apply     Blob에 올리고 DB 주소를 교체
//
// 안전장치:
//   - 출처 기록(JSON)에 없는 사진은 --apply가 건너뛴다. 출처 표시 없이 옮겨지는 사진이 없게 하기 위해서다.
//   - 내려받기 → 업로드가 끝난 뒤에만 DB를 바꾼다. 실패한 사진은 원래 주소로 남는다.
//   - Blob 경로가 원본 주소에서 정해지므로 중간에 끊겨도 다시 실행하면 이어진다(중복 파일 없음).
//   - 작성자를 구분하지 않고 주소만 본다(시드와 사용자 코스를 같게 다루는 원칙).
//
// 필요한 환경변수(.env.local): DATABASE_URL, --apply는 BLOB_READ_WRITE_TOKEN도.
// 선택: WIKIMEDIA_CONTACT. 위키미디어는 자동 요청에 연락처를 적길 권한다. 넣으면 User-Agent에 붙는다.

import { createHash } from "node:crypto"
import { readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"
import { put } from "@vercel/blob"
import { PrismaClient } from "@prisma/client"
import { config } from "dotenv"
import { SEED_TRIPS } from "../prisma/seed-data"
import {
  WIKIMEDIA_PREFIX,
  commonsFileName,
  toCommonsPhoto,
  type CommonsMetadata,
  type CommonsPhoto,
} from "../src/lib/commonsPhotos"

config({ path: [".env.local", ".env"] })

const RECORDS_PATH = join(__dirname, "../src/data/commonsPhotos.json")
const API_BATCH_SIZE = 20
// 0.3초 간격으로 요청하니 30여 장 뒤부터 429가 났다(2026-12-30 확인).
const DOWNLOAD_DELAY_MS = 2000
const MAX_ATTEMPTS = 4
const MAX_WAIT_SECONDS = 15 * 60
const MAX_BYTES = 20 * 1024 * 1024
const EXTENSIONS: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }

const contact = process.env.WIKIMEDIA_CONTACT
const USER_AGENT = `photo-migration-script/1.0${contact ? ` (${contact})` : ""}`

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

type Mode = "dry-run" | "credits" | "apply"

function parseMode(args: string[]): Mode {
  const unknown = args.filter((a) => !["--dry-run", "--credits", "--apply"].includes(a))
  // 오타(--aply 등)를 조용히 미리 보기로 넘기면 적용됐다고 착각할 수 있다.
  if (unknown.length > 0) throw new Error(`알 수 없는 옵션: ${unknown.join(" ")}`)
  if (args.length > 1) throw new Error("옵션은 하나만 쓸 수 있습니다.")
  return (args[0]?.slice(2) as Mode | undefined) ?? "dry-run"
}

function readRecords(): Map<string, CommonsPhoto> {
  const list = JSON.parse(readFileSync(RECORDS_PATH, "utf8")) as CommonsPhoto[]
  return new Map(list.map((p) => [p.originalUrl, p]))
}

function writeRecords(records: Map<string, CommonsPhoto>) {
  const list = [...records.values()].sort((a, b) => a.originalUrl.localeCompare(b.originalUrl, "en"))
  writeFileSync(RECORDS_PATH, `${JSON.stringify(list, null, 2)}\n`)
}

function sourceOf(url: string | null): string {
  if (!url) return "사진 없음"
  if (url.startsWith("/")) return "저장소 (public/photos)"
  const { hostname } = new URL(url)
  if (hostname.endsWith(".public.blob.vercel-storage.com")) return "Vercel Blob"
  return hostname
}

async function request(url: string): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      signal: AbortSignal.timeout(30_000),
    })
    if (res.ok) return res
    const canRetry = res.status === 429 || res.status >= 500
    if (!canRetry || attempt === MAX_ATTEMPTS) throw new Error(`HTTP ${res.status}`)
    // 위키미디어는 429와 함께 10분(600초)을 기다리라고 한다. 더 일찍 다시 부르면 계속 막힌다.
    const retryAfter = Number(res.headers.get("retry-after"))
    const waitMs = retryAfter > 0 ? Math.min(retryAfter, MAX_WAIT_SECONDS) * 1000 : 2000 * 2 ** (attempt - 1)
    if (waitMs >= 10_000) console.log(`  요청이 많아 ${Math.ceil(waitMs / 60_000)}분 기다립니다 (HTTP ${res.status})`)
    await sleep(waitMs)
  }
}

type ApiResponse = {
  query?: {
    normalized?: { from: string; to: string }[]
    redirects?: { from: string; to: string }[]
    pages?: {
      title: string
      imageinfo?: { descriptionurl: string; extmetadata?: CommonsMetadata }[]
    }[]
  }
}

/** 출처를 확인한 사진과, 확인하지 못한 주소를 나눠 돌려준다. */
async function fetchCredits(urls: string[]) {
  const found: CommonsPhoto[] = []
  const failed: string[] = []
  const targets = urls.flatMap((url) => {
    const name = commonsFileName(url)
    if (!name) failed.push(url)
    return name ? [{ url, name }] : []
  })

  for (let i = 0; i < targets.length; i += API_BATCH_SIZE) {
    const batch = targets.slice(i, i + API_BATCH_SIZE)
    const query = new URLSearchParams({
      action: "query",
      format: "json",
      formatversion: "2",
      redirects: "1",
      prop: "imageinfo",
      iiprop: "url|extmetadata",
      iiextmetadatafilter: "Artist|LicenseShortName|LicenseUrl|DateTimeOriginal",
      titles: batch.map((t) => `File:${t.name}`).join("|"),
    })
    const res = await request(`https://commons.wikimedia.org/w/api.php?${query}`)
    const { query: result } = (await res.json()) as ApiResponse

    for (const { url, name } of batch) {
      // 이름이 정리되거나(normalized) 바뀐(redirects) 파일은 응답의 제목이 요청과 다르다.
      let title = `File:${name}`
      title = result?.normalized?.find((n) => n.from === title)?.to ?? title
      title = result?.redirects?.find((r) => r.from === title)?.to ?? title
      const info = result?.pages?.find((p) => p.title === title)?.imageinfo?.[0]
      const photo = info && toCommonsPhoto(url, name, info.descriptionurl, info.extmetadata ?? {})
      if (photo) found.push(photo)
      else failed.push(url)
    }
  }
  return { found, failed }
}

async function copyToBlob(url: string): Promise<string> {
  const res = await request(url)
  const type = res.headers.get("content-type")?.split(";")[0] ?? ""
  const ext = EXTENSIONS[type]
  if (!ext) throw new Error(`지원하지 않는 형식: ${type || "알 수 없음"}`)
  const body = Buffer.from(await res.arrayBuffer())
  if (body.length === 0 || body.length > MAX_BYTES) throw new Error(`파일 크기 이상: ${body.length}바이트`)

  // places/{userId}/는 탈퇴할 때 통째로 지워지므로, 사용자 폴더와 겹치지 않는 경로를 쓴다.
  const hash = createHash("sha256").update(url).digest("hex").slice(0, 16)
  const blob = await put(`places/commons/${hash}.${ext}`, body, {
    access: "public",
    contentType: type,
    addRandomSuffix: false,
    allowOverwrite: true,
  })
  return blob.url
}

async function main() {
  const mode = parseMode(process.argv.slice(2))
  const records = readRecords()

  // 출처 기록은 DB 없이도 만들 수 있다(시드에 적힌 사진만). 나머지 모드는 DB가 꼭 필요하다.
  const hasDatabase = Boolean(process.env.DATABASE_URL)
  if (!hasDatabase && mode !== "credits") throw new Error("DATABASE_URL이 없습니다. .env.local을 확인하세요.")
  if (mode === "apply" && !process.env.BLOB_READ_WRITE_TOKEN) {
    throw new Error("BLOB_READ_WRITE_TOKEN이 없습니다. .env.local을 확인하세요.")
  }

  const prisma = hasDatabase ? new PrismaClient() : null
  try {
    const places = prisma
      ? await prisma.place.findMany({ select: { imageUrl: true } })
      : SEED_TRIPS.flatMap((t) => t.places.map((p) => ({ imageUrl: p.imageUrl ?? null })))

    const bySource = new Map<string, { places: number; urls: Set<string> }>()
    const usage = new Map<string, number>()
    for (const { imageUrl } of places) {
      const source = sourceOf(imageUrl)
      const row = bySource.get(source) ?? { places: 0, urls: new Set<string>() }
      row.places++
      if (imageUrl) {
        row.urls.add(imageUrl)
        if (imageUrl.startsWith(WIKIMEDIA_PREFIX)) usage.set(imageUrl, (usage.get(imageUrl) ?? 0) + 1)
      }
      bySource.set(source, row)
    }
    console.log(`사진 출처별 집계 (${prisma ? "DB" : "시드 파일"} 기준)`)
    for (const [source, row] of [...bySource].sort((a, b) => b[1].places - a[1].places)) {
      console.log(`  ${source}: 장소 ${row.places}곳, 주소 ${row.urls.size}개`)
    }

    const missing = [...usage.keys()].filter((url) => !records.has(url))

    if (mode === "credits") {
      const { found, failed } = await fetchCredits(missing)
      for (const photo of found) records.set(photo.originalUrl, photo)
      writeRecords(records)
      console.log(`\n출처 기록 ${found.length}건 추가, 전체 ${records.size}건`)
      for (const url of failed) console.log(`  확인 실패(옮기지 않음): ${url}`)
      console.log("src/data/commonsPhotos.json을 커밋하고 배포한 뒤 --apply를 실행하세요.")
      return
    }

    console.log(`\n옮길 사진 ${usage.size - missing.length}개, 출처 기록이 없어 건너뛸 사진 ${missing.length}개`)
    for (const url of missing) console.log(`  건너뜀: ${url}`)

    let changed = 0
    const errors: string[] = []
    for (const [url, count] of usage) {
      const record = records.get(url)
      if (!record) continue
      if (mode === "dry-run") {
        console.log(`  ${record.title} (장소 ${count}곳, ${record.author}, ${record.license})`)
        continue
      }
      try {
        if (!record.blobUrl) {
          record.blobUrl = await copyToBlob(url)
          // 중간에 끊겨도 어디까지 올렸는지 남도록 한 장마다 저장한다.
          writeRecords(records)
          await sleep(DOWNLOAD_DELAY_MS)
        }
        // id 목록이 아니라 주소로 다시 찾아, 그 사이 사용자가 바꾼 사진을 덮어쓰지 않는다.
        const result = await prisma!.place.updateMany({
          where: { imageUrl: url },
          data: { imageUrl: record.blobUrl },
        })
        changed += result.count
        console.log(`  완료: ${record.title} (장소 ${result.count}곳)`)
      } catch (error) {
        errors.push(url)
        console.error(`  실패: ${url} (${error instanceof Error ? error.message : error})`)
      }
    }

    if (mode === "dry-run") {
      console.log("\n미리 보기입니다. 아무것도 바꾸지 않았습니다.")
      return
    }
    console.log(`\n장소 ${changed}곳의 주소를 바꿨습니다. 실패 ${errors.length}개.`)
    console.log("바뀐 src/data/commonsPhotos.json도 커밋하세요. 시드를 다시 돌릴 때 옮긴 주소를 쓰게 됩니다.")
    if (errors.length > 0) process.exitCode = 1
  } finally {
    await prisma?.$disconnect()
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
