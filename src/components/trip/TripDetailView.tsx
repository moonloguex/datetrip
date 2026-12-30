"use client"

// 코스 상세 페이지의 메인 뷰.
// 레이아웃(모바일 우선 수직 스택):
//   지도 (h-[50vh]) → 이미지 캐러셀 → 정보 패널 (스크롤)
//
// 활성 장소(activeIndex)는 캐러셀과 지도가 공유.
// 캐러셀 스와이프 → 지도 pan + 마커 강조
// 마커 클릭 → 캐러셀 스크롤 (양방향 동기화)

import { Fragment, useState, useEffect, useMemo } from "react"
import { PhotoFallback, PlaceImage } from "@/components/common/PlaceImage"
import Link from "next/link"
import {
  haversineKm,
  travelMinutes,
  formatDistance,
  type TravelMode,
} from "@/lib/distance"
import { KakaoMap } from "@/components/map/KakaoMap"
import { useKakaoMap } from "@/components/map/KakaoMap"
import { CourseRoute } from "@/components/map/CourseRoute"
import { TripActionBar } from "@/components/trip/TripActionBar"
import { CourseImageCarousel } from "@/components/CourseImageCarousel"
import { getSegmentColor } from "@/lib/courseColors"
import type { WalkLeg } from "@/lib/kakaoRoute"
import type { TripDetail } from "@/lib/trips"

type Props = {
  trip: TripDetail
  isOwner: boolean
  isLiked: boolean
  isAuthenticated: boolean
  similarSection?: React.ReactNode
}

