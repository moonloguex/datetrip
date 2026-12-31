"use client"

import { useEffect } from "react"
import * as Sentry from "@sentry/nextjs"
import "./globals.css"

// layout.tsx 자체에서 오류가 나면 error.tsx도 그릴 수 없다. 이 화면이 레이아웃을 통째로 대신하므로 html부터 직접 쓴다.
export default function GlobalError({ error }: Readonly<{ error: Error & { digest?: string } }>) {
  useEffect(() => {
    Sentry.captureException(error, { tags: { where: "global-error.tsx" } })
  }, [error])

  return (
    <html lang="ko">
      <body className="px-4 py-20 text-center font-sans antialiased">
        <title>화면을 불러오지 못했어요 | 데이트립</title>
        <h1 className="text-xl font-bold">화면을 불러오지 못했어요</h1>
        <p className="mt-2 text-muted-foreground">잠시 후 다시 시도해주세요.</p>
        <button type="button" onClick={() => window.location.reload()} className="btn btn-primary mt-6">
          새로고침
        </button>
      </body>
    </html>
  )
}
