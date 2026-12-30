// 목록 지도에서 보던 위치와 선택한 코스. 상세 화면에 다녀와도 보던 자리로 돌아오게 한다.
// sessionStorage를 쓰는 이유: 같은 탭의 앞뒤 이동에서는 유지되고, 새 탭에는 영향을 주지 않는다.

const KEY = "datetrip-lite:map-view"

type MapView = {
  /** 검색어와 지역. 조건이 바뀌면 이전 위치 대신 새 결과에 맞춘다 */
  filterKey: string
  /** 없으면 selectedId의 코스에 맞춘다 */
  position?: { lat: number; lng: number; level: number }
  selectedId: string | null
}

export function readMapView(): MapView | null {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "null")
  } catch {
    return null
  }
}

export function saveMapView(view: MapView) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(view))
  } catch {
    // 저장이 막힌 브라우저에서는 매번 전체 코스에 맞춰 시작한다
  }
}