function TravelModeToggle({
  mode,
  onChange,
}: {
  mode: TravelMode
  onChange: (m: TravelMode) => void
}) {
  return (
    <div className="inline-flex rounded-full bg-muted p-0.5 text-xs">
      {(["walk", "drive"] as const).map((m) => (
        <button
          key={m}
          type="button"
          aria-pressed={mode === m}
          onClick={() => onChange(m)}
          className={`rounded-full px-3 py-1 transition-colors ${
            mode === m
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {m === "walk" ? "도보" : "차량"}
        </button>
      ))}
    </div>
  )
}

type Leg = { km: number; minutes: number }

function TravelChip({ leg, mode, color }: { leg: Leg; mode: TravelMode; color: string }) {
  return (
    <li className="ml-7 border-l-4 py-1 pl-3 text-xs text-muted-foreground" style={{ borderColor: color }}>
      {mode === "walk" ? "도보" : "차량"} 약 {leg.minutes}분 · {formatDistance(leg.km)}
    </li>
  )
}

// 실제 도보 길. 받기 전이거나 실패하면 null이고, 화면은 직선 기준으로 그린다.
// 응답은 이 화면이 떠 있는 동안만 메모리에 둔다 (카카오 정책상 저장 불가).
function useWalkLegs(tripId: string, enabled: boolean) {
  const [legs, setLegs] = useState<(WalkLeg | null)[] | null>(null)

  useEffect(() => {
    if (!enabled) return
    const controller = new AbortController()
    fetch(`/api/trips/${tripId}/walk`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setLegs(data?.legs ?? null))
      .catch(() => {})
    return () => controller.abort()
  }, [tripId, enabled])

  return legs
}

// KakaoMap children 안에서 map 인스턴스에 접근해 특정 장소로 이동
function MapPanController({
  activePlace,
}: {
  activePlace: { latitude: number; longitude: number } | undefined
}) {
  const map = useKakaoMap()

  useEffect(() => {
    if (!map || !activePlace) return
    const position = new window.kakao.maps.LatLng(activePlace.latitude, activePlace.longitude)
    // 이미 보이는 장소면 움직이지 않아 코스 전체가 계속 한눈에 보인다
    if (!map.getBounds().contain(position)) map.panTo(position)
  }, [map, activePlace])

  return null
}

export function TripDetailView({ trip, isOwner, isLiked, isAuthenticated, similarSection }: Readonly<Props>) {
  const [activeIndex, setActiveIndex] = useState(0)

  // 렌더마다 새 배열이면 장소를 고를 때마다 지도가 처음 위치로 돌아간다
  const fitBoundsPoints = useMemo(
    () => trip.places.map((p) => ({ lat: p.latitude, lng: p.longitude })),
    [trip.places],
  )

  const activePlace = trip.places[activeIndex]
  const hasAnyImage = trip.places.some((p) => p.imageUrl)
  const [travelMode, setTravelMode] = useState<TravelMode>("walk")
  const showTravel = trip.places.length >= 2
  const walkLegs = useWalkLegs(trip.id, showTravel)

  const legs: Leg[] = trip.places.slice(0, -1).map((from, i) => {
    const walk = travelMode === "walk" ? walkLegs?.[i] : null
    if (walk) return { km: walk.meters / 1000, minutes: Math.max(1, Math.ceil(walk.seconds / 60)) }
    const to = trip.places[i + 1]
    const km = haversineKm(from.latitude, from.longitude, to.latitude, to.longitude)
    return { km, minutes: travelMinutes(km, travelMode) }
  })
  const totalKm = legs.reduce((sum, leg) => sum + leg.km, 0)
  const totalMinutes = legs.reduce((sum, leg) => sum + leg.minutes, 0)

  const paths = useMemo(
    () => (travelMode === "walk" ? walkLegs?.map((leg) => leg?.path ?? null) : undefined),
    [travelMode, walkLegs],
  )
  const hasStraightLine = legs.some((_, i) => !paths?.[i])

  return (
    <div className="flex flex-col min-h-[calc(100vh-4rem)]">
      {/* 지도 */}
      <div className="relative h-[50vh] shrink-0">
        <KakaoMap className="h-full w-full" fitBoundsPoints={fitBoundsPoints}>
          <CourseRoute
            points={trip.places}
            paths={paths}
            activeIndex={activeIndex}
            onPlaceSelect={setActiveIndex}
          />
          <MapPanController activePlace={activePlace} />
        </KakaoMap>
      </div>

      {/* 캐러셀 — 이미지가 1개 이상인 코스에만 표시 */}
      {hasAnyImage && (
        <div className="py-4 border-b bg-background shrink-0">
          <CourseImageCarousel
            places={trip.places.map((p) => ({
              id: p.id,
              name: p.name,
              imageUrl: p.imageUrl ?? null,
              order: p.order,
              memo: p.memo ?? null,
            }))}
            activeIndex={activeIndex}
            onActiveChange={setActiveIndex}
          />
        </div>
      )}

      {/* 정보 패널 */}
      <div className="flex flex-col flex-1 overflow-y-auto">
        {/* 헤더 */}
        <div className="space-y-4 border-b p-6">
          <Link
            href="/"
            className="inline-block text-sm text-muted-foreground hover:text-foreground"
          >
            ← 돌아가기
          </Link>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold tracking-tight">{trip.title}</h1>

            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
              <span>by {trip.author.nickname ?? "익명"}</span>
              <span>·</span>
              <span>{formatRelativeDate(trip.createdAt)}</span>
              {!trip.isPublic && (
                <>
                  <span>·</span>
                  <span className="text-amber-600">비공개</span>
                </>
              )}
            </div>

            {(trip.region || trip.tags.length > 0) && (
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {trip.region && (
                  <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs">
                    {trip.region}
                  </span>
                )}
                {trip.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-accent px-2.5 py-0.5 text-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {trip.description && (
            <p className="text-sm leading-relaxed text-muted-foreground">
              {trip.description}
            </p>
          )}

          <TripActionBar
            tripId={trip.id}
            tripSlug={trip.slug}
            tripTitle={trip.title}
            initialLikeCount={trip.likeCount}
            initialLiked={isLiked}
            isOwner={isOwner}
            isAuthenticated={isAuthenticated}
          />
        </div>

        {/* 장소 리스트 */}
        <div className="space-y-3 p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-muted-foreground">
              코스 ({trip.places.length}개 장소)
            </h2>
            {showTravel && (
              <TravelModeToggle mode={travelMode} onChange={setTravelMode} />
            )}
          </div>
          {showTravel && (
            <p className="text-xs text-muted-foreground">
              총 이동 약 {totalMinutes}분 · {formatDistance(totalKm)}
              {hasStraightLine && " · 지도의 점선은 직선으로 이은 구간이에요"}
            </p>
          )}
          <ol className="space-y-3">
            {trip.places.map((place, idx) => (
              <Fragment key={place.id}>
              <li
                className={`rounded-lg border p-4 cursor-pointer transition-colors ${
                  activeIndex === idx
                    ? "border-primary bg-secondary/60"
                    : "hover:bg-accent/50"
                }`}
                onClick={() => setActiveIndex(idx)}
              >
                <div className="flex items-start gap-3">
                  {hasAnyImage ? (
                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg">
                      {place.imageUrl ? (
                        <>
                          <PlaceImage
                            src={place.imageUrl}
                            alt={place.name}
                            className="object-cover"
                            sizes="64px"
                            fallback={<PhotoFallback />}
                          />
                          <span
                            className="absolute left-1 top-1 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground"
                          >
                            {idx + 1}
                          </span>
                        </>
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-secondary">
                          <span className="text-xs font-bold text-primary">
                            {idx + 1}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground"
                    >
                      {idx + 1}
                    </span>
                  )}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-baseline gap-2">
                      <p className="truncate font-medium">{place.name}</p>
                      {place.category && (
                        <span className="text-xs text-muted-foreground">
                          {place.category}
                        </span>
                      )}
                    </div>
                    <p className="truncate text-xs text-muted-foreground">
                      {place.roadAddress || place.address}
                    </p>
                    {place.memo && (
                      <p className="border-l-2 pl-2 text-sm leading-relaxed text-muted-foreground">
                        {place.memo}
                      </p>
                    )}
                  </div>
                </div>
              </li>
              {showTravel && idx < trip.places.length - 1 && (
                <TravelChip leg={legs[idx]} mode={travelMode} color={getSegmentColor(idx)} />
              )}
              </Fragment>
            ))}
          </ol>
        </div>

        {/* 비슷한 코스 */}
        {similarSection}
      </div>
    </div>
  )
}

function formatRelativeDate(date: Date): string {
  const now = Date.now()
  const target = new Date(date).getTime()
  const diffSec = Math.floor((now - target) / 1000)

  if (diffSec < 60) return "방금 전"
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}분 전`
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}시간 전`
  if (diffSec < 86400 * 7) return `${Math.floor(diffSec / 86400)}일 전`
  if (diffSec < 86400 * 30) return `${Math.floor(diffSec / 86400 / 7)}주 전`
  if (diffSec < 86400 * 365) return `${Math.floor(diffSec / 86400 / 30)}달 전`
  return `${Math.floor(diffSec / 86400 / 365)}년 전`
}
