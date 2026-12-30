"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowDown, ArrowUp, X } from "lucide-react"
import { toast } from "sonner"
import { createCourse } from "@/app/actions"
import { CourseMap } from "@/components/CourseMap"
import { PlaceSearch } from "@/components/PlaceSearch"
import { LIMITS, parseCourse, type StopInput } from "@/lib/course"
import { saveDeleteToken } from "@/lib/myCourses"

const iconButton = "grid size-11 place-items-center rounded-lg text-muted-foreground hover:bg-muted disabled:opacity-30"

export function CourseForm() {
  const router = useRouter()
  const [stops, setStops] = useState<StopInput[]>([])
  const [title, setTitle] = useState("")
  const [note, setNote] = useState("")
  const [author, setAuthor] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  function move(index: number, offset: -1 | 1) {
    setStops((prev) => {
      const next = [...prev]
      ;[next[index], next[index + offset]] = [next[index + offset], next[index]]
      return next
    })
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const input = { title, note, author, stops }
    // 서버와 같은 함수로 먼저 확인해, 규칙이 서로 어긋나지 않고 바로 안내할 수 있다
    const parsed = parseCourse(input)
    if (!parsed.ok) {
      toast.error(parsed.error)
      return
    }

    setIsSaving(true)
    try {
      const result = await createCourse(input)
      if (!result.ok) {
        toast.error(result.error)
        setIsSaving(false)
        return
      }
      if (saveDeleteToken(result.id, result.deleteToken)) toast.success("코스를 올렸어요")
      else toast.warning("코스를 올렸어요. 이 브라우저는 저장이 막혀 있어 나중에 직접 삭제할 수 없어요")
      // replace: 뒤로 가기로 빈 등록 화면에 돌아오지 않게 한다
      router.replace(`/c/${result.id}`)
    } catch {
      // 네트워크가 끊기면 서버 액션 호출 자체가 예외를 던진다. 입력한 내용은 그대로 남는다
      toast.error("올리지 못했어요. 인터넷 연결을 확인해주세요")
      setIsSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-8 max-w-2xl space-y-8">
      <section>
        <h2 className="mb-2 font-semibold">
          어디어디 갔나요?{" "}
          <span className="text-sm font-normal text-muted-foreground">
            {LIMITS.minStops}~{LIMITS.maxStops}곳
          </span>
        </h2>
        <PlaceSearch
          onAdd={(place) => setStops((prev) => [...prev, { ...place, memo: "" }])}
          addedIds={stops.map((s) => s.kakaoPlaceId)}
          isFull={stops.length >= LIMITS.maxStops}
        />

        {stops.length > 0 && (
          <ol className="mt-4 space-y-2">
            {stops.map((stop, i) => (
              <li key={stop.kakaoPlaceId} className="rounded-xl border bg-card p-3">
                <div className="flex items-center gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-medium">{stop.name}</span>
                  {/* 드래그 대신 버튼: 라이브러리 없이 터치와 키보드에서 똑같이 동작한다 */}
                  <div className="flex shrink-0">
                    <button type="button" className={iconButton} disabled={i === 0} onClick={() => move(i, -1)} aria-label={`${stop.name} 위로`}>
                      <ArrowUp className="size-4" aria-hidden />
                    </button>
                    <button type="button" className={iconButton} disabled={i === stops.length - 1} onClick={() => move(i, 1)} aria-label={`${stop.name} 아래로`}>
                      <ArrowDown className="size-4" aria-hidden />
                    </button>
                    <button type="button" className={iconButton} onClick={() => setStops((prev) => prev.filter((_, j) => j !== i))} aria-label={`${stop.name} 빼기`}>
                      <X className="size-4" aria-hidden />
                    </button>
                  </div>
                </div>
                <input
                  value={stop.memo}
                  onChange={(e) => {
                    const memo = e.target.value
                    setStops((prev) => prev.map((s, j) => (j === i ? { ...s, memo } : s)))
                  }}
                  maxLength={LIMITS.memo}
                  aria-label={`${stop.name} 메모`}
                  placeholder="메모 (선택) 예: 창가 자리 추천"
                  className="field mt-2"
                />
              </li>
            ))}
          </ol>
        )}
        {stops.length > 0 && <CourseMap stops={stops} className="mt-4 h-64" />}
      </section>

      <label className="block">
        <span className="mb-2 block font-semibold">코스 이름</span>
        <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={LIMITS.title} placeholder="예: 비 오는 날 성수 실내 코스" className="field" />
      </label>

      <label className="block">
        <span className="mb-2 block font-semibold">
          한 줄 소개 <span className="text-sm font-normal text-muted-foreground">선택</span>
        </span>
        <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={LIMITS.note} placeholder="예: 많이 안 걷고 반나절이면 충분해요" className="field" />
      </label>

      <label className="block">
        <span className="mb-2 block font-semibold">
          닉네임 <span className="text-sm font-normal text-muted-foreground">선택, 비우면 익명</span>
        </span>
        <input value={author} onChange={(e) => setAuthor(e.target.value)} maxLength={LIMITS.author} autoComplete="off" className="field" />
      </label>

      <div>
        <button disabled={isSaving} className="btn btn-primary w-full">
          {isSaving ? "올리는 중..." : "코스 올리기"}
        </button>
        <p className="mt-3 text-sm text-muted-foreground">
          올린 코스는 누구나 볼 수 있으니 이름이나 연락처는 적지 마세요. 삭제는 지금 쓰는 브라우저에서만 할 수 있어요.
        </p>
      </div>
    </form>
  )
}
