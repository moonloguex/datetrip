"use client"

// 모바일 지도의 하단 목록 카드. 홈 카드와 같은 모양이고, 지도 화면이라 동작만 다르다.
// 사진과 제목: 상세 모달 / "지도에서 보기": 목록을 접고 지도에 경로 표시

import { MapPinned } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CoverPhoto, LikeButton, RegionLabel, StopList } from "@/components/common/CourseCardParts"
import type { ExploreTrip } from "@/components/explore/ExploreLayout"

type Props = {
  trip: ExploreTrip
  isSelected: boolean
  isLiked: boolean
  isAuthenticated: boolean
  onSelect: (id: string) => void
  onDetail: (id: string) => void
}

export function MapCourseCard({
  trip,
  isSelected,
  isLiked,
  isAuthenticated,
  onSelect,
  onDetail,
}: Readonly<Props>) {
  return (
    <article>
      <div
        className={`relative aspect-[1.7] overflow-hidden rounded-xl bg-secondary ${
          isSelected ? "ring-3 ring-primary ring-offset-2 ring-offset-background" : ""
        }`}
      >
        {/* 제목 버튼과 하는 일이 같아 키보드와 스크린리더에서는 한 번만 읽히게 한다 */}
        <button
          type="button"
          tabIndex={-1}
          aria-hidden
          onClick={() => onDetail(trip.id)}
          className="block h-full w-full"
        >
          <CoverPhoto
            photos={trip.places.flatMap((p) => (p.imageUrl ? [p.imageUrl] : []))}
            label={trip.places[0]?.name}
          />
        </button>
        <RegionLabel region={trip.region} />
        <LikeButton
          tripId={trip.id}
          title={trip.title}
          isLiked={isLiked}
          isAuthenticated={isAuthenticated}
        />
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          {trip.tags.length > 0 && (
            <p className="truncate text-sm text-muted-foreground">
              {trip.tags.slice(0, 3).join(" · ")}
            </p>
          )}
          <h3 className="mt-0.5 text-lg font-bold leading-snug tracking-tight">
            <button type="button" onClick={() => onDetail(trip.id)} className="text-left">
              {trip.title}
            </button>
          </h3>
        </div>
        <Button
          type="button"
          variant="outline"
          onClick={() => onSelect(trip.id)}
          className="min-h-11 bg-card px-3 text-primary"
        >
          <MapPinned aria-hidden />
          지도에서 보기
        </Button>
      </div>
      <StopList names={trip.places.map((p) => p.name)} />
    </article>
  )
}
