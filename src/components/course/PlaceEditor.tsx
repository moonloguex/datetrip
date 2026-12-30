"use client"

// 장소 한 곳을 추가하거나 고치는 칸.
//
// 카카오 정책 때문에 검색 결과를 그대로 저장하지 않는다. 검색은 두 가지에만 쓴다:
//   1. 지도를 그 근처로 옮겨 핀 찍을 곳을 찾기 쉽게 한다
//   2. 카카오맵 링크를 걸 장소 ID를 고른다
// 이름은 작성자가 직접 쓰고, 좌표는 작성자가 지도를 눌러 찍은 값만 저장한다.

import { useEffect, useState } from "react"
import { CourseRoute } from "@/components/map/CourseRoute"
import { KakaoMap, useKakaoMap } from "@/components/map/KakaoMap"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { SearchedPlace } from "@/app/api/places/search/route"
import { LIMITS } from "@/lib/courseInput"
import { haversineKm } from "@/lib/distance"

export type Pin = { latitude: number; longitude: number }

export type PlaceDraft = {
  name: string
  memo: string
  pin: Pin | null
  kakaoPlaceId: string | null
}

export const EMPTY_DRAFT: PlaceDraft = { name: "", memo: "", pin: null, kakaoPlaceId: null }

// 이보다 먼 곳에 핀을 찍으면 고른 카카오 장소와 다른 곳이라고 본다.
// 공원이나 궁처럼 넓은 장소를 고려해 넉넉하게 잡았다
const MAX_LINK_KM = 1

type Props = Readonly<{
  draft: PlaceDraft
  onChange: (draft: PlaceDraft) => void
  /** 이미 추가한 장소들. 지도에 함께 보여준다 */
  places: { name: string; latitude: number; longitude: number }[]
  isEditing: boolean
  onSubmit: () => void
  onCancel: () => void
}>

function PinLayer({ pin, focus, onPick }: { pin: Pin | null; focus: Pin | null; onPick: (pin: Pin) => void }) {
  const map = useKakaoMap()

  useEffect(() => {
    if (!map) return
    const handler = (event: kakao.maps.event.MouseEvent) =>
      onPick({ latitude: event.latLng.getLat(), longitude: event.latLng.getLng() })
    window.kakao.maps.event.addListener(map, "click", handler)
    return () => window.kakao.maps.event.removeListener(map, "click", handler)
  }, [map, onPick])

  useEffect(() => {
    if (!map || !focus) return
    map.setLevel(3)
    map.setCenter(new window.kakao.maps.LatLng(focus.latitude, focus.longitude))
  }, [map, focus])

  useEffect(() => {
    if (!map || !pin) return
    const el = document.createElement("div")
    el.className = "map-pin"
    const overlay = new window.kakao.maps.CustomOverlay({
      map,
      position: new window.kakao.maps.LatLng(pin.latitude, pin.longitude),
      content: el,
      xAnchor: 0.5,
      yAnchor: 1,
      zIndex: 10,
    })
    return () => overlay.setMap(null)
  }, [map, pin])

  return null
}

