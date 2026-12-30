import type { Metadata } from "next"
import { PhotoFallback, PlaceImage } from "@/components/common/PlaceImage"
import { PHOTO_CREDITS } from "@/lib/photoCredits"

export const metadata: Metadata = {
  title: "사진 출처",
  description: "데이트립에서 사용한 사진의 저작자와 이용 조건",
}

export default function PhotoCreditsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight">사진 출처</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        아래 사진은 크기를 줄이거나 압축해 사용했습니다. 동일조건변경허락(SA) 사진은 원본과 같은
        조건으로 제공합니다. 촬영 시점과 현재 모습은 다를 수 있습니다.
      </p>
      <ul className="mt-6 divide-y border-y">
        {PHOTO_CREDITS.map((c) => (
          <li key={c.file} className="flex items-center gap-4 py-4">
            <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-secondary">
              <PlaceImage src={c.file} alt="" sizes="96px" className="object-cover" fallback={<PhotoFallback />} />
            </div>
            <div className="min-w-0 text-sm">
              <p className="break-words font-semibold">{c.subject}</p>
              <p className="text-muted-foreground">
                {[c.author, c.year].filter(Boolean).join(", ")}
              </p>
              <p className="flex gap-3 text-primary">
                <a href={c.sourceUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                  원본
                </a>
                {c.licenseUrl ? (
                  <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline underline-offset-2">
                    {c.license}
                  </a>
                ) : (
                  <span>{c.license}</span>
                )}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-sm text-muted-foreground">
        홈 상단의 산책길 그림은 AI 이미지 생성 도구로 만든 일러스트이며 실제 장소의 사진이 아닙니다.
      </p>
    </main>
  )
}
