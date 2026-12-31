"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { createCourse } from "@/app/actions"
import { CourseForm } from "@/components/CourseForm"
import { PasswordField } from "@/components/PasswordField"
import type { CourseInput } from "@/lib/course"
import { saveMapView } from "@/lib/mapView"

export function NewCourse() {
  const router = useRouter()
  const [password, setPassword] = useState("")

  async function handleSubmit(input: CourseInput) {
    const result = await createCourse(input, password)
    if (!result.ok) {
      toast.error(result.error)
      return false
    }
    if (navigator.cookieEnabled) toast.success("코스를 올렸어요")
    else if (password) toast.warning("코스를 올렸어요. 이 브라우저는 쿠키가 막혀 있어 수정할 때 비밀번호가 필요해요")
    else toast.warning("코스를 올렸어요. 이 브라우저는 쿠키가 막혀 있어 나중에 수정할 수 없어요")
    // 이어서 목록으로 가면 방금 올린 코스가 지도에 선택된 채로 보이게 한다
    saveMapView({ filterKey: "|", selectedId: result.id })
    // replace: 뒤로 가기로 빈 등록 화면에 돌아오지 않게 한다
    router.replace(`/c/${result.id}`)
    return true
  }

  return (
    <CourseForm submitLabel="코스 올리기" onSubmit={handleSubmit}>
      <PasswordField
        value={password}
        onChange={setPassword}
        label={
          <>
            수정 비밀번호 <span className="text-sm font-normal text-muted-foreground">선택</span>
          </>
        }
        hint="지금 쓰는 브라우저에서는 비밀번호 없이 수정할 수 있어요. 다른 기기에서도 수정하려면 정해주세요. 다른 곳에서 쓰는 비밀번호는 피해주세요."
      />
      <p className="text-sm text-muted-foreground">
        올린 코스는 누구나 볼 수 있어요. 연락처나 다른 사람의 개인정보는 적지 말아 주세요.{" "}
        {/* 같은 탭에서 열면 쓰던 내용이 사라지므로 새 탭으로 연다 */}
        <a href="/terms" target="_blank" className="underline underline-offset-2">
          이용약관 보기
        </a>
      </p>
    </CourseForm>
  )
}
