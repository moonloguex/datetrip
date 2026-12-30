"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { CourseRoute } from "@/components/CourseRoute"
import { fitMapToPoints, useKakaoMap } from "@/components/KakaoMap"
import { clusterCourses } from "@/lib/cluster"
import type { CourseSummary } from "@/lib/courses"
import { readMapView, saveMapView } from "@/lib/mapView"
import { getCourseColor } from "@/lib/segmentColor"

type Props = Readonly<{
  courses: CourseSummary[]
  filterKey: string
  selected: CourseSummary | null
  highlightedId: string | null
  /** 숫자가 바뀌면 모든 코스가 보이게 다시 맞춘다 */
  resetCount: number
  onSelect: (id: string | null) => void
  onVisibleChange: (ids: Set<string>) => void
}>

// 아래쪽에 뜨는 요약 카드가 경로를 가리지 않도록 비워 두는 높이(px)
const PREVIEW_HEIGHT = 210

const toPoints = (courses: CourseSummary[]) =>
  courses.flatMap((c) => c.stops.map((s) => ({ lat: s.latitude, lng: s.longitude })))

export function CoursesLayer({ courses, filterKey, selected, highlightedId, resetCount, onSelect, onVisibleChange }: Props) {
  const map = useKakaoMap()
  const [level, setLevel] = useState<number | null>(null)
  const labelsRef = useRef(new Map<string, HTMLElement>())
  const selectedId = selected?.id ?? null

  // 처음 열 때와 검색 조건이 바뀔 때의 위치
  useEffect(() => {
    if (!map) return
    const saved = readMapView()
    const view = saved?.filterKey === filterKey ? saved : null
    const target = courses.find((c) => c.id === view?.selectedId)
    if (view?.position) {
      map.setLevel(view.position.level)
      map.setCenter(new window.kakao.maps.LatLng(view.position.lat, view.position.lng))
    } else if (target) {
      fitMapToPoints(map, toPoints([target]), PREVIEW_HEIGHT)
    } else {
      fitMapToPoints(map, toPoints(courses))
    }
    onSelect(target?.id ?? null)
  }, [map, courses, filterKey, onSelect])

  useEffect(() => {
    if (map && resetCount > 0) fitMapToPoints(map, toPoints(courses))
  }, [map, courses, resetCount])

  // idle은 이동이나 확대가 끝났을 때 한 번만 온다. 움직이는 내내 목록을 다시 그리지 않아도 된다
  useEffect(() => {
    if (!map) return
    const update = () => {
      const bounds = map.getBounds()
      const isInside = (s: CourseSummary["stops"][number]) =>
        bounds.contain(new window.kakao.maps.LatLng(s.latitude, s.longitude))
      onVisibleChange(new Set(courses.filter((c) => c.stops.some(isInside)).map((c) => c.id)))
      setLevel(map.getLevel())
      const center = map.getCenter()
      saveMapView({
        filterKey,
        position: { lat: center.getLat(), lng: center.getLng(), level: map.getLevel() },
        selectedId: readMapView()?.selectedId ?? null,
      })
    }
    update()
    window.kakao.maps.event.addListener(map, "idle", update)
    return () => window.kakao.maps.event.removeListener(map, "idle", update)
  }, [map, courses, filterKey, onVisibleChange])

  const clusters = useMemo(
    // 선택한 코스는 CourseRoute가 자세히 그리므로 묶음에서 뺀다
    () => (level === null ? [] : clusterCourses(courses.filter((c) => c.id !== selectedId), level)),
    [courses, level, selectedId],
  )

  useEffect(() => {
    if (!map) return
    const { CustomOverlay, LatLng, Polyline } = window.kakao.maps
    const labels = labelsRef.current
    const items: { setMap(map: kakao.maps.Map | null): void }[] = []

    for (const { latitude, longitude, courses: members } of clusters) {
      const position = new LatLng(latitude, longitude)
      const el = document.createElement("button")
      el.type = "button"
      if (members.length > 1) {
        el.className = "map-cluster"
        el.textContent = String(members.length)
        el.setAttribute("aria-label", `코스 ${members.length}개, 눌러서 확대`)
        el.addEventListener("click", () => {
          map.setLevel(Math.max(1, map.getLevel() - 2))
          map.setCenter(position)
        })
      } else {
        const [course] = members
        el.className = "map-course"
        el.style.setProperty("--course-color", getCourseColor(course.id))
        // 제목은 사용자가 입력한 값이라 HTML 문자열 대신 textContent로 넣는다 (XSS 방지)
        el.textContent = course.title
        el.addEventListener("click", () => {
          onSelect(course.id)
          fitMapToPoints(map, toPoints([course]), PREVIEW_HEIGHT)
        })
        labels.set(course.id, el)
        // 코스 하나를 볼 때는 다른 코스의 선이 섞이지 않게 숨긴다
        if (!selectedId) {
          items.push(
            new Polyline({
              map,
              path: course.stops.map((s) => new LatLng(s.latitude, s.longitude)),
              strokeWeight: 4,
              strokeColor: getCourseColor(course.id),
              strokeOpacity: 0.8,
              strokeStyle: "shortdash",
            }),
          )
        }
      }
      if (selectedId) el.classList.add("is-dimmed")
      items.push(new CustomOverlay({ map, position, content: el, xAnchor: 0.5, yAnchor: 1, zIndex: 2 }))
    }
    return () => {
      items.forEach((item) => item.setMap(null))
      labels.clear()
    }
  }, [map, clusters, selectedId, onSelect])

  // 목록에서 가리킨 코스를 지도에서 찾을 수 있게 강조한다
  useEffect(() => {
    labelsRef.current.forEach((el, id) => el.classList.toggle("is-active", id === highlightedId))
  }, [clusters, highlightedId])

  return selected && <CourseRoute key={selected.id} points={selected.stops} />
}
