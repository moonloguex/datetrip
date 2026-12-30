"use client"

import { useState } from "react"
import { StopsEditor } from "@/components/StopsEditor"
import { toast } from "sonner"
import { LIMITS, parseCourse, type CourseInput } from "@/lib/course"

type Props = Readonly<{
  initial?: CourseInput
  submitLabel: string
  /** 화면을 옮겼으면 true. 실패해서 다시 제출할 수 있어야 하면 false */
  onSubmit: (input: CourseInput) => Promise<boolean>
  /** 등록과 수정에서 서로 다른 입력칸 (비밀번호 등) */
  children?: React.ReactNode
}>

const EMPTY: CourseInput = { title: "", area: "", note: "", author: "", stops: [] }

export function CourseForm({ initial = EMPTY, submitLabel, onSubmit, children }: Props) {
  const [course, setCourse] = useState(initial)
  const [isSaving, setIsSaving] = useState(false)

  const bind = (field: "title" | "area" | "note" | "author") => ({
    value: course[field],
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const { value } = e.target
      setCourse((prev) => ({ ...prev, [field]: value }))
    },
    maxLength: LIMITS[field],
    className: "field",
  })

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    // 서버와 같은 함수로 먼저 확인해, 규칙이 서로 어긋나지 않고 바로 안내할 수 있다
    const parsed = parseCourse(course)
    if (!parsed.ok) {
      toast.error(parsed.error)
      return
    }
    setIsSaving(true)
    try {
      if (!(await onSubmit(parsed.data))) setIsSaving(false)
    } catch {
      // 네트워크가 끊기면 서버 액션 호출 자체가 예외를 던진다. 입력한 내용은 그대로 남는다
      toast.error("저장하지 못했어요. 인터넷 연결을 확인해주세요")
      setIsSaving(false)
    }
  }

  const optional = <span className="text-sm font-normal text-muted-foreground">선택</span>
  return (
    <form onSubmit={handleSubmit} className="mt-8 max-w-2xl space-y-8">
      <section>
        <h2 className="mb-2 font-semibold">
          어디어디 갔나요?{" "}
          <span className="text-sm font-normal text-muted-foreground">
            {LIMITS.minStops}~{LIMITS.maxStops}곳
          </span>
        </h2>
        <StopsEditor
          stops={course.stops}
          onChange={(update) => setCourse((prev) => ({ ...prev, stops: update(prev.stops) }))}
        />
      </section>

      <label className="block">
        <span className="mb-2 block font-semibold">코스 이름</span>
        <input {...bind("title")} placeholder="예: 비 오는 날 실내 코스" />
      </label>
      <label className="block">
        <span className="mb-2 block font-semibold">동네</span>
        <input {...bind("area")} placeholder="예: 성수" />
      </label>
      <label className="block">
        <span className="mb-2 block font-semibold">한 줄 소개 {optional}</span>
        <input {...bind("note")} placeholder="예: 많이 안 걷고 반나절이면 충분해요" />
      </label>
      <label className="block">
        <span className="mb-2 block font-semibold">닉네임 {optional}</span>
        <input {...bind("author")} autoComplete="off" placeholder="비우면 익명" />
      </label>
      {children}

      <button disabled={isSaving} className="btn btn-primary w-full">
        {isSaving ? "저장하는 중..." : submitLabel}
      </button>
    </form>
  )
}
