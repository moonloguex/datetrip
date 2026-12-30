"use client"

import Link from "next/link"
import { Lock } from "lucide-react"
import { CoverPhoto, LikeButton, RegionLabel, StopList } from "@/components/common/CourseCardParts"
import type { HomeTrip } from "@/components/home/HomeExplore"

type Props = {
  trip: HomeTrip
  isRecommended: boolean
  isLiked: boolean
  isAuthenticated: boolean
  priority: boolean
}

export function HomeCourseCard({ trip, isRecommended, isLiked, isAuthenticated, priority }: Readonly<Props>) {
  const href = `/trips/${trip.slug ?? trip.id}`

  return (
    <article className="group relative min-w-0">
      <div className="relative aspect-[1.7] overflow-hidden rounded-xl bg-secondary">
        {/* 제목 링크와 목적지가 같아 키보드와 스크린리더에서는 한 번만 읽히게 한다 */}
        <Link href={href} tabIndex={-1} aria-hidden className="block h-full">
          <CoverPhoto photos={trip.photos} label={trip.placeNames[0]} priority={priority} />
        </Link>
        <RegionLabel region={trip.region} />
        <LikeButton tripId={trip.id} title={trip.title} isLiked={isLiked} isAuthenticated={isAuthenticated} />
      </div>

      <p className="mt-3.5 flex items-center gap-1.5 text-sm text-muted-foreground">
        {isRecommended && <span className="font-semibold text-primary">추천</span>}
        {isRecommended && trip.tags.length > 0 && <span aria-hidden>·</span>}
        <span className="truncate">{trip.tags.slice(0, 3).join(" · ")}</span>
        {!trip.isPublic && (
          <span className="ml-auto inline-flex shrink-0 items-center gap-1 text-xs">
            <Lock className="size-3" aria-hidden />
            나만 보기
          </span>
        )}
      </p>
      <h3 className="mt-1 text-lg font-bold leading-snug tracking-tight sm:text-xl">
        <Link href={href} className="underline-offset-4 hover:underline">
          {trip.title}
        </Link>
      </h3>
      <StopList names={trip.placeNames} />
    </article>
  )
}
