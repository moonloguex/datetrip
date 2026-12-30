"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { unlockCourse } from "@/app/actions/courses"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function UnlockForm({ id }: Readonly<{ id: string }>) {
  const router = useRouter()
  const [pin, setPin] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault()
    startTransition(async () => {
      try {
        const result = await unlockCourse(id, pin)
        if (result.ok) {
          router.refresh()
          return
        }
        setError(result.error)
      } catch {
        setError("확인하지 못했어요. 잠시 뒤에 다시 시도해 주세요")
      }
      setPin("")
    })
  }

  return (
    <form onSubmit={handleSubmit} className="mt-3">
      <label htmlFor="pin" className="text-muted-foreground">
        등록할 때 정한 4자리 비밀번호를 입력하면 이 브라우저에서도 수정하고 삭제할 수 있어요.
      </label>
      <Input
        id="pin"
        type="password"
        inputMode="numeric"
        autoComplete="off"
        maxLength={4}
        value={pin}
        onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? "pin-error" : undefined}
        className="mt-4 h-12 bg-card text-center text-lg tracking-[0.5em]"
      />
      {error && <p id="pin-error" role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={pin.length !== 4 || isPending} className="mt-4 h-12 w-full font-semibold">
        {isPending ? "확인 중…" : "확인"}
      </Button>
    </form>
  )
}
