"use client"

import { useEffect, useRef } from "react"
import { useKakaoMap } from "@/components/KakaoMap"

export type Point = { latitude: number; longitude: number }

type Props = Readonly<{
  pin: Point | null
  /** 값이 바뀌면 지도를 이 위치로 옮긴다. 화면 이동에만 쓰고 핀은 찍지 않는다 */
  focus: Point | null
  onPick: (point: Point) => void
}>

// 저장할 좌표는 작성자가 누른 위치뿐이다.
// 검색한 장소에 핀을 자동으로 찍으면 카카오가 준 좌표를 저장하게 되므로, 지도만 근처로 옮겨 준다.
export function PinPicker({ pin, focus, onPick }: Props) {
  const map = useKakaoMap()
  const onPickRef = useRef(onPick)
  useEffect(() => {
    onPickRef.current = onPick
  }, [onPick])

  useEffect(() => {
    if (!map) return
    const handleClick = (event: unknown) => {
      const { latLng } = event as { latLng: kakao.maps.LatLng }
      onPickRef.current({ latitude: latLng.getLat(), longitude: latLng.getLng() })
    }
    window.kakao.maps.event.addListener(map, "click", handleClick)
    return () => window.kakao.maps.event.removeListener(map, "click", handleClick)
  }, [map])

  useEffect(() => {
    if (!map || !focus) return
    map.setLevel(2)
    map.setCenter(new window.kakao.maps.LatLng(focus.latitude, focus.longitude))
  }, [map, focus])

  useEffect(() => {
    if (!map || !pin) return
    const el = document.createElement("div")
    el.className = "map-pin"
    el.textContent = "여기"
    const overlay = new window.kakao.maps.CustomOverlay({
      map,
      position: new window.kakao.maps.LatLng(pin.latitude, pin.longitude),
      content: el,
      xAnchor: 0.5,
      yAnchor: 1,
      zIndex: 6,
    })
    return () => overlay.setMap(null)
  }, [map, pin])

  return null
}
