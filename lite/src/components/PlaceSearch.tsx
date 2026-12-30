"use client"

import { useEffect, useState } from "react"
import type { PlaceResult } from "@/app/api/places/search/route"
import { useDebounce } from "@/lib/useDebounce"

type Props = Readonly<{ onSelect: (place: PlaceResult) => void }>

/** "음식점 > 카페 > 커피전문점" → "커피전문점" */
const shortCategory = (category: string) => category.split(">").at(-1)?.trim() ?? ""

type SearchState = { query: string; places: PlaceResult[]; error: string | null }

export function PlaceSearch({ onSelect }: Props) {
  const [query, setQuery] = useState("")
  // 글자마다 호출하면 카카오 한도를 낭비하므로 입력이 멈춘 뒤 한 번만 검색한다
  const debounced = useDebounce(query.trim(), 300)
  const [result, setResult] = useState<SearchState | null>(null)

  useEffect(() => {
    if (!debounced) return
    // 늦게 도착한 이전 검색 결과가 새 결과를 덮지 않도록 취소한다
    const controller = new AbortController()
    fetch(`/api/places/search?q=${encodeURIComponent(debounced)}`, { signal: controller.signal })
      .then(async (res) => {
        const data = await res.json()
        setResult({ query: debounced, places: data.places ?? [], error: res.ok ? null : data.error })
      })
      .catch(() => {
        if (controller.signal.aborted) return
        setResult({ query: debounced, places: [], error: "장소를 검색하지 못했어요. 인터넷 연결을 확인해주세요" })
      })
    return () => controller.abort()
  }, [debounced])

  const isSearching = query.trim() !== "" && result?.query !== query.trim()
  const shown = query.trim() ? result : null

  return (
    <div>
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        // 폼 안에 있어서 Enter가 코스 등록으로 이어지는 것을 막는다
        onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
        maxLength={100}
        aria-label="장소 검색"
        placeholder="카카오맵에서 찾기 (예: 성수동 카페)"
        className="field"
      />
      <p role="status" className="mt-2 text-sm text-muted-foreground empty:hidden">
        {isSearching
          ? "검색 중..."
          : shown?.error ?? (shown?.places.length === 0 ? "검색 결과가 없어요. 지역 이름을 함께 넣어보세요" : null)}
      </p>
      {shown && shown.places.length > 0 && (
        <ul className="mt-2 max-h-80 divide-y overflow-y-auto rounded-lg border bg-card">
          {shown.places.map((place) => (
            <li key={place.kakaoPlaceId}>
              <button
                type="button"
                onClick={() => {
                  onSelect(place)
                  setQuery("")
                }}
                className="block w-full px-3 py-2.5 text-left hover:bg-muted"
              >
                <span className="block truncate font-medium">{place.name}</span>
                <span className="block truncate text-sm text-muted-foreground">
                  {[shortCategory(place.category), place.address].filter(Boolean).join(" · ")}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
