"use client"

import { useState } from "react"
import { ArrowDown, ArrowUp, Check, X } from "lucide-react"
import { toast } from "sonner"
import { CourseMap } from "@/components/CourseMap"
import { KAKAO_JS_KEY } from "@/components/KakaoMap"
import { PinPicker, type Point } from "@/components/PinPicker"
import { PlaceSearch } from "@/components/PlaceSearch"
import { LIMITS, type StopInput } from "@/lib/course"

type Props = Readonly<{
  stops: StopInput[]
  onChange: (update: (prev: StopInput[]) => StopInput[]) => void
}>

const iconButton = "grid size-11 place-items-center rounded-lg text-muted-foreground hover:bg-muted disabled:opacity-30"

export function StopsEditor({ stops, onChange }: Props) {
  const [name, setName] = useState("")
  const [pin, setPin] = useState<Point | null>(null)
  // 카카오 검색 결과에서 남기는 값은 장소 ID뿐이다. 좌표(focus)는 지도를 옮기는 데만 쓰고 저장하지 않는다
  const [kakaoPlaceId, setKakaoPlaceId] = useState<string | null>(null)
  const [focus, setFocus] = useState<Point | null>(null)

  function addStop() {
    if (!pin) return toast.error("지도를 눌러 위치를 찍어주세요")
    if (!name.trim()) return toast.error("장소 이름을 적어주세요")
    onChange((prev) => [...prev, { ...pin, kakaoPlaceId, name: name.trim(), memo: "" }])
    setName("")
    setPin(null)
    setKakaoPlaceId(null)
    setFocus(null)
  }

  function move(index: number, offset: -1 | 1) {
    onChange((prev) => {
      const next = [...prev]
      ;[next[index], next[index + offset]] = [next[index + offset], next[index]]
      return next
    })
  }

  const edit = (index: number, change: Partial<StopInput>) =>
    onChange((prev) => prev.map((s, i) => (i === index ? { ...s, ...change } : s)))

  if (!KAKAO_JS_KEY) {
    return <p className="rounded-lg bg-muted px-4 py-3 text-sm">지도를 쓸 수 없어 지금은 장소를 추가할 수 없어요.</p>
  }

  const isFull = stops.length >= LIMITS.maxStops
  return (
    <div className="space-y-4">
      {stops.length > 0 && (
        <ol className="space-y-2">
          {/* 같은 장소를 두 번 들를 수 있어 고유한 값이 없다. 모든 입력값이 props에서 오므로 순번을 key로 써도 안전하다 */}
          {stops.map((stop, i) => (
            <li key={i} className="rounded-xl border bg-card p-3">
              <div className="flex items-center gap-2">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {i + 1}
                </span>
                <input
                  value={stop.name}
                  onChange={(e) => edit(i, { name: e.target.value })}
                  maxLength={LIMITS.name}
                  aria-label={`${i + 1}번째 장소 이름`}
                  className="field min-w-0 flex-1 font-medium"
                />
                {/* 드래그 대신 버튼: 라이브러리 없이 터치와 키보드에서 똑같이 동작한다 */}
                <div className="flex shrink-0">
                  <button type="button" className={iconButton} disabled={i === 0} onClick={() => move(i, -1)} aria-label={`${stop.name} 위로`}>
                    <ArrowUp className="size-4" aria-hidden />
                  </button>
                  <button type="button" className={iconButton} disabled={i === stops.length - 1} onClick={() => move(i, 1)} aria-label={`${stop.name} 아래로`}>
                    <ArrowDown className="size-4" aria-hidden />
                  </button>
                  <button type="button" className={iconButton} onClick={() => onChange((prev) => prev.filter((_, j) => j !== i))} aria-label={`${stop.name} 빼기`}>
                    <X className="size-4" aria-hidden />
                  </button>
                </div>
              </div>
              <input
                value={stop.memo}
                onChange={(e) => edit(i, { memo: e.target.value })}
                maxLength={LIMITS.memo}
                aria-label={`${stop.name} 메모`}
                placeholder="메모 (선택) 예: 창가 자리 추천"
                className="field mt-2"
              />
            </li>
          ))}
        </ol>
      )}

      {isFull ? (
        <CourseMap stops={stops} className="h-72" />
      ) : (
        <div className="space-y-3 rounded-xl border bg-muted/50 p-3 sm:p-4">
          <p className="text-sm">
            <b className="font-semibold">{stops.length + 1}번째 장소.</b> 찾으면 지도가 그 근처로 가요. 지도를 눌러 위치를
            찍고 이름을 적어주세요.
          </p>
          <PlaceSearch
            onSelect={(place) => {
              setKakaoPlaceId(place.kakaoPlaceId)
              setFocus({ latitude: place.latitude, longitude: place.longitude })
              setPin(null)
            }}
          />
          {kakaoPlaceId && (
            <p className="flex items-center justify-between gap-2 text-sm text-primary">
              <span className="flex items-center gap-1">
                <Check className="size-4" aria-hidden /> 카카오맵 링크를 연결했어요
              </span>
              <button type="button" onClick={() => setKakaoPlaceId(null)} className="min-h-11 px-2 underline underline-offset-4">
                연결 해제
              </button>
            </p>
          )}
          <CourseMap stops={stops} className="h-72">
            <PinPicker pin={pin} focus={focus} onPick={setPin} />
          </CourseMap>
          <div className="flex gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={(e) => {
                // 한글 조합을 확정하는 Enter까지 처리하면 마지막 글자가 중복되거나 빠진다
                if (e.key !== "Enter") return
                e.preventDefault()
                if (!e.nativeEvent.isComposing) addStop()
              }}
              maxLength={LIMITS.name}
              aria-label="새 장소 이름"
              placeholder="장소 이름 직접 입력"
              className="field min-w-0 flex-1"
            />
            <button type="button" onClick={addStop} className="btn btn-outline shrink-0">
              장소 추가
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
