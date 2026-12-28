import { del, list } from "@vercel/blob"
import { dangerouslyDeleteBySrcImage } from "@vercel/functions"

// Vercel 문서상 list는 기본 1,000개까지 주지만 del의 1회 상한은 명시돼 있지 않아 작게 나눔.
const BLOB_BATCH_SIZE = 100
// Vercel CDN 퍼지의 1회 태그 상한(REST 기준 16개)에 맞춤.
const PURGE_BATCH_SIZE = 16
const DELETE_TIMEOUT_MS = 10_000

// 업로드와 삭제가 같은 경로 규칙을 쓰도록 한 곳에서 관리.
// 끝의 "/"가 없으면 앞부분이 같은 다른 id의 사진까지 걸릴 수 있으므로 반드시 유지할 것.
export function userPhotoPrefix(userId: string): string {
  return `places/${userId}/`
}

/**
 * 사용자가 업로드한 사진을 모두 지운다. 하나라도 지우지 못하면 throw.
 * 이미 지운 파일을 다시 지워도 에러가 아니므로, 실패하면 그대로 재시도하면 된다.
 *
 * DB의 Place.imageUrl이 아니라 Blob 경로로 찾는 이유:
 *   - 코스를 수정/삭제했거나 저장 전에 이탈하면 DB에는 URL이 없고 파일만 남아 있음
 *   - imageUrl은 클라이언트가 보낸 값이라, 믿고 지우면 남의 사진 URL을 넣어 지우게 할 수 있음
 */
export async function deleteUserPhotos(
  userId: string,
  timeoutMs = DELETE_TIMEOUT_MS,
): Promise<void> {
  // Blob SDK는 장애 시 최대 10번, 간격을 늘려가며 재시도해 몇 분씩 걸릴 수 있음.
  // abort만으로는 재시도 대기 시간이 끊기지 않아 race로 상한을 보장함.
  const controller = new AbortController()
  let timer: NodeJS.Timeout | undefined
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new Error("사진 삭제 시간 초과"))
      controller.abort()
    }, timeoutMs)
  })

  try {
    await Promise.race([deleteAll(userId, controller.signal), timeout])
  } finally {
    clearTimeout(timer)
  }
}

async function deleteAll(userId: string, abortSignal: AbortSignal) {
  let cursor: string | undefined
  do {
    const page = await list({
      prefix: userPhotoPrefix(userId),
      limit: BLOB_BATCH_SIZE,
      cursor,
      abortSignal,
    })
    const urls = page.blobs.map((blob) => blob.url)
    if (urls.length > 0) {
      await del(urls, { abortSignal })
      await purgeOptimizedImages(urls)
    }
    cursor = page.hasMore ? page.cursor : undefined
  } while (cursor)
}

// next/image가 만든 리사이즈본은 원본과 별도로 CDN에 캐시되고(원본의 max-age인 한 달까지),
// 원본을 지워도 사라지지 않아 따로 비워야 함. Vercel 밖에서는 아무 일도 하지 않음.
// 원본은 이미 지워졌고 캐시는 언젠가 만료되므로, 실패해도 탈퇴를 막지 않고 기록만 남김.
async function purgeOptimizedImages(urls: string[]) {
  for (let i = 0; i < urls.length; i += PURGE_BATCH_SIZE) {
    const batch = urls.slice(i, i + PURGE_BATCH_SIZE)
    try {
      await dangerouslyDeleteBySrcImage(batch)
    } catch (error) {
      console.error("[purgeOptimizedImages] error:", batch, error)
    }
  }
}
