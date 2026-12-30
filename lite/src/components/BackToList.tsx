"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronLeft } from "lucide-react"
import { forgetOpened, isOpenedFromList } from "@/lib/listReturn"

export function BackToList({ courseId }: Readonly<{ courseId: string }>) {
  const router = useRouter()
  const [canGoBack] = useState(() => isOpenedFromList(courseId))

  // 수정 화면 등을 거쳐 다시 열리면 바로 앞 화면이 목록이 아니므로, 표시는 한 번만 쓴다
  useEffect(forgetOpened, [])

  return (
    <Link
      href="/"
      onClick={(event) => {
        // 새 탭으로 여는 클릭은 링크 그대로 둔다
        if (!canGoBack || event.metaKey || event.ctrlKey || event.shiftKey) return
        // 새로 이동하지 않고 뒤로 가야 검색 조건과 스크롤 위치가 그대로 돌아온다
        event.preventDefault()
        router.back()
      }}
      className="-ml-1 mb-2 inline-flex min-h-11 items-center gap-1 pr-2 text-sm font-semibold text-primary underline-offset-4 hover:underline"
    >
      <ChevronLeft className="size-5" aria-hidden /> 코스 목록
    </Link>
  )
}
