"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { deleteCourse } from "@/app/actions/courses"
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export function DeleteCourseButton({ id }: Readonly<{ id: string }>) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleDelete() {
    startTransition(async () => {
      try {
        const result = await deleteCourse(id)
        if (!result.ok) {
          toast.error(result.error)
          return
        }
        toast.success("코스를 삭제했어요")
        router.replace("/")
      } catch {
        toast.error("삭제하지 못했어요. 잠시 뒤에 다시 시도해 주세요")
      }
    })
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger render={<Button variant="ghost" className="h-11 px-4 text-destructive" />}>
        삭제
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>이 코스를 삭제할까요?</AlertDialogTitle>
          <AlertDialogDescription>공유한 링크도 열리지 않고, 되돌릴 수 없어요.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="h-11 px-4">취소</AlertDialogCancel>
          <AlertDialogAction variant="destructive" className="h-11 px-4" disabled={isPending} onClick={handleDelete}>
            {isPending ? "삭제 중…" : "삭제"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
