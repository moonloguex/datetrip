"use client"

import { useRef, useState } from "react"
import { Flag } from "lucide-react"
import { toast } from "sonner"
import { reportCourse } from "@/app/actions"
import { REPORT_REASONS, type ReportReason } from "@/lib/course"
import { CONTACT_EMAIL } from "@/lib/legal"

const REASONS = Object.entries(REPORT_REASONS) as [ReportReason, string][]

export function ReportButton({ courseId }: Readonly<{ courseId: string }>) {
  // 브라우저 기본 dialog: 포커스 가두기와 Esc 닫기를 라이브러리 없이 제공한다
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isSending, setIsSending] = useState(false)
  const [isDone, setIsDone] = useState(false)

  async function handleReport(reason: ReportReason) {
    setIsSending(true)
    const result = await reportCourse(courseId, reason).catch(() => ({
      ok: false as const,
      error: "신고하지 못했어요. 인터넷 연결을 확인해주세요",
    }))
    setIsSending(false)
    dialogRef.current?.close()
    if (result.ok) {
      setIsDone(true)
      toast.success("신고했어요. 운영자가 확인할게요")
    } else {
      toast.error(result.error)
    }
  }

  return (
    <>
      <button
        type="button"
        disabled={isDone}
        onClick={() => dialogRef.current?.showModal()}
        className="btn mt-8 border-transparent px-0 text-muted-foreground hover:text-foreground"
      >
        <Flag className="size-4" aria-hidden /> {isDone ? "신고했어요" : "이 코스 신고하기"}
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby="report-title"
        className="m-auto w-[min(22rem,calc(100%-2rem))] rounded-xl border bg-card p-5 text-foreground backdrop:bg-black/40"
      >
        <h2 id="report-title" className="font-semibold">
          어떤 문제가 있나요?
        </h2>
        {/* 신고에는 연락처나 설명을 적는 칸이 없어, 답변이 필요한 삭제 요청은 메일로 받는다 */}
        {CONTACT_EMAIL && (
          <p className="mt-2 text-sm text-muted-foreground">
            내 권리를 침해한 코스를 지워 달라는 요청은{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
              문의
            </a>
            로 보내주세요.
          </p>
        )}
        <div className="mt-4 grid gap-2">
          {REASONS.map(([reason, label]) => (
            <button key={reason} type="button" disabled={isSending} onClick={() => handleReport(reason)} className="btn btn-outline">
              {label}
            </button>
          ))}
          <button type="button" onClick={() => dialogRef.current?.close()} className="btn border-transparent text-muted-foreground">
            닫기
          </button>
        </div>
      </dialog>
    </>
  )
}
