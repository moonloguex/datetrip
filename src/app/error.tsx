"use client"

import { Button } from "@/components/ui/button"

export default function ErrorPage() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-xl font-bold">페이지를 불러오지 못했어요</h1>
      <p className="mt-2 text-muted-foreground">잠시 뒤에 다시 시도해 주세요.</p>
      <Button onClick={() => window.location.reload()} className="mt-6 h-11 px-5">
        다시 불러오기
      </Button>
    </div>
  )
}
