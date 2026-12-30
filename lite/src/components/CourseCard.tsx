import Link from "next/link"
import type { CourseSummary } from "@/lib/courses"
import { formatKm, totalKm } from "@/lib/distance"

const VISIBLE_STOPS = 4

// 들어가 보지 않아도 판단할 수 있도록 방문 순서와 총 거리를 카드에 바로 보여준다.
export function CourseCard({ course, onOpen }: Readonly<{ course: CourseSummary; onOpen: () => void }>) {
  const hidden = course.stops.length - VISIBLE_STOPS
  return (
    <Link
      href={`/c/${course.id}`}
      onClick={onOpen}
      className="flex h-full flex-col rounded-xl border bg-card p-5 transition-colors hover:border-primary"
    >
      <p className="text-sm text-muted-foreground">
        {course.area} · {course.stops.length}곳 · 총 {formatKm(totalKm(course.stops))}
      </p>
      <h2 className="mt-1 text-lg font-bold leading-snug tracking-tight">{course.title}</h2>
      {course.note && <p className="mt-1 line-clamp-2 text-sm">{course.note}</p>}
      <ol className="mt-4 space-y-1.5 text-sm">
        {course.stops.slice(0, VISIBLE_STOPS).map((stop) => (
          <li key={stop.order} className="flex items-center gap-2">
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-primary-foreground">
              {stop.order}
            </span>
            <span className="truncate">{stop.name}</span>
          </li>
        ))}
      </ol>
      {hidden > 0 && <p className="mt-1.5 pl-7 text-sm text-muted-foreground">외 {hidden}곳</p>}
    </Link>
  )
}
