import type { Metadata } from "next"
import { CourseForm } from "@/components/CourseForm"

export const metadata: Metadata = { title: "코스 올리기" }

export default function NewCoursePage() {
  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">코스 올리기</h1>
      <p className="mt-2 text-muted-foreground">장소를 순서대로 고르고 이름만 붙이면 끝이에요.</p>
      <CourseForm />
    </>
  )
}
