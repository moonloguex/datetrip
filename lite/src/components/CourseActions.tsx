"use client"

import { useState, useSyncExternalStore } from "react"
import { useRouter } from "next/navigation"
import { Copy, Share2, Trash2 } from "lucide-react"
import { toast } from "sonner"
import { deleteCourse } from "@/app/actions"
import { toShareText } from "@/lib/course"
import { getDeleteToken, removeDeleteToken } from "@/lib/myCourses"

type Props = Readonly<{ course: Parameters<typeof toShareText>[0] & { id: string } }>

const subscribeNothing = () => () => {}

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
  const router = useRouter()
  const [isDeleting, setIsDeleting] = useState(false)
  // localStorage는 서버에 없으므로 서버에서는 null로 그리고 브라우저에서 채운다 (hydration 불일치 방지)
  const token = useSyncExternalStore(subscribeNothing, () => getDeleteToken(course.id), () => null)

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

  async function handleDelete() {
    if (!token || !window.confirm("이 코스를 삭제할까요? 되돌릴 수 없어요.")) return
    setIsDeleting(true)
    const result = await deleteCourse(course.id, token).catch(() => ({ ok: false }))
    if (!result.ok) {
      setIsDeleting(false)
      toast.error("삭제하지 못했어요. 잠시 후 다시 시도해주세요")
      return
    }
    removeDeleteToken(course.id)
    toast.success("코스를 삭제했어요")
    router.replace("/")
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
      {token && (
        <button
          type="button"
          onClick={handleDelete}
          disabled={isDeleting}
          className="btn border-transparent text-destructive hover:bg-muted"
        >
          <Trash2 className="size-4" aria-hidden /> 삭제
        </button>
      )}
    </div>
  )
}
