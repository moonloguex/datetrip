"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Trash2 } from "lucide-react"
import { toast } from "sonner"
import { deleteCourse, updateCourse } from "@/app/actions"
import { CourseForm } from "@/components/CourseForm"
import { PasswordField } from "@/components/PasswordField"
import { isPassword, type CourseInput } from "@/lib/course"
import type { Credential } from "@/lib/editAuth"
import { removeEditToken, useEditToken } from "@/lib/myTokens"

type Props = Readonly<{ id: string; hasPassword: boolean; initial: CourseInput }>

export function EditCourse({ id, hasPassword, initial }: Props) {
  const router = useRouter()
  const token = useEditToken(id)
  const [password, setPassword] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  // 브라우저 저장소를 읽기 전. 권한이 없다는 문구가 잠깐 보였다 사라지는 것을 막는다
  if (token === undefined) return null
  if (!token && !hasPassword) {
    return <p className="mt-8 rounded-xl bg-muted px-5 py-4">수정 비밀번호가 없는 코스라 등록한 브라우저에서만 수정할 수 있어요.</p>
  }

  // 화면 표시는 편의일 뿐이고, 실제 권한은 서버가 요청마다 확인한다
  function getCredential(): Credential | null {
    if (token) return { token }
    if (isPassword(password)) return { password }
    toast.error("수정 비밀번호 4자리를 적어주세요")
    return null
  }

  async function handleSubmit(input: CourseInput) {
    const credential = getCredential()
    if (!credential) return false
    const result = await updateCourse(id, credential, input)
    if (!result.ok) {
      toast.error(result.error)
      return false
    }
    toast.success("코스를 수정했어요")
    router.replace(`/c/${id}`)
    return true
  }

  async function handleDelete() {
    const credential = getCredential()
    if (!credential || !window.confirm("이 코스를 삭제할까요? 되돌릴 수 없어요.")) return
    setIsDeleting(true)
    const result = await deleteCourse(id, credential).catch(() => ({
      ok: false as const,
      error: "삭제하지 못했어요. 인터넷 연결을 확인해주세요",
    }))
    if (!result.ok) {
      setIsDeleting(false)
      toast.error(result.error)
      return
    }
    removeEditToken(id)
    toast.success("코스를 삭제했어요")
    router.replace("/")
  }

  return (
    <>
      <CourseForm initial={initial} submitLabel="수정 저장" onSubmit={handleSubmit}>
        {!token && <PasswordField value={password} onChange={setPassword} label="수정 비밀번호" hint="등록할 때 정한 숫자예요. 수정과 삭제에 모두 필요해요." />}
      </CourseForm>
      <button type="button" onClick={handleDelete} disabled={isDeleting} className="btn mt-3 w-full max-w-2xl border-transparent text-destructive hover:bg-muted">
        <Trash2 className="size-4" aria-hidden /> 코스 삭제
      </button>
    </>
  )
}
