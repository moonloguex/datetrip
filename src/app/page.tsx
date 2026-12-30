import Link from "next/link"
import { Button } from "@/components/ui/button"
import { REGIONS } from "@/lib/courseInput"
import { listCourses } from "@/lib/courses"
import { getEditorHash } from "@/lib/editAccess"
import { cn } from "@/lib/utils"

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function hrefFor(params: { region?: string; mine?: boolean; page?: number }) {
  const query = new URLSearchParams()
  if (params.region) query.set("region", params.region)
  if (params.mine) query.set("mine", "1")
  if (params.page && params.page > 1) query.set("page", String(params.page))
  return query.size > 0 ? `/?${query}` : "/"
}

export default async function HomePage({ searchParams }: Props) {
  const raw = await searchParams
  const region = REGIONS.find((r) => r === raw.region)
  const mine = raw.mine === "1"
  const page = Math.min(Math.max(1, Math.trunc(Number(raw.page)) || 1), 1000)

  const [{ courses, hasNext }, editorHash] = await Promise.all([
    listCourses({ region, mine, page }),
    getEditorHash(),
  ])

  const filters = [
    { label: "전체", href: "/", active: !region && !mine },
    // 등록한 적이 있는 브라우저에만 보인다
    ...(editorHash ? [{ label: "내 코스", href: hrefFor({ mine: true }), active: mine }] : []),
    ...REGIONS.map((r) => ({ label: r, href: hrefFor({ region: r }), active: !mine && region === r })),
  ]

  return (
    <>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">다녀온 데이트 코스를 나눠요</h1>
      <p className="mt-2 text-muted-foreground">로그인 없이 누구나 보고, 올릴 수 있어요.</p>

      <nav aria-label="코스 고르기" className="mt-6 flex flex-wrap gap-2">
        {filters.map((f) => (
          <Link
            key={f.label}
            href={f.href}
            aria-current={f.active ? "page" : undefined}
            className={cn(
              "inline-flex h-11 items-center rounded-full px-4 text-sm font-medium",
              f.active ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/70",
            )}
          >
            {f.label}
          </Link>
        ))}
      </nav>

      {courses.length === 0 ? (
        <div className="mt-10 rounded-xl border border-dashed px-6 py-14 text-center">
          <p className="font-semibold">{page > 1 ? "더 볼 코스가 없어요" : "아직 등록된 코스가 없어요"}</p>
          <p className="mt-1 text-sm text-muted-foreground">다녀온 코스가 있다면 첫 번째로 올려 주세요.</p>
          <Button render={<Link href="/new" />} nativeButton={false} className="mt-5 h-11 px-5">
            코스 등록
          </Button>
        </div>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {courses.map((course) => (
            <li key={course.id} className="relative rounded-xl border bg-card p-5 hover:border-primary">
              <p className="text-sm text-muted-foreground">
                {course.region} · 장소 {course.places.length}곳
                {course.hiddenAt && " · 신고로 가려짐"}
              </p>
              <h2 className="mt-1 text-lg font-bold leading-snug">
                {/* after로 링크 영역을 카드 전체로 넓힌다. 스크린리더는 제목만 읽는다 */}
                <Link href={`/c/${course.id}`} className="after:absolute after:inset-0 after:rounded-xl">
                  {course.title}
                </Link>
              </h2>
              {course.description && (
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{course.description}</p>
              )}
              <p className="mt-3 line-clamp-2 text-sm">{course.places.map((p) => p.name).join(" → ")}</p>
            </li>
          ))}
        </ul>
      )}

      {(page > 1 || hasNext) && (
        <nav aria-label="페이지" className="mt-8 flex justify-center gap-2">
          {page > 1 && (
            <Button variant="outline" nativeButton={false} className="h-11 px-5"
              render={<Link href={hrefFor({ region, mine, page: page - 1 })} />}>
              이전
            </Button>
          )}
          {hasNext && (
            <Button variant="outline" nativeButton={false} className="h-11 px-5"
              render={<Link href={hrefFor({ region, mine, page: page + 1 })} />}>
              다음
            </Button>
          )}
        </nav>
      )}
    </>
  )
}
