"use client"

import { useMemo } from "react"
import { KakaoMap } from "@/components/map/KakaoMap"
import { CourseRoute } from "@/components/map/CourseRoute"
import type { DraftPlace } from "@/types/place"

type Props = Readonly<{
  places: DraftPlace[]
}>

const SEOUL_CENTER = { lat: 37.5665, lng: 126.978 }

export function DraftCourseMap({ places }: Props) {
  const fitBoundsPoints = useMemo(
    () => places.map((p) => ({ lat: p.latitude, lng: p.longitude })),
    [places],
  )

  const coursePoints = useMemo(
    () =>
      places.map((p) => ({
        latitude: p.latitude,
        longitude: p.longitude,
        name: p.name,
      })),
    [places],
  )

  return (
    <KakaoMap
      className="h-full w-full"
      initialCenter={SEOUL_CENTER}
      initialLevel={8}
      fitBoundsPoints={fitBoundsPoints.length > 0 ? fitBoundsPoints : undefined}
    >
      <CourseRoute points={coursePoints} />
    </KakaoMap>
  )
}
