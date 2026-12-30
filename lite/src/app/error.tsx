"use client"

export default function ErrorPage() {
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
