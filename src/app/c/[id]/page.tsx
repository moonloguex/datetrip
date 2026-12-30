import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { CourseMap } from "@/components/course/CourseMap"
import { DeleteCourseButton } from "@/components/course/DeleteCourseButton"
import { ReportButton } from "@/components/course/ReportButton"
import { ShareButtons } from "@/components/course/ShareButtons"
import { KakaoMapLoader } from "@/components/map/KakaoMapLoader"
import { getCourse } from "@/lib/courses"
import { kakaoMapUrl } from "@/lib/kakaoLink"

type Props = { params: Promise<{ id: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const course = await getCourse(id)
  if (!course) return { title: "코스를 찾을 수 없어요" }

  const description = course.description ?? course.places.map((p) => p.name).join(" → ")
  return {
    title: course.title,
    description,
    // openGraph는 상위 레이아웃 값과 합쳐지지 않고 통째로 바뀌므로 공통 값도 다시 적는다
    openGraph: { type: "article", siteName: "데이트립", locale: "ko_KR", title: course.title, description },
  }
}

export default async function CoursePage({ params }: Props) {
  const { id } = await params
  const course = await getCourse(id)
  if (!course) notFound()

  const date = new Intl.DateTimeFormat("ko-KR", { dateStyle: "long", timeZone: "Asia/Seoul" })
    .format(course.createdAt)

  return (
    <article className="mx-auto max-w-2xl">
      <KakaoMapLoader />

      {course.isHidden && (
        <p role="status" className="mb-6 rounded-lg bg-destructive/10 p-4 text-sm text-destructive">
          신고로 가려진 코스예요. 지금은 수정 권한이 있는 브라우저에서만 보여요.
        </p>
      )}

      <p className="text-sm text-muted-foreground">
        {course.region} · 장소 {course.places.length}곳 · {date}
      </p>
      <h1 className="mt-1 text-2xl font-bold leading-snug tracking-tight sm:text-3xl">{course.title}</h1>
      {course.description && <p className="mt-3 whitespace-pre-line leading-relaxed">{course.description}</p>}

      <CourseMap places={course.places} />

      <ol className="mt-6 divide-y">
        {course.places.map((place, i) => (
          <li key={place.id} className="flex gap-4 py-4">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-semibold leading-7">{place.name}</h2>
              {place.memo && (
                <p className="mt-0.5 whitespace-pre-line text-sm text-muted-foreground">{place.memo}</p>
              )}
              <a
                href={kakaoMapUrl(place)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${place.name} 카카오맵에서 보기 (새 창)`}
                className="inline-flex min-h-11 items-center text-sm font-medium text-primary underline underline-offset-4"
              >
                카카오맵에서 보기
              </a>
            </div>
          </li>
        ))}
      </ol>

      <ShareButtons course={{ id: course.id, title: course.title, places: course.places }} />

      <div className="mt-8 flex flex-wrap items-center gap-2 border-t pt-4">
        <Button variant="ghost" nativeButton={false} className="h-11 px-4"
          render={<Link href={`/c/${course.id}/edit`} />}>
          {course.canEdit ? "수정" : "내가 올린 코스예요"}
        </Button>
        {course.canEdit && <DeleteCourseButton id={course.id} />}
        {!course.canEdit && <ReportButton id={course.id} />}
      </div>
    </article>
  )
}
