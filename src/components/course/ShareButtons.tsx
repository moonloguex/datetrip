"use client"

import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { kakaoMapUrl } from "@/lib/kakaoLink"
import type { CourseDetail } from "@/lib/courses"

type Props = Readonly<{ course: Pick<CourseDetail, "id" | "title" | "places"> }>

async function copy(text: string, message: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast.success(message)
  } catch {
    toast.error("복사하지 못했어요. 주소창의 링크를 직접 복사해 주세요")
  }
}

export function ShareButtons({ course }: Props) {
  const getUrl = () => `${window.location.origin}/c/${course.id}`

  async function shareLink() {
    const url = getUrl()
    // 휴대폰에서는 카카오톡 등이 뜨는 공유 창을 연다. 데스크톱 공유 창은 불편해서 복사로 대신한다
    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ title: course.title, url })
        return
      } catch (error) {
        // 사용자가 공유 창을 닫은 것은 오류가 아니다
        if (error instanceof DOMException && error.name === "AbortError") return
      }
    }
    await copy(url, "링크를 복사했어요")
  }

  function copyContent() {
    const lines = course.places.map((p, i) =>
      [`${i + 1}. ${p.name}`, p.memo && `   ${p.memo.replaceAll("\n", " ")}`, `   ${kakaoMapUrl(p)}`]
        .filter(Boolean)
        .join("\n"),
    )
    return copy([course.title, ...lines, getUrl()].join("\n"), "코스 내용을 복사했어요")
  }

  return (
    <div className="mt-6 grid gap-2 sm:grid-cols-2">
      <Button onClick={shareLink} className="h-12 font-semibold">링크 공유</Button>
      <Button onClick={copyContent} variant="outline" className="h-12">코스 내용 복사</Button>
    </div>
  )
}
