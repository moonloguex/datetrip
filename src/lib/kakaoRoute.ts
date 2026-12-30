// 카카오맵 도보 경로 조회. 서버 전용 (REST API 키 사용).
//
// 문서: https://developers.kakao.com/docs/ko/kakaomap/rest-api
// - 무료 쿼터는 하루 1,000건이고 구간마다 1건을 쓴다. 그래서 상세 화면에서만 호출한다.
// - 응답은 화면 표시에만 쓰고 DB나 캐시에 저장하지 않는다 (카카오 정책상 저장 불가).
// - 실패는 null로 돌려준다. 화면은 직선과 예상 시간으로 대신 그리므로 상세 화면이 깨지지 않는다.

import { haversineKm } from "@/lib/distance"

const WALK_URL = "https://dapi.kakao.com/v2/routing/walk"
const MAX_CONCURRENT = 3
const TIMEOUT_MS = 8000
// 걸어갈 거리가 아닌 구간에 쿼터를 쓰지 않는다
const MAX_WALK_KM = 15

type Point = { latitude: number; longitude: number }

export type WalkLeg = {
  meters: number
  seconds: number
  /** [위도, 경도] 순서. 카카오 응답은 [경도, 위도]라 여기서 뒤집는다 */
  path: [number, number][]
}

export function parseWalkResponse(data: unknown): WalkLeg | null {
  const body = data as {
    status?: string
    route?: {
      properties?: { totalDistance?: number; totalTime?: number }
      legs?: { steps?: { path?: { points?: unknown[] } }[] }[]
    }
  } | null
  if (body?.status !== "OK" || !body.route) return null

  const meters = body.route.properties?.totalDistance
  const seconds = body.route.properties?.totalTime
  const path = (body.route.legs ?? [])
    .flatMap((leg) => leg.steps ?? [])
    .flatMap((step) => step.path?.points ?? [])
    .filter(
      (p): p is [number, number] =>
        Array.isArray(p) && Number.isFinite(p[0]) && Number.isFinite(p[1]),
    )
    .map(([lng, lat]): [number, number] => [lat, lng])

  if (!Number.isFinite(meters) || !Number.isFinite(seconds) || path.length < 2) return null
  return { meters: meters!, seconds: seconds!, path }
}

/** 이웃한 장소 사이의 도보 경로. 결과 길이는 항상 points.length - 1 이고, 조회하지 못한 구간은 null. */
export async function getWalkLegs(points: Point[]): Promise<(WalkLeg | null)[]> {
  const legs: (WalkLeg | null)[] = Array(Math.max(0, points.length - 1)).fill(null)
  const apiKey = process.env.KAKAO_REST_API_KEY
  if (!apiKey) return legs

  const signal = AbortSignal.timeout(TIMEOUT_MS)
  let next = 0
  let stopped = false

  async function worker() {
    while (!stopped && next < legs.length) {
      const i = next++
      const from = points[i]
      const to = points[i + 1]
      const km = haversineKm(from.latitude, from.longitude, to.latitude, to.longitude)
      if (km === 0 || km > MAX_WALK_KM) continue

      const query = new URLSearchParams({
        start_x: String(from.longitude),
        start_y: String(from.latitude),
        end_x: String(to.longitude),
        end_y: String(to.latitude),
        input_coord: "WGS84",
        output_coord: "WGS84",
      })
      try {
        const res = await fetch(`${WALK_URL}?${query}`, {
          headers: { Authorization: `KakaoAK ${apiKey}` },
          signal,
          cache: "no-store",
        })
        if (!res.ok) {
          console.error(`[kakao-route] HTTP ${res.status}`)
          // 권한 없음이나 쿼터 초과는 나머지 구간도 똑같이 실패하므로 더 부르지 않는다
          if ([401, 403, 429].includes(res.status)) stopped = true
          continue
        }
        legs[i] = parseWalkResponse(await res.json())
      } catch (error) {
        console.error("[kakao-route] 조회 실패:", error)
        if (signal.aborted) stopped = true
      }
    }
  }

  await Promise.all(Array.from({ length: MAX_CONCURRENT }, worker))
  return legs
}
