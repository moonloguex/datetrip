import type { Metadata } from "next"
import { CourseForm } from "@/components/course/CourseForm"
import { KakaoMapLoader } from "@/components/map/KakaoMapLoader"

export const metadata: Metadata = { title: "코스 등록" }

export default function NewCoursePage() {
  return (
    <div className="mx-auto max-w-2xl">
      <KakaoMapLoader />
      <h1 className="text-2xl font-bold tracking-tight">코스 등록</h1>
      <CourseForm />
    </div>
  )
}
