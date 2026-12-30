type Point = { latitude: number; longitude: number }

// 하버사인 공식: 위도·경도 두 점 사이의 지표면 직선거리(km).
// 길찾기 API 없이도 "걸어서 갈 만한지"를 판단할 근거를 주기 위해 쓴다.
export function distanceKm(a: Point, b: Point): number {
  const rad = (deg: number) => (deg * Math.PI) / 180
  const h =
    Math.sin(rad(b.latitude - a.latitude) / 2) ** 2 +
    Math.cos(rad(a.latitude)) * Math.cos(rad(b.latitude)) * Math.sin(rad(b.longitude - a.longitude) / 2) ** 2
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)))
}

export function totalKm(points: Point[]): number {
  return points.slice(1).reduce((sum, p, i) => sum + distanceKm(points[i], p), 0)
}

export function formatKm(km: number): string {
  return km < 1 ? `${Math.round(km * 100) * 10}m` : `${km.toFixed(1)}km`
}
