"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { ArrowDown, ArrowUp } from "lucide-react"
import { toast } from "sonner"
import { createCourse, updateCourse } from "@/app/actions/courses"
import { EMPTY_DRAFT, PlaceEditor, type PlaceDraft } from "@/components/course/PlaceEditor"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { LIMITS, REGIONS, parseCourseInput, parsePin, type PlaceInput } from "@/lib/courseInput"
import type { CourseDetail } from "@/lib/courses"

type FormPlace = PlaceInput & { key: string }

export function CourseForm({ course }: Readonly<{ course?: CourseDetail }>) {
  const router = useRouter()
  const [title, setTitle] = useState(course?.title ?? "")
  const [region, setRegion] = useState(course?.region ?? "")
  const [description, setDescription] = useState(course?.description ?? "")
  const [places, setPlaces] = useState<FormPlace[]>(
    () => course?.places.map(({ id, ...place }) => ({ ...place, key: id })) ?? [],
  )
  const [draft, setDraft] = useState<PlaceDraft>(EMPTY_DRAFT)
  const [editingKey, setEditingKey] = useState<string | null>(null)
  // 값이 바뀌면 PlaceEditor를 새로 만들어 검색어와 결과를 비운다
  const [editorVersion, setEditorVersion] = useState(0)
  const [pin, setPin] = useState("")
  const [isPending, startTransition] = useTransition()

  const canAddMore = places.length < LIMITS.maxPlaces

  function openEditor(next: PlaceDraft, key: string | null) {
    setDraft(next)
    setEditingKey(key)
    setEditorVersion((v) => v + 1)
  }

  function submitPlace() {
    if (!draft.pin) return toast.error("지도를 눌러 위치를 찍어 주세요")
    if (!draft.name.trim()) return toast.error("장소 이름을 입력해 주세요")
    const place = {
      name: draft.name.trim(),
      memo: draft.memo.trim() || null,
      ...draft.pin,
      kakaoPlaceId: draft.kakaoPlaceId,
    }
    setPlaces((prev) =>
      editingKey
        ? prev.map((p) => (p.key === editingKey ? { ...place, key: editingKey } : p))
        : [...prev, { ...place, key: crypto.randomUUID() }],
    )
    openEditor(EMPTY_DRAFT, null)
  }

  function editPlace(place: FormPlace) {
    openEditor(
      {
        name: place.name,
        memo: place.memo ?? "",
        pin: { latitude: place.latitude, longitude: place.longitude },
        kakaoPlaceId: place.kakaoPlaceId,
      },
      place.key,
    )
  }

  function removePlace(key: string) {
    setPlaces((prev) => prev.filter((p) => p.key !== key))
    if (editingKey === key) openEditor(EMPTY_DRAFT, null)
  }

  function movePlace(index: number, step: 1 | -1) {
    setPlaces((prev) => {
      const next = [...prev]
      const [moved] = next.splice(index, 1)
      next.splice(index + step, 0, moved)
      return next
    })
  }

  function handleSubmit() {
    if (editingKey || draft.name.trim() || draft.pin) {
      toast.error(editingKey ? "고치던 장소를 먼저 마무리해 주세요" : "작성 중인 장소를 먼저 추가해 주세요")
      return
    }
    // 서버와 같은 함수로 먼저 확인해, 입력 실수는 요청 없이 바로 알려준다
    const input = parseCourseInput({ title, region, description, places })
    if (!input.ok) return void toast.error(input.error)
    const parsedPin = parsePin(pin)
    if (!parsedPin.ok) return void toast.error(parsedPin.error)

    startTransition(async () => {
      try {
        if (course) {
          const result = await updateCourse(course.id, input.data)
          if (!result.ok) return void toast.error(result.error)
          toast.success("코스를 수정했어요")
          router.push(`/c/${course.id}`)
        } else {
          const result = await createCourse(input.data, parsedPin.data)
          if (!result.ok) return void toast.error(result.error)
          toast.success("코스를 등록했어요. 링크를 공유해 보세요")
          router.push(`/c/${result.id}`)
        }
      } catch {
        toast.error("저장하지 못했어요. 잠시 뒤에 다시 시도해 주세요")
      }
    })
  }

  return (
    <div className="mt-6 space-y-6">
      <label className="block text-sm font-medium">
        코스 제목
        <Input
          value={title}
          maxLength={LIMITS.title}
          placeholder="예: 서울숲에서 시작하는 느린 오후"
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1.5 h-11 bg-card"
        />
      </label>

      <label className="block text-sm font-medium">
        지역
        <select
          value={region}
          onChange={(e) => setRegion(e.target.value)}
          className="mt-1.5 block h-11 w-full rounded-md border border-input bg-card px-2.5 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
        >
          <option value="" disabled>골라 주세요</option>
          {REGIONS.map((r) => <option key={r}>{r}</option>)}
        </select>
      </label>

      <label className="block text-sm font-medium">
        한 줄 소개 (선택)
        <textarea
          value={description}
          maxLength={LIMITS.description}
          rows={2}
          placeholder="어떤 날 가면 좋은 코스인가요?"
          onChange={(e) => setDescription(e.target.value)}
          className="mt-1.5 block w-full rounded-md border border-input bg-card px-2.5 py-2 text-base outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm"
        />
      </label>

      <section aria-labelledby="places-title">
        <h2 id="places-title" className="font-semibold">
          장소 {places.length}곳
          <span className="ml-2 text-sm font-normal text-muted-foreground">
            방문 순서대로 {LIMITS.minPlaces}~{LIMITS.maxPlaces}곳
          </span>
        </h2>

        {places.length > 0 && (
          <ol className="mt-3 space-y-2">
            {places.map((place, i) => (
              <li key={place.key} className="flex flex-wrap items-center gap-x-3 rounded-lg border bg-card px-3 py-1.5">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1 basis-32">
                  <p className="truncate font-medium">{place.name}</p>
                  {place.memo && <p className="truncate text-sm text-muted-foreground">{place.memo}</p>}
                </div>
                <div className="ml-auto flex">
                  <Button variant="ghost" className="size-11" disabled={i === 0}
                    aria-label={`${place.name} 위로`} onClick={() => movePlace(i, -1)}>
                    <ArrowUp />
                  </Button>
                  <Button variant="ghost" className="size-11" disabled={i === places.length - 1}
                    aria-label={`${place.name} 아래로`} onClick={() => movePlace(i, 1)}>
                    <ArrowDown />
                  </Button>
                  <Button variant="ghost" className="h-11 px-3" aria-label={`${place.name} 고치기`}
                    onClick={() => editPlace(place)}>
                    고치기
                  </Button>
                  <Button variant="ghost" className="h-11 px-3 text-destructive" aria-label={`${place.name} 빼기`}
                    onClick={() => removePlace(place.key)}>
                    빼기
                  </Button>
                </div>
              </li>
            ))}
          </ol>
        )}

        {(canAddMore || editingKey) && (
          <div className="mt-3">
            <PlaceEditor
              key={editorVersion}
              draft={draft}
              onChange={setDraft}
              places={places}
              isEditing={editingKey !== null}
              onSubmit={submitPlace}
              onCancel={() => openEditor(EMPTY_DRAFT, null)}
            />
          </div>
        )}
      </section>

      {!course && (
        <div>
          <label htmlFor="new-pin" className="block text-sm font-medium">수정 비밀번호 (선택, 숫자 4자리)</label>
          <Input
            id="new-pin"
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            value={pin}
            onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
            aria-describedby="new-pin-help"
            className="mt-1.5 h-11 w-32 bg-card tracking-widest"
          />
          <p id="new-pin-help" className="mt-1.5 text-sm text-muted-foreground">
            이 브라우저에서는 비밀번호 없이 수정할 수 있어요. 다른 기기에서도 고치고 싶을 때만 정하세요.
            카드나 휴대폰 비밀번호는 쓰지 마세요.
          </p>
        </div>
      )}

      <Button onClick={handleSubmit} disabled={isPending} className="h-12 w-full text-base font-semibold">
        {isPending ? "저장 중…" : course ? "수정 완료" : "코스 등록하기"}
      </Button>
    </div>
  )
}
