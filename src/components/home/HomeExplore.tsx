"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Map, MapPin, RotateCcw, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { HomeCourseCard } from "@/components/home/HomeCourseCard"
import { ALL_PREFERENCE_TAGS } from "@/lib/preference-tags"

export type HomeTrip = {
  id: string
  slug: string | null
  title: string
  region: string | null
  tags: string[]
  likeCount: number
  isPublic: boolean
  placeNames: string[]
  /** 장소 순서대로, 사진이 있는 것만 */
  photos: string[]
}

type Props = {
  trips: HomeTrip[]
  recommendedIds: string[]
  likedTripIds: string[]
  isAuthenticated: boolean
}

type Filters = { query: string; tags: string[]; region: string; visible: number }

const PAGE_SIZE = 12
const EMPTY: Filters = { query: "", tags: [], region: "", visible: PAGE_SIZE }
const STORAGE_KEY = "home-filters"

export function HomeExplore({ trips, recommendedIds, likedTripIds, isAuthenticated }: Readonly<Props>) {
  const [filters, setFilters] = useState<Filters>(EMPTY)
  const resultsRef = useRef<HTMLElement>(null)

  // 코스를 보고 뒤로 왔을 때 검색 조건을 되살린다. 저장소는 CLAUDE.md의 지도 상태 원칙대로 sessionStorage.
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY)
      // 정당한 예외: 서버 렌더에는 없는 브라우저 저장소를 마운트 후 1회 반영 (hydration mismatch 회피)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved) setFilters({ ...EMPTY, ...JSON.parse(saved) })
    } catch {
      // 저장소를 쓸 수 없으면 기본 상태로 시작
    }
  }, [])

  function update(patch: Partial<Filters>) {
    // 조건이 바뀌면 처음부터 보여주고, "더 보기"만 개수를 직접 넘긴다.
    const next = { ...filters, visible: PAGE_SIZE, ...patch }
    setFilters(next)
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // 저장 실패는 무시 (화면 동작에는 영향 없음)
    }
  }

  // 서버가 준 순서(좋아요 많은 순)를 유지하면서 추천 코스만 앞으로 옮긴다.
  const sorted = useMemo(() => {
    const rank = (id: string) => {
      const i = recommendedIds.indexOf(id)
      return i === -1 ? recommendedIds.length : i
    }
    return [...trips].sort((a, b) => rank(a.id) - rank(b.id))
  }, [trips, recommendedIds])

  const regions = useMemo(
    () =>
      [...new Set(trips.flatMap((t) => (t.region ? [t.region] : [])))].sort((a, b) =>
        a.localeCompare(b, "ko"),
      ),
    [trips],
  )

  const results = useMemo(() => {
    const words = filters.query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    return sorted.filter((t) => {
      if (filters.region && t.region !== filters.region) return false
      if (filters.tags.length > 0 && !t.tags.some((tag) => filters.tags.includes(tag))) return false
      const text = [t.title, t.region ?? "", ...t.tags, ...t.placeNames].join(" ").toLowerCase()
      return words.every((w) => text.includes(w))
    })
  }, [sorted, filters.query, filters.region, filters.tags])

  const recommended = useMemo(() => new Set(recommendedIds), [recommendedIds])
  const liked = useMemo(() => new Set(likedTripIds), [likedTripIds])
  const isFiltered = !!(filters.query.trim() || filters.tags.length || filters.region)
  const shown = results.slice(0, filters.visible)
  const quickRegions = [...new Set(sorted.flatMap((t) => (t.region ? [t.region] : [])))].slice(0, 3)

  function showResults() {
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  function toggleTag(tag: string) {
    update({
      tags: filters.tags.includes(tag)
        ? filters.tags.filter((t) => t !== tag)
        : [...filters.tags, tag],
    })
  }

  return (
    <>
      <section className="relative overflow-hidden bg-hero">
        {/* 장식용 일러스트라 alt를 비운다. 첫 화면에서 가장 큰 그림이므로 먼저 불러온다. */}
        <div className="absolute inset-x-0 top-0 bottom-16 sm:bottom-0 sm:left-[24%]">
          <Image
            src="/images/seoul-walk.jpg"
            alt=""
            fill
            priority
            sizes="(max-width: 640px) 100vw, 76vw"
            className="hero-art object-cover"
          />
        </div>

        <div className="relative mx-auto flex max-w-7xl items-center px-4 sm:min-h-[340px] sm:px-6 lg:min-h-[390px]">
          <div className="w-full py-8 sm:w-[46%] sm:max-w-[460px]">
            <h1 className="text-[1.85rem] font-bold leading-[1.22] tracking-[-0.045em] text-primary sm:text-[2.6rem] lg:text-[3.4rem]">
              오늘은 어디를
              <br />
              함께 걸을까요?
            </h1>
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault()
                showResults()
              }}
              className="mt-7 flex items-center gap-2 rounded-xl border border-input bg-card p-1 pl-3.5 shadow-sm focus-within:ring-3 focus-within:ring-ring/60"
            >
              <Search className="size-5 shrink-0 text-primary" aria-hidden />
              <input
                type="search"
                aria-label="지역, 장소 또는 코스 검색"
                placeholder="지역, 장소, 코스 이름 검색"
                maxLength={100}
                value={filters.query}
                onChange={(e) => update({ query: e.target.value })}
                // 16px 미만이면 iOS 사파리가 입력할 때 화면을 확대한다
                className="min-w-0 flex-1 bg-transparent py-2 text-base outline-none placeholder:text-muted-foreground"
              />
              <Button type="submit" className="h-11 px-5 font-semibold">
                검색
              </Button>
            </form>
            {quickRegions.length > 0 && (
              <div className="mt-1.5 flex items-center gap-1 text-sm">
                <span className="mr-1.5 text-muted-foreground">추천 지역</span>
                {quickRegions.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => {
                      update({ ...EMPTY, region })
                      showResults()
                    }}
                    className="min-h-11 px-2 font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    {region}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <section ref={resultsRef} className="mx-auto max-w-7xl scroll-mt-16 px-4 pt-7 sm:px-6 sm:pt-9">
        <div className="flex min-h-11 items-center justify-between gap-3">
          <h2 className="text-[1.4rem] font-bold tracking-tight sm:text-[1.75rem]">
            {isFiltered ? "검색 결과" : "오늘의 코스"}{" "}
            <span role="status" className="text-base font-medium tracking-normal text-muted-foreground">
              {results.length}개
            </span>
          </h2>
          <Button
            render={<Link href="/map" />}
            nativeButton={false}
            variant="outline"
            className="min-h-11 bg-card px-3.5 text-primary"
          >
            <Map aria-hidden />
            지도로 보기
          </Button>
        </div>

        <div className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between">
          {/* 모바일에서는 태그가 여러 줄을 차지하지 않게 가로로 민다 */}
          <div className="-mx-4 flex gap-1.5 overflow-x-auto px-4 py-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
            <TagChip active={filters.tags.length === 0} onClick={() => update({ tags: [] })}>
              전체
            </TagChip>
            {ALL_PREFERENCE_TAGS.map((tag) => (
              <TagChip key={tag} active={filters.tags.includes(tag)} onClick={() => toggleTag(tag)}>
                {tag}
              </TagChip>
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-2 sm:py-1">
            {isFiltered && (
              <Button
                type="button"
                variant="ghost"
                onClick={() => update(EMPTY)}
                className="order-last min-h-11 text-primary sm:order-first"
              >
                <RotateCcw aria-hidden />
                초기화
              </Button>
            )}
            <div className="relative flex-1 sm:flex-none">
              <MapPin
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-primary"
                aria-hidden
              />
              <select
                aria-label="지역"
                value={filters.region}
                onChange={(e) => update({ region: e.target.value })}
                className="h-11 w-full rounded-lg border border-input bg-card pl-9 pr-3 text-base sm:w-40 sm:text-sm"
              >
                <option value="">전체 지역</option>
                {regions.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-input px-5 py-16 text-center">
            <p className="text-lg font-semibold">
              {isFiltered ? "조건에 맞는 코스가 없어요" : "아직 공개된 코스가 없어요"}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              {isFiltered
                ? "검색어를 줄이거나 다른 조건으로 찾아보세요."
                : "첫 코스의 주인공이 되어보세요."}
            </p>
          </div>
        ) : (
          <div className="mt-5 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((trip, i) => (
              <HomeCourseCard
                key={trip.id}
                trip={trip}
                isRecommended={recommended.has(trip.id)}
                isLiked={liked.has(trip.id)}
                isAuthenticated={isAuthenticated}
                priority={i === 0}
              />
            ))}
          </div>
        )}

        {shown.length < results.length && (
          <div className="mt-10 text-center">
            <Button
              type="button"
              variant="outline"
              onClick={() => update({ visible: filters.visible + PAGE_SIZE })}
              className="h-11 bg-card px-6"
            >
              코스 더 보기 ({shown.length} / {results.length})
            </Button>
          </div>
        )}

        <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-xl bg-secondary px-6 py-7 sm:flex-row sm:items-center sm:px-9">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">우리만의 코스를 만들어 보세요</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              장소마다 사진과 메모를 더하고 함께 갈 사람에게 공유하세요.
            </p>
          </div>
          <Button
            render={<Link href="/trips/new" />}
            nativeButton={false}
            variant="outline"
            className="h-11 bg-card px-5"
          >
            코스 만들기
          </Button>
        </div>
      </section>
    </>
  )
}

function TagChip({
  active,
  onClick,
  children,
}: Readonly<{ active: boolean; onClick: () => void; children: React.ReactNode }>) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors sm:min-h-10 ${
        active
          ? "border-primary bg-primary text-primary-foreground"
          : "border-input hover:bg-secondary"
      }`}
    >
      {children}
    </button>
  )
}
