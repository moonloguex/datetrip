"use client"

import { useMemo } from "react"
import Script from "next/script"
import { CourseRoute } from "@/components/CourseRoute"
import { KakaoMap } from "@/components/KakaoMap"

type Stop = { name: string; latitude: number; longitude: number }

type Props = Readonly<{
  stops: Stop[]
  className?: string
}>

// 브라우저에 노출되는 키지만 카카오 콘솔에 등록한 도메인에서만 동작한다
const KAKAO_JS_KEY = process.env.NEXT_PUBLIC_KAKAO_JS_KEY

export function CourseMap({ stops, className }: Props) {
  // 등록 화면에서 메모를 한 글자 칠 때마다 stops 배열이 새로 만들어진다. 그대로 쓰면 지도가 매번
  // 다시 맞춰져 사용자가 옮긴 위치를 잃으므로, 지도에 필요한 값이 실제로 바뀔 때만 갱신한다
  const key = JSON.stringify(stops.map(({ name, latitude, longitude }) => ({ name, latitude, longitude })))
  const points = useMemo<Stop[]>(() => JSON.parse(key), [key])
  const bounds = useMemo(() => points.map((s) => ({ lat: s.latitude, lng: s.longitude })), [points])

  // 지도는 보조 정보다. 키가 없어도 장소 목록과 카카오맵 링크만으로 코스를 볼 수 있다
  if (!KAKAO_JS_KEY) return null

  return (
    <>
      {/* autoload=false: SDK 초기화를 KakaoMap이 준비된 시점으로 미룬다. 같은 src는 한 번만 로드된다 */}
      <Script src={`https://dapi.kakao.com/v2/maps/sdk.js?appkey=${KAKAO_JS_KEY}&autoload=false`} />
      <KakaoMap className={`overflow-hidden rounded-xl border ${className ?? ""}`} fitBoundsPoints={bounds}>
        <CourseRoute points={points} />
      </KakaoMap>
    </>
  )
}
