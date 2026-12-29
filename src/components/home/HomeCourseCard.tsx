"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Heart, Lock, MapPin } from "lucide-react"
import { toast } from "sonner"
import { toggleLike } from "@/app/actions/likes"
import type { HomeTrip } from "@/components/home/HomeExplore"

type Props = {
  trip: HomeTrip
  isRecommended: boolean
  isLiked: boolean
  isAuthenticated: boolean
  priority: boolean
}

const VISIBLE_STOPS = 3

export function HomeCourseCard({ trip, isRecommended, isLiked, isAuthenticated, priority }: Readonly<Props>) {
  const href = `/trips/${trip.slug ?? trip.id}`
  const hiddenStops = trip.placeNames.length - VISIBLE_STOPS

  return (
    <article className="group relative min-w-0">
      <div className="relative aspect-[1.7] overflow-hidden rounded-xl bg-secondary">
        {/* 제목 링크와 목적지가 같아 키보드와 스크린리더에서는 한 번만 읽히게 한다 */}
        <Link href={href} tabIndex={-1} aria-hidden className="block h-full">
          <CoverPhoto photos={trip.photos} priority={priority} />
        </Link>
        {trip.region && (
          <span className="pointer-events-none absolute bottom-3 left-3 flex max-w-[80%] items-center gap-1 rounded-md bg-[#162c21cc] px-2.5 py-1 text-sm font-semibold text-white">
            <MapPin className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate">{trip.region}</span>
          </span>
        )}
        <LikeButton trip={trip} isLiked={isLiked} isAuthenticated={isAuthenticated} />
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
      <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm text-muted-foreground">
        {trip.placeNames.slice(0, VISIBLE_STOPS).map((name, i) => (
          <span key={i} className="inline-flex items-center gap-1.5">
            {i > 0 && <ArrowRight className="size-3.5 shrink-0 opacity-60" aria-hidden />}
            {name}
          </span>
        ))}
        {hiddenStops > 0 && <span>외 {hiddenStops}곳</span>}
      </p>
    </article>
  )
}

// 외부 사진은 원본이 사라질 수 있다. 실패하면 같은 코스의 다음 장소 사진을 시도하고,
// 모두 실패하면 깨진 이미지 대신 단색 면을 보여준다.
function CoverPhoto({ photos, priority }: Readonly<{ photos: string[]; priority: boolean }>) {
  const [failed, setFailed] = useState<string[]>([])
  const src = photos.find((p) => !failed.includes(p))

  if (!src) {
    return (
      <span className="flex h-full items-center justify-center text-primary/25">
        <MapPin className="size-12" strokeWidth={1.25} />
      </span>
    )
  }
  return (
    <Image
      key={src}
      src={src}
      alt=""
      fill
      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
      priority={priority}
      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      onError={() => setFailed((prev) => [...prev, src])}
    />
  )
}

function LikeButton({
  trip,
  isLiked,
  isAuthenticated,
}: Readonly<Pick<Props, "trip" | "isLiked" | "isAuthenticated">>) {
  const router = useRouter()
  const [liked, setLiked] = useState(isLiked)
  const [isPending, setIsPending] = useState(false)

  // 다른 화면에서 저장을 바꾸고 돌아오면 서버 값이 바뀌어 있으므로 맞춘다.
  const [syncedLiked, setSyncedLiked] = useState(isLiked)
  if (syncedLiked !== isLiked) {
    setSyncedLiked(isLiked)
    setLiked(isLiked)
  }

  async function handleClick() {
    if (!isAuthenticated) {
      toast("로그인하고 마음에 든 코스를 저장하세요", {
        action: { label: "로그인하기", onClick: () => router.push("/login") },
      })
      return
    }
    if (isPending) return

    const next = !liked
    setLiked(next)
    setIsPending(true)
    try {
      const result = await toggleLike(trip.id)
      if (result.ok) {
        setLiked(result.liked)
      } else {
        setLiked(!next)
        toast.error(result.error)
      }
    } catch {
      // 네트워크가 끊기면 서버 액션 호출 자체가 예외를 던진다.
      setLiked(!next)
      toast.error("좋아요 처리에 실패했어요")
    } finally {
      setIsPending(false)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={liked}
      aria-label={`${trip.title} 좋아요`}
      className={`absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-card shadow-sm focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring ${
        liked ? "text-dusk-rose" : "text-primary"
      }`}
    >
      <Heart className="size-5" fill={liked ? "currentColor" : "none"} aria-hidden />
    </button>
  )
}
