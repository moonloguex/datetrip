import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { ExternalLink } from "lucide-react"
import { CourseActions } from "@/components/CourseActions"
import { CourseMap } from "@/components/CourseMap"
import { shortCategory } from "@/lib/course"
import { getCourse } from "@/lib/courses"
import { distanceKm, formatKm, totalKm } from "@/lib/distance"

type Props = { params: Promise<{ id: string }> }

// 카카오톡 등에 링크를 붙였을 때 보이는 미리보기
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const course = await getCourse((await params).id)
  if (!course) return { title: "코스를 찾을 수 없어요" }
  const description = `${course.area} · ${course.stops.map((s) => s.name).join(" → ")}`
  return {
    title: course.title,
    description,
    // openGraph는 레이아웃 값과 합쳐지지 않고 통째로 바뀌므로 공통 값도 다시 적는다
    openGraph: { title: course.title, description, type: "article", siteName: "데이트립", locale: "ko_KR" },
  }
}

export default async function CoursePage({ params }: Props) {
  const course = await getCourse((await params).id)
  if (!course) notFound()
  const { stops } = course

  return (
    <article>
      <p className="text-sm text-muted-foreground">
        {course.area} · {stops.length}곳 · 총 {formatKm(totalKm(stops))} (직선거리)
      </p>
      <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{course.title}</h1>
      {course.note && <p className="mt-2 whitespace-pre-line">{course.note}</p>}
      <p className="mt-2 text-sm text-muted-foreground">
        {course.author ?? "익명"} ·{" "}
        {/* 서버는 UTC로 돌기 때문에 시간대를 지정하지 않으면 한국 오전에 올린 코스가 전날로 보인다 */}
        {course.createdAt.toLocaleDateString("ko-KR", { timeZone: "Asia/Seoul" })}
      </p>

      <CourseActions
        course={{
          id: course.id,
          title: course.title,
          area: course.area,
          note: course.note,
          stops: stops.map(({ name, address, memo }) => ({ name, address, memo })),
        }}
      />

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <CourseMap stops={stops} className="h-72 lg:sticky lg:top-6 lg:order-2 lg:h-[32rem]" />
        <ol>
          {stops.map((stop, i) => (
            <li key={stop.order}>
              {i > 0 && (
                <p className="ml-3.5 border-l-2 border-dashed border-input py-2 pl-6 text-sm text-muted-foreground">
                  {formatKm(distanceKm(stops[i - 1], stop))} 이동
                </p>
              )}
              <div className="flex gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
                  {stop.order}
                </span>
                <div className="min-w-0">
                  <h2 className="font-semibold leading-7">{stop.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {[shortCategory(stop.category), stop.address].filter(Boolean).join(" · ")}
                  </p>
                  {stop.memo && <p className="mt-2 rounded-lg bg-muted px-3 py-2 text-sm">{stop.memo}</p>}
                  <a
                    href={`https://place.map.kakao.com/${stop.kakaoPlaceId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${stop.name} 카카오맵에서 보기`}
                    className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    카카오맵에서 보기 <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </article>
  )
}
