// 위키미디어 커먼즈 사진의 출처 기록과, Blob으로 옮긴 뒤의 주소.
//
// 기록을 DB가 아니라 저장소의 JSON에 두는 이유: 스키마를 바꾸지 않아도 되고,
// "출처 표시가 먼저 배포된 사진만 옮긴다"를 PR에서 눈으로 확인할 수 있다.
// JSON은 scripts/migrate-wikimedia-photos.ts가 쓴다. 손으로 고치지 말 것.

import records from "../data/commonsPhotos.json"

export type CommonsPhoto = {
  /** 옮기기 전 주소. 기록을 찾는 열쇠 */
  originalUrl: string
  /** 옮긴 뒤 주소. 아직 옮기지 않았으면 null */
  blobUrl: string | null
  title: string
  author: string
  year: string | null
  license: string
  licenseUrl: string | null
  sourceUrl: string
}

export const COMMONS_PHOTOS = records as CommonsPhoto[]

export const WIKIMEDIA_PREFIX = "https://upload.wikimedia.org/"

/**
 * 시드를 다시 돌려도 옮긴 사진이 위키미디어 주소로 되돌아가지 않게 한다.
 * 시드는 장소를 통째로 다시 만들기 때문에 seed-data의 주소가 그대로 DB에 들어간다.
 */
export function migratedPhotoUrl(url: string, photos: CommonsPhoto[] = COMMONS_PHOTOS): string {
  return photos.find((p) => p.originalUrl === url)?.blobUrl ?? url
}

/** 이미지 주소에서 커먼즈 파일 이름을 꺼낸다. 커먼즈 파일이 아니면 null. */
export function commonsFileName(url: string): string | null {
  if (!url.startsWith(`${WIKIMEDIA_PREFIX}wikipedia/commons/`)) return null
  const parts = new URL(url).pathname.split("/").slice(3)
  // 축소본: thumb/a/ab/이름.jpg/960px-이름.jpg, 원본: a/ab/이름.jpg
  const name = parts[0] === "thumb" ? parts[3] : parts[2]
  if (!name) return null
  try {
    return decodeURIComponent(name).replaceAll("_", " ")
  } catch {
    return null
  }
}

/** 커먼즈 API의 imageinfo.extmetadata 중 쓰는 항목. 값에는 HTML이 섞여 있다. */
export type CommonsMetadata = Partial<
  Record<"Artist" | "LicenseShortName" | "LicenseUrl" | "DateTimeOriginal", { value: string }>
>

/** 저작자나 이용 조건을 알 수 없으면 null. 출처를 표시할 수 없는 사진은 옮기지 않는다. */
export function toCommonsPhoto(
  originalUrl: string,
  fileName: string,
  sourceUrl: string,
  meta: CommonsMetadata,
): CommonsPhoto | null {
  const author = plainText(meta.Artist?.value)
  const license = plainText(meta.LicenseShortName?.value)
  if (!author || !license) return null
  return {
    originalUrl,
    blobUrl: null,
    title: fileName.replace(/\.[^.]+$/, ""),
    author,
    year: photoYear(meta.DateTimeOriginal?.value),
    license,
    licenseUrl: httpsUrl(meta.LicenseUrl?.value),
    sourceUrl,
  }
}

// 카메라 시계가 틀려 미래로 적힌 사진이 있다(방산시장 사진은 2037년).
function photoYear(value?: string): string | null {
  const year = plainText(value).match(/\b(?:18|19|20)\d{2}\b/)?.[0]
  return year && Number(year) <= new Date().getFullYear() ? year : null
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }

function plainText(html = ""): string {
  return html
    // 화면에서 숨겨 둔 기계용 값(날짜의 QuickStatements 등)은 버린다.
    .replace(/<(\w+)[^>]*display:\s*none[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&(\w+);/g, (all, name) => ENTITIES[name] ?? all)
    .replace(/\s+/g, " ")
    .trim()
}

// 외부에서 받은 값을 링크로 쓰므로 http(s)만 통과시킨다.
function httpsUrl(value = ""): string | null {
  if (!/^(https?:)?\/\//.test(value)) return null
  return value.replace(/^(http:)?\/\//, "https://")
}
