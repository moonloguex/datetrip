"use client"

import { useState, useTransition } from "react"
import { toast } from "sonner"
import { reportCourse } from "@/app/actions/courses"
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"
import { REPORT_REASONS } from "@/lib/reportReasons"

export function ReportButton({ id }: Readonly<{ id: string }>) {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState<string>(REPORT_REASONS[0])
  const [isPending, startTransition] = useTransition()

  function handleReport() {
    startTransition(async () => {
      try {
        const result = await reportCourse(id, reason)
        if (result.ok) toast.success("신고를 접수했어요")
        else toast.error(result.error)
        setOpen(false)
      } catch {
        toast.error("신고하지 못했어요. 잠시 뒤에 다시 시도해 주세요")
      }
    })
  }

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger render={<Button variant="ghost" className="h-11 px-4 text-muted-foreground" />}>
        신고
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>이 코스를 신고할까요?</AlertDialogTitle>
          <AlertDialogDescription>이유를 골라 주세요.</AlertDialogDescription>
        </AlertDialogHeader>
        <fieldset>
          <legend className="sr-only">신고 이유</legend>
          {REPORT_REASONS.map((r) => (
            <label key={r} className="flex min-h-11 items-center gap-3">
              <input
                type="radio"
                name="reason"
                value={r}
                checked={reason === r}
                onChange={() => setReason(r)}
                className="size-4 accent-primary"
              />
              {r}
            </label>
          ))}
        </fieldset>
        <AlertDialogFooter>
          <AlertDialogCancel className="h-11 px-4">취소</AlertDialogCancel>
          <AlertDialogAction className="h-11 px-4" disabled={isPending} onClick={handleReport}>
            {isPending ? "보내는 중…" : "신고하기"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
