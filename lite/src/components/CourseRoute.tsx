"use client"

// 장소마다 "번호 + 이름" 표시를, 구간마다 다른 색 선을 그린다.
// 순서만 잇는 직선이라 실제 길로 오해하지 않도록 점선으로 그린다.

import { useEffect, useRef, useState } from "react"
import { useKakaoMap } from "@/components/KakaoMap"
import { getSegmentColor } from "@/lib/segmentColor"

type RoutePoint = {
  latitude: number
  longitude: number
  name: string
}

type Props = Readonly<{
  /** 방문 순서대로 정렬된 장소 */
  points: RoutePoint[]
}>

export function CourseRoute({ points }: Props) {
  const map = useKakaoMap()
  // 모바일에서는 번호만 보이므로, 누른 장소를 강조해 이름을 보여준다
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const stopsRef = useRef<{ overlay: kakao.maps.CustomOverlay; el: HTMLElement }[]>([])

  useEffect(() => {
    if (!map) return
    const { LatLng, Polyline } = window.kakao.maps

    const lines = points.slice(0, -1).map((from, i) => {
      const to = points[i + 1]
      return new Polyline({
        map,
        path: [new LatLng(from.latitude, from.longitude), new LatLng(to.latitude, to.longitude)],
        strokeWeight: 5,
        strokeColor: getSegmentColor(i),
        strokeOpacity: 0.9,
        strokeStyle: "shortdash",
      })
    })
    return () => lines.forEach((line) => line.setMap(null))
  }, [map, points])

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
      el.addEventListener("click", () => setActiveIndex(i))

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
      const isActive = i === activeIndex
      el.classList.toggle("is-active", isActive)
      overlay.setZIndex(isActive ? 5 : 3)
    })
  }, [map, points, activeIndex])

  return null
}
