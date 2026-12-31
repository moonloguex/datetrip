"use client"

import { useEffect } from "react"
import * as Sentry from "@sentry/nextjs"

export default function ErrorPage({ error }: Readonly<{ error: Error & { digest?: string } }>) {
  // 이 화면이 오류를 대신 처리하므로 직접 넘기지 않으면 Sentry가 알 수 없다
  useEffect(() => {
    Sentry.captureException(error, { tags: { where: "error.tsx" } })
  }, [error])

  return (
    <div className="py-20 text-center">
      <h1 className="text-xl font-bold">화면을 불러오지 못했어요</h1>
      <p className="mt-2 text-muted-foreground">잠시 후 다시 시도해주세요.</p>
      <button type="button" onClick={() => window.location.reload()} className="btn btn-primary mt-6">
        새로고침
      </button>
    </div>
  )
}
