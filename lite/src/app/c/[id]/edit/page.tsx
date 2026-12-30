import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { EditCourse } from "@/components/EditCourse"
import { getCourse } from "@/lib/courses"

type Props = { params: Promise<{ id: string }> }

export const metadata: Metadata = { title: "코스 수정", robots: { index: false } }

// 여기 담긴 내용은 상세 화면에 이미 공개된 값이라 누가 열어도 된다. 권한은 저장할 때 서버가 확인한다.
export default async function EditCoursePage({ params }: Props) {
  const course = await getCourse((await params).id)
  if (!course) notFound()

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">코스 수정</h1>
      <EditCourse
        id={course.id}
        isMine={course.isMine}
        hasPassword={course.hasPassword}
        initial={{
          title: course.title,
          area: course.area,
          note: course.note ?? "",
          author: course.author ?? "",
          stops: course.stops.map(({ kakaoPlaceId, name, latitude, longitude, memo }) => ({
            kakaoPlaceId,
            name,
            latitude,
            longitude,
            memo: memo ?? "",
          })),
        }}
      />
    </>
  )
}
