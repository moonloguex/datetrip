import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { CourseForm } from "@/components/course/CourseForm"
import { UnlockForm } from "@/components/course/UnlockForm"
import { KakaoMapLoader } from "@/components/map/KakaoMapLoader"
import { getCourse } from "@/lib/courses"

export const metadata: Metadata = { title: "코스 수정", robots: { index: false } }

export default async function EditCoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const course = await getCourse(id)
  if (!course) notFound()

  if (course.canEdit) {
    return (
      <div className="mx-auto max-w-2xl">
        <KakaoMapLoader />
        <h1 className="text-2xl font-bold tracking-tight">코스 수정</h1>
        <CourseForm course={course} />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-sm py-8">
      <h1 className="text-xl font-bold">{course.title}</h1>
      {course.hasPin ? (
        <UnlockForm id={course.id} />
      ) : (
        <>
          <p className="mt-3 text-muted-foreground">
            수정 비밀번호 없이 등록된 코스라, 등록한 브라우저에서만 수정하고 삭제할 수 있어요.
          </p>
          <Button variant="outline" nativeButton={false} className="mt-6 h-11 px-5"
            render={<Link href={`/c/${course.id}`} />}>
            코스로 돌아가기
          </Button>
        </>
      )}
    </div>
  )
}