export function PlaceEditor({ draft, onChange, places, isEditing, onSubmit, onCancel }: Props) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchedPlace[]>([])
  const [message, setMessage] = useState<string | null>(null)
  const [isSearching, setIsSearching] = useState(false)
  const [linked, setLinked] = useState<SearchedPlace | null>(null)
  // 다음 장소는 보통 앞 장소 근처라, 새로 추가할 때는 마지막 장소에서 이어서 본다
  const [focus, setFocus] = useState<Pin | null>(() => draft.pin ?? places.at(-1) ?? null)

  async function search() {
    if (!query.trim() || isSearching) return
    setIsSearching(true)
    setMessage(null)
    setResults([])
    try {
      const res = await fetch(`/api/places/search?q=${encodeURIComponent(query)}`)
      const data = (await res.json()) as { places?: SearchedPlace[]; error?: string }
      setResults(data.places ?? [])
      if (data.error) setMessage(data.error)
      else if (!data.places?.length) setMessage("검색 결과가 없어요. 지도에서 직접 위치를 찍어도 돼요")
    } catch {
      setMessage("검색하지 못했어요. 지도에서 직접 위치를 찍어도 돼요")
    } finally {
      setIsSearching(false)
    }
  }

  function pickResult(place: SearchedPlace) {
    setLinked(place)
    setResults([])
    setFocus({ latitude: place.latitude, longitude: place.longitude })
    setMessage(`지도를 '${place.name}' 근처로 옮겼어요. 정확한 위치를 눌러 핀을 찍어 주세요`)
    onChange({ ...draft, pin: null, kakaoPlaceId: place.id })
  }

  function pickPin(pin: Pin) {
    // 연결한 장소에서 멀거나, 고치는 중 핀을 멀리 옮겼으면 링크가 엉뚱한 곳을 가리키지 않게 끊는다
    const origin = linked ?? draft.pin
    const isFar =
      origin !== null &&
      haversineKm(origin.latitude, origin.longitude, pin.latitude, pin.longitude) > MAX_LINK_KM
    const unlink = draft.kakaoPlaceId !== null && isFar
    if (unlink) setLinked(null)
    setMessage(unlink ? "고른 카카오맵 장소와 멀어서 장소 연결을 풀었어요" : null)
    onChange({ ...draft, pin, kakaoPlaceId: unlink ? null : draft.kakaoPlaceId })
  }

  return (
    <div className="rounded-xl border bg-card p-4">
      <h3 className="font-semibold">{isEditing ? "장소 고치기" : "장소 추가"}</h3>

      <div className="mt-3 flex gap-2">
        <Input
          type="search"
          aria-label="지도에서 장소 찾기"
          placeholder="장소 찾기 (예: 서울숲)"
          value={query}
          maxLength={60}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            // 한글 조합 중의 Enter는 글자 확정이라 검색하지 않는다
            if (e.key === "Enter" && !e.nativeEvent.isComposing) search()
          }}
          className="h-11"
        />
        <Button variant="outline" onClick={search} disabled={isSearching} className="h-11 px-4">
          {isSearching ? "찾는 중…" : "찾기"}
        </Button>
      </div>

      {results.length > 0 && (
        <ul aria-label="검색 결과" className="mt-2 divide-y rounded-md border">
          {results.map((place) => (
            <li key={place.id}>
              <button
                type="button"
                onClick={() => pickResult(place)}
                className="min-h-11 w-full px-3 py-2 text-left text-sm hover:bg-muted"
              >
                {place.name}
              </button>
            </li>
          ))}
        </ul>
      )}

      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {message ?? (draft.pin ? "핀을 찍었어요. 다른 곳을 누르면 옮겨져요" : "지도를 눌러 핀을 찍어 주세요")}
      </p>
      <KakaoMap className="mt-2 h-72 overflow-hidden rounded-lg border sm:h-80">
        <CourseRoute points={places} />
        <PinLayer pin={draft.pin} focus={focus} onPick={pickPin} />
      </KakaoMap>
      {draft.kakaoPlaceId && (
        <p className="mt-2 flex flex-wrap items-center gap-x-2 text-sm">
          <a
            href={`https://place.map.kakao.com/${draft.kakaoPlaceId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center text-primary underline underline-offset-4"
          >
            연결된 카카오맵 장소 확인
          </a>
          <button
            type="button"
            onClick={() => {
              setLinked(null)
              onChange({ ...draft, kakaoPlaceId: null })
            }}
            className="min-h-11 px-2 text-muted-foreground underline underline-offset-4"
          >
            연결 풀기
          </button>
        </p>
      )}

      <label className="mt-4 block text-sm font-medium">
        장소 이름
        <Input
          value={draft.name}
          maxLength={LIMITS.placeName}
          placeholder="부르고 싶은 이름으로 직접 적어 주세요"
          onChange={(e) => onChange({ ...draft, name: e.target.value })}
          className="mt-1.5 h-11"
        />
      </label>
      <label className="mt-3 block text-sm font-medium">
        메모 (선택)
        <Input
          value={draft.memo}
          maxLength={LIMITS.memo}
          placeholder="예: 창가 자리가 좋아요"
          onChange={(e) => onChange({ ...draft, memo: e.target.value })}
          className="mt-1.5 h-11"
        />
      </label>

      <div className="mt-4 flex gap-2">
        <Button onClick={onSubmit} variant="secondary" className="h-11 flex-1 font-semibold">
          {isEditing ? "장소 고치기 완료" : "이 장소 추가"}
        </Button>
        {isEditing && (
          <Button onClick={onCancel} variant="ghost" className="h-11 px-4">취소</Button>
        )}
      </div>
    </div>
  )
}
