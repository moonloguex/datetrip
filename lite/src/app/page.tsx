import Link from "next/link"
import { CourseExplorer } from "@/components/CourseExplorer"
import { listCourses, listTopAreas, MAX_COURSES } from "@/lib/courses"

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() ?? ""

function homeHref(params: { q?: string; area?: string }) {
  const query = new URLSearchParams()
  if (params.q) query.set("q", params.q)
  if (params.area) query.set("area", params.area)
  return query.size > 0 ? `/?${query}` : "/"
}

// 검색 조건을 주소에 두면 클라이언트 상태 없이 동작하고, 뒤로 가기와 검색 결과 공유도 그대로 된다.
export default async function HomePage({ searchParams }: Props) {
  const params = await searchParams
  const q = first(params.q).slice(0, 50)
  const area = first(params.area)
  const [courses, areas] = await Promise.all([listCourses({ q, area }), listTopAreas()])

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">다른 사람의 데이트 코스 둘러보기</h1>
      <p className="mt-2 text-muted-foreground">가고 싶은 동네로 지도를 확대해 코스를 찾아보세요. 로그인 없이 올릴 수도 있어요.</p>

      <form action="/" className="mt-6 flex gap-2">
        {/* 입력칸을 key로 묶어, 다른 조건으로 이동했을 때 이전 검색어가 남지 않게 한다 */}
        <input
          key={q}
          type="search"
          name="q"
          defaultValue={q}
          maxLength={50}
          aria-label="코스 검색"
          placeholder="동네, 장소, 코스 이름"
          className="field"
        />
        {area && <input type="hidden" name="area" value={area} />}
        <button className="btn btn-outline shrink-0">검색</button>
      </form>

      {areas.length > 1 && (
        <nav aria-label="지역" className="mt-3 flex flex-wrap gap-2">
          {["", ...areas].map((name) => (
            <Link
              key={name}
              href={homeHref({ q, area: name })}
              aria-current={name === area ? "true" : undefined}
              className={`btn rounded-full ${name === area ? "btn-primary" : "btn-outline"}`}
            >
              {name || "전체"}
            </Link>
          ))}
        </nav>
      )}

      {courses.length > 0 ? (
        <>
          <CourseExplorer courses={courses} filterKey={`${area}|${q}`} />
          {courses.length === MAX_COURSES && (
            <p className="mt-6 text-center text-sm text-muted-foreground">
              최근 코스 {MAX_COURSES}개까지 보여요. 더 찾으려면 검색해보세요.
            </p>
          )}
        </>
      ) : (
        <div className="mt-6 rounded-xl bg-muted px-6 py-14 text-center">
          <p className="font-semibold">{q || area ? "조건에 맞는 코스가 없어요" : "아직 올라온 코스가 없어요"}</p>
          <Link href="/new" className="btn btn-primary mt-4">
            코스 올리기
          </Link>
        </div>
      )}
    </>
  )
}
