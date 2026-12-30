"use client"

import { useState, type ReactNode } from "react"
import Image from "next/image"
import { ImageOff } from "lucide-react"

/** 사진이 없거나 불러오지 못했을 때의 자리. 색은 surface 계열로만 써서 실제 사진보다 튀지 않게 한다. */
export function PhotoFallback({ label }: Readonly<{ label?: string }>) {
  return (
    <span className="flex h-full w-full items-center justify-center bg-linear-to-br from-secondary via-[#d9e0cb] to-[#c3cfb8] px-4 text-center">
      {label ? (
        <span className="line-clamp-2 text-base font-semibold leading-snug text-primary">{label}</span>
      ) : (
        <ImageOff className="size-4 text-primary/60" aria-hidden />
      )}
    </span>
  )
}

type PlaceImageProps = {
  src: string
  alt: string
  className?: string
  sizes: string
  priority?: boolean
  fallback: ReactNode
}

/** 부모를 채우는 사진. 불러오지 못하면 fallback으로 바꾼다. */
export function PlaceImage({ src, alt, className, sizes, priority, fallback }: Readonly<PlaceImageProps>) {
  // 실패 여부가 아니라 실패한 주소를 기억해, src가 바뀌면 새 사진을 다시 시도한다.
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  if (failedSrc === src) return <>{fallback}</>
  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      sizes={sizes}
      priority={priority}
      onError={() => setFailedSrc(src)}
    />
  )
}
