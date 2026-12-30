"use client"

import { useMemo } from "react"
import { CourseRoute } from "@/components/map/CourseRoute"
import { KakaoMap } from "@/components/map/KakaoMap"

type Props = Readonly<{ places: { name: string; latitude: number; longitude: number }[] }>

export function CourseMap({ places }: Props) {
  // KakaoMap은 이 배열이 바뀔 때마다 화면을 다시 맞추므로 렌더마다 새로 만들지 않는다
  const points = useMemo(() => places.map((p) => ({ lat: p.latitude, lng: p.longitude })), [places])
  return (
    <KakaoMap fitBoundsPoints={points} className="mt-6 h-80 overflow-hidden rounded-xl border sm:h-96">
      <CourseRoute points={places} />
    </KakaoMap>
  )
}
