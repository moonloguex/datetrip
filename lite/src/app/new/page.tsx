import type { Metadata } from "next"
import { NewCourse } from "@/components/NewCourse"

export const metadata: Metadata = { title: "코스 올리기" }

export default function NewCoursePage() {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">코스 올리기</h1>
      <p className="mt-2 text-muted-foreground">다녀온 순서대로 지도에 찍고 이름을 붙여주세요.</p>
      <NewCourse />
    </>
  )
}
