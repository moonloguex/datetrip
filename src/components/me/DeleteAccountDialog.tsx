"use client"

import { useState, useTransition } from "react"
import { toast } from "sonner"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { deleteAccount } from "@/app/actions/account"
import { signOutAction } from "@/app/actions/auth"

const CHOICES = [
  {
    keep: false,
    label: "모두 삭제",
    description: "모든 코스와 업로드한 사진을 지워요.",
  },
  {
    keep: true,
    label: "공개 코스는 남기기",
    description:
      "공개 코스와 그 사진을 작성자 '탈퇴한 사용자'로 남겨요. 비공개 코스는 지워요. 남긴 코스는 탈퇴 후 직접 수정하거나 지울 수 없으니, 제목·메모·사진에 개인정보가 없는지 확인해 주세요.",
  },
]

export function DeleteAccountDialog({ publicTripCount }: { publicTripCount: number }) {
  const [keepPublicTrips, setKeepPublicTrips] = useState(false)
  const [isPending, startTransition] = useTransition()

  function handleDelete() {
    startTransition(async () => {
      const res = await deleteAccount({ keepPublicTrips })
      if (res.ok) {
        toast.success("탈퇴가 완료되었어요")
        await signOutAction()
      } else {
        toast.error(res.error)
      }
    })
  }

  return (
    // 다시 열 때는 항상 기본값(모두 삭제)에서 시작해, 이전 선택이 모르는 사이에 적용되지 않게 함.
    <AlertDialog onOpenChange={(open) => open && setKeepPublicTrips(false)}>
      <AlertDialogTrigger
        render={
          <button
            type="button"
            className="text-xs text-muted-foreground underline underline-offset-2 transition-colors hover:text-destructive"
          />
        }
      >
        계정 탈퇴
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>정말 탈퇴하시겠어요?</AlertDialogTitle>
          <AlertDialogDescription>
            {publicTripCount > 0
              ? "계정과 좋아요 기록이 영구적으로 사라집니다."
              : "계정과 좋아요 기록, 작성한 코스와 업로드한 사진이 영구적으로 사라집니다."}{" "}
            이 작업은 되돌릴 수 없어요.
          </AlertDialogDescription>
        </AlertDialogHeader>
        {publicTripCount > 0 && (
          <fieldset disabled={isPending} className="space-y-2">
            <legend className="mb-2 text-sm font-medium">
              공개 코스 {publicTripCount}개를 어떻게 할까요?
            </legend>
            {CHOICES.map(({ keep, label, description }) => (
              <label
                key={label}
                className="flex cursor-pointer items-start gap-3 rounded-md border p-3 text-left has-checked:border-primary has-focus-visible:ring-2 has-focus-visible:ring-ring"
              >
                <input
                  type="radio"
                  name="publicTrips"
                  checked={keepPublicTrips === keep}
                  onChange={() => setKeepPublicTrips(keep)}
                  className="mt-0.5 accent-primary"
                />
                <span className="space-y-1">
                  <span className="block text-sm font-medium">{label}</span>
                  <span className="block text-xs text-muted-foreground">
                    {description}
                  </span>
                </span>
              </label>
            ))}
          </fieldset>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>취소</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={isPending}
            className="bg-destructive text-white hover:bg-destructive/90"
          >
            {isPending ? "탈퇴 중..." : "탈퇴하기"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
