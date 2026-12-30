"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { X } from "lucide-react"
import { CourseCard } from "@/components/CourseCard"
import { CoursesLayer } from "@/components/CoursesLayer"
import { KAKAO_JS_KEY, KakaoMap } from "@/components/KakaoMap"
import type { CourseSummary } from "@/lib/courses"
import { formatKm, totalKm } from "@/lib/distance"
import { lastShownCount, leaveList } from "@/lib/listReturn"
import { readMapView, saveMapView } from "@/lib/mapView"

const PAGE_SIZE = 20

type Props = Readonly<{ courses: CourseSummary[]; filterKey: string }>

export function CourseExplorer({ courses, filterKey }: Props) {
  // null은 지도가 아직 없거나 불러오지 못한 상태. 이때는 목록을 거르지 않고 모두 보여준다
  const [visibleIds, setVisibleIds] = useState<Set<string> | null>(null)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [highlightedId, setHighlightedId] = useState<string | null>(null)
  const [resetCount, setResetCount] = useState(0)
  const [limit, setLimit] = useState(() => lastShownCount() ?? PAGE_SIZE)

  const selected = courses.find((c) => c.id === selectedId) ?? null
  const visible = visibleIds ? courses.filter((c) => visibleIds.has(c.id)) : courses
  const outsideCount = courses.length - visible.length

  const select = useCallback(
    (id: string | null) => {
      setSelectedId(id)
      const saved = readMapView()
      saveMapView({ filterKey, position: saved?.filterKey === filterKey ? saved.position : undefined, selectedId: id })
    },
    [filterKey],
  )

  function showAll() {
    select(null)
    setResetCount((n) => n + 1)
  }

  return (
    <div className={`mt-6 grid gap-6 ${KAKAO_JS_KEY ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : ""}`}>
      {KAKAO_JS_KEY && (
        <section aria-label="코스 지도" className="relative h-[60dvh] min-h-96 lg:sticky lg:top-6 lg:order-2 lg:h-[calc(100dvh-22rem)] lg:min-h-[28rem]">
          <KakaoMap className="h-full overflow-hidden rounded-xl border">
            <CoursesLayer
              courses={courses}
              filterKey={filterKey}
              selected={selected}
              highlightedId={highlightedId}
              resetCount={resetCount}
              onSelect={select}
              onVisibleChange={setVisibleIds}
            />
          </KakaoMap>
          {selected && <CoursePreview key={selected.id} course={selected} onOpen={() => leaveList(selected.id, limit)} onClose={() => select(null)} />}
        </section>
      )}

      <section aria-label="코스 목록">
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-3">
          <h2 className="font-semibold" role="status">
            {visibleIds ? "지도에 보이는 코스" : "코스"} {visible.length}개
          </h2>
          {outsideCount > 0 && (
            <button type="button" onClick={showAll} className="min-h-11 text-sm font-semibold text-primary underline-offset-4 hover:underline">
              전체 {courses.length}개 보기
            </button>
          )}
        </div>
        {visible.length === 0 && (
          <p className="mt-2 rounded-xl bg-muted px-5 py-8 text-center text-sm">
            이 지역에는 아직 코스가 없어요. 지도를 옮기거나 축소해보세요.
          </p>
        )}
        <ul className={`mt-2 grid gap-3 ${KAKAO_JS_KEY ? "" : "sm:grid-cols-2"}`}>
          {visible.slice(0, limit).map((course) => (
            <li
              key={course.id}
              onMouseEnter={() => setHighlightedId(course.id)}
              onMouseLeave={() => setHighlightedId(null)}
              onFocus={() => setHighlightedId(course.id)}
              onBlur={() => setHighlightedId(null)}
            >
              <CourseCard course={course} onOpen={() => leaveList(course.id, limit)} />
            </li>
          ))}
        </ul>
        {visible.length > limit && (
          <button type="button" onClick={() => setLimit((n) => n + PAGE_SIZE)} className="btn btn-outline mt-4 w-full">
            더 보기
          </button>
        )}
      </section>
    </div>
  )
}

type PreviewProps = Readonly<{ course: CourseSummary; onOpen: () => void; onClose: () => void }>

function CoursePreview({ course, onOpen, onClose }: PreviewProps) {
  const ref = useRef<HTMLDivElement>(null)

  // 휴대폰에서는 지도 아래쪽이 화면 밖일 수 있다. 눌렀는데 아무 일도 없는 것처럼 보이지 않게 카드까지 스크롤한다
  useEffect(() => {
    ref.current?.scrollIntoView({ block: "nearest" })
  }, [])

  return (
    // z-index: 카카오맵이 내부 요소에 z-index를 쓰므로 그 위로 올린다
    <div ref={ref} className="absolute scroll-mb-3 inset-x-3 bottom-3 z-10 rounded-xl border bg-card p-4 shadow-lg">
      <button
        type="button"
        onClick={onClose}
        aria-label="선택 해제"
        className="absolute right-1 top-1 grid size-11 place-items-center rounded-lg text-muted-foreground hover:bg-muted"
      >
        <X className="size-4" aria-hidden />
      </button>
      <p className="pr-10 text-sm text-muted-foreground">
        {course.area} · {course.stops.length}곳 · 총 {formatKm(totalKm(course.stops))}
      </p>
      <h3 className="pr-10 font-bold">{course.title}</h3>
      <p className="mt-1 line-clamp-2 text-sm">{course.stops.map((s) => s.name).join(" → ")}</p>
      <Link href={`/c/${course.id}`} onClick={onOpen} className="btn btn-primary mt-3 w-full">
        자세히 보기
      </Link>
    </div>
  )
}
