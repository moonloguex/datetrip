"use client"

// 코스 하나를 자세히 그리는 컴포넌트 (상세, 편집, 지도에서 선택한 코스).
// 장소마다 "번호 + 이름" 표시를, 구간마다 다른 색 선을 그린다.
// 여러 코스를 한꺼번에 보여줄 때는 이름표가 서로 가리므로 CoursePolyline을 쓴다.
//
// 선 모양: 실선은 실제 도보 길, 점선은 순서만 잇는 직선.
// 직선을 실선으로 그리면 실제 길로 오해할 수 있어 구분한다.

import { useEffect, useRef, useState } from "react"
import { useKakaoMap } from "@/components/map/KakaoMap"
import { getSegmentColor } from "@/lib/courseColors"

type RoutePoint = {
  latitude: number
  longitude: number
  name: string
}

type Props = Readonly<{
  /** 방문 순서대로 정렬된 장소 */
  points: RoutePoint[]
  /** 구간별 실제 길 [위도, 경도]. null이거나 없는 구간은 직선 점선 */
  paths?: ([number, number][] | null)[]
  /** 생략하면 누른 장소를 스스로 강조한다 (모바일에서는 눌러야 이름이 보이므로 필요) */
  activeIndex?: number
  onPlaceSelect?: (idx: number) => void
}>

export function CourseRoute({ points, paths, activeIndex, onPlaceSelect }: Props) {
  const map = useKakaoMap()
  const [tappedIndex, setTappedIndex] = useState<number | null>(null)
  const currentIndex = activeIndex ?? tappedIndex
  const stopsRef = useRef<{ overlay: kakao.maps.CustomOverlay; el: HTMLElement }[]>([])

  // 부모가 매 렌더마다 새 함수를 넘겨도 지도 요소를 다시 만들지 않도록 ref로 읽는다
  const onPlaceSelectRef = useRef(onPlaceSelect)
  useEffect(() => {
    onPlaceSelectRef.current = onPlaceSelect
  }, [onPlaceSelect])

  useEffect(() => {
    if (!map) return
    const { LatLng, Polyline } = window.kakao.maps

    const lines = points.slice(0, -1).map((from, i) => {
      const to = points[i + 1]
      const road = paths?.[i]
      return new Polyline({
        map,
        path: (road ?? [[from.latitude, from.longitude], [to.latitude, to.longitude]]).map(
          ([lat, lng]) => new LatLng(lat, lng),
        ),
        strokeWeight: 5,
        strokeColor: getSegmentColor(i),
        strokeOpacity: 0.9,
        strokeStyle: road ? "solid" : "shortdash",
      })
    })
    return () => lines.forEach((line) => line.setMap(null))
  }, [map, points, paths])

  useEffect(() => {
    if (!map) return

    const stops = points.map((point, i) => {
      // 장소 이름은 사용자가 입력한 값일 수 있어 HTML 문자열 대신 textContent로 넣는다 (XSS 방지)
      const el = document.createElement("button")
      el.type = "button"
      el.className = "map-stop"
      el.setAttribute("aria-label", `${i + 1}번째 장소 ${point.name}`)
      const number = document.createElement("b")
      number.textContent = String(i + 1)
      const name = document.createElement("span")
      name.textContent = point.name
      el.append(number, name)
      el.addEventListener("click", () => {
        setTappedIndex(i)
        onPlaceSelectRef.current?.(i)
      })

      const overlay = new window.kakao.maps.CustomOverlay({
        map,
        position: new window.kakao.maps.LatLng(point.latitude, point.longitude),
        content: el,
        xAnchor: 0.5,
        yAnchor: 1,
        zIndex: 3,
      })
      return { overlay, el }
    })
    stopsRef.current = stops

    return () => {
      stops.forEach(({ overlay }) => overlay.setMap(null))
      stopsRef.current = []
    }
  }, [map, points])

  // 활성 장소만 바뀔 때는 다시 만들지 않고 모양과 쌓임 순서만 바꾼다
  useEffect(() => {
    stopsRef.current.forEach(({ overlay, el }, i) => {
      const isActive = i === currentIndex
      el.classList.toggle("is-active", isActive)
      overlay.setZIndex(isActive ? 5 : 3)
    })
  }, [map, points, currentIndex])

  return null
}
