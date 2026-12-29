"use client"

// 홈 카드와 모바일 지도 목록 카드가 함께 쓰는 조각들.
// 누르면 하는 일은 화면마다 달라(페이지 이동 / 모달) 카드 자체는 나누고, 모양과 좋아요 동작만 공유한다.

import { useState } from "react"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ArrowRight, Heart, MapPin } from "lucide-react"
import { toast } from "sonner"
import { toggleLike } from "@/app/actions/likes"

const VISIBLE_STOPS = 3

export function RegionLabel({ region }: Readonly<{ region: string | null }>) {
  if (!region) return null
  return (
    <span className="pointer-events-none absolute bottom-3 left-3 flex max-w-[80%] items-center gap-1 rounded-md bg-[#162c21cc] px-2.5 py-1 text-sm font-semibold text-white">
      <MapPin className="size-3.5 shrink-0" aria-hidden />
      <span className="truncate">{region}</span>
    </span>
  )
}

export function StopList({ names }: Readonly<{ names: string[] }>) {
  const hiddenStops = names.length - VISIBLE_STOPS
  return (
    <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm text-muted-foreground">
      {names.slice(0, VISIBLE_STOPS).map((name, i) => (
        <span key={i} className="inline-flex items-center gap-1.5">
          {i > 0 && <ArrowRight className="size-3.5 shrink-0 opacity-60" aria-hidden />}
          {name}
        </span>
      ))}
      {hiddenStops > 0 && <span>외 {hiddenStops}곳</span>}
    </p>
  )
}

// 외부 사진은 원본이 사라질 수 있다. 실패하면 같은 코스의 다음 장소 사진을 시도하고,
// 모두 실패하면 깨진 이미지 대신 단색 면을 보여준다.
export function CoverPhoto({ photos, priority = false }: Readonly<{ photos: string[]; priority?: boolean }>) {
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

export function LikeButton({
  tripId,
  title,
  isLiked,
  isAuthenticated,
}: Readonly<{ tripId: string; title: string; isLiked: boolean; isAuthenticated: boolean }>) {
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
      const result = await toggleLike(tripId)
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
      aria-label={`${title} 좋아요`}
      className={`absolute right-3 top-3 grid size-11 place-items-center rounded-full bg-card shadow-sm focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring ${
        liked ? "text-dusk-rose" : "text-primary"
      }`}
    >
      <Heart className="size-5" fill={liked ? "currentColor" : "none"} aria-hidden />
    </button>
  )
}
