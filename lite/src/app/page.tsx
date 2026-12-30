import Link from "next/link"
import { CourseCard } from "@/components/CourseCard"
import { listCourses, listTopAreas } from "@/lib/courses"

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> }

const first = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() ?? ""

function homeHref(params: { q?: string; area?: string; page?: number }) {
  const query = new URLSearchParams()
  if (params.q) query.set("q", params.q)
  if (params.area) query.set("area", params.area)
  if (params.page && params.page > 1) query.set("page", String(params.page))
  return query.size > 0 ? `/?${query}` : "/"
}

// 검색 조건을 주소에 두면 클라이언트 상태 없이 동작하고, 뒤로 가기와 검색 결과 공유도 그대로 된다.
export default async function HomePage({ searchParams }: Props) {
  const params = await searchParams
  const q = first(params.q).slice(0, 50)
  const area = first(params.area)
  const page = Math.min(1000, Math.max(1, Math.trunc(Number(first(params.page))) || 1))
  const [{ courses, hasNext }, areas] = await Promise.all([listCourses({ q, area, page }), listTopAreas()])

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">다른 사람의 데이트 코스 둘러보기</h1>
      <p className="mt-2 text-muted-foreground">로그인 없이 누구나 보고, 올리고, 가져갈 수 있어요.</p>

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
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {courses.map((course) => (
            <li key={course.id}>
              <CourseCard course={course} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-6 rounded-xl bg-muted px-6 py-14 text-center">
          <p className="font-semibold">{q || area || page > 1 ? "조건에 맞는 코스가 없어요" : "아직 올라온 코스가 없어요"}</p>
          <Link href="/new" className="btn btn-primary mt-4">
            코스 올리기
          </Link>
        </div>
      )}

      {(page > 1 || hasNext) && (
        <nav aria-label="페이지" className="mt-8 flex justify-center gap-2">
          {page > 1 && (
            <Link href={homeHref({ q, area, page: page - 1 })} className="btn btn-outline">
              이전
            </Link>
          )}
          {hasNext && (
            <Link href={homeHref({ q, area, page: page + 1 })} className="btn btn-outline">
              다음
            </Link>
          )}
        </nav>
      )}
    </>
  )
}
