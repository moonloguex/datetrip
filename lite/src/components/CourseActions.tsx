"use client"

import Link from "next/link"
import { Copy, Pencil, Share2 } from "lucide-react"
import { toast } from "sonner"
import { toShareText, type ShareableCourse } from "@/lib/course"
import { useEditToken } from "@/lib/myTokens"

type Props = Readonly<{ course: ShareableCourse & { id: string; hasPassword: boolean } }>

async function copy(text: string, message: string) {
  try {
    await navigator.clipboard.writeText(text)
    toast.success(message)
  } catch {
    // https가 아니거나 권한이 막힌 브라우저
    toast.error("복사하지 못했어요. 주소창의 링크를 직접 복사해주세요")
  }
}

export function CourseActions({ course }: Props) {
  const token = useEditToken(course.id)

  const getUrl = () => `${window.location.origin}/c/${course.id}`

  async function shareLink() {
    // 휴대폰에서는 카카오톡 등을 바로 고르는 기본 공유 창을 띄우고, 지원하지 않으면 복사한다
    if (!navigator.share) return copy(getUrl(), "링크를 복사했어요")
    try {
      await navigator.share({ title: course.title, url: getUrl() })
    } catch (error) {
      // 사용자가 공유 창을 닫은 것은 오류가 아니다
      if (!(error instanceof DOMException && error.name === "AbortError")) await copy(getUrl(), "링크를 복사했어요")
    }
  }

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <button type="button" onClick={shareLink} className="btn btn-primary">
        <Share2 className="size-4" aria-hidden /> 링크 공유
      </button>
      <button
        type="button"
        onClick={() => copy(toShareText(course, getUrl()), "코스 내용을 복사했어요")}
        className="btn btn-outline"
      >
        <Copy className="size-4" aria-hidden /> 내용 복사
      </button>
      {/* 비밀번호가 있는 코스는 다른 기기의 작성자도 들어올 수 있도록 모두에게 보여준다 */}
      {(token || course.hasPassword) && (
        <Link href={`/c/${course.id}/edit`} className="btn border-transparent text-primary hover:bg-muted">
          <Pencil className="size-4" aria-hidden /> 수정
        </Link>
      )}
    </div>
  )
}
