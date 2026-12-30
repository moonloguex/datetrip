import { ImageResponse } from "next/og"
import { loadOgFonts, withoutEmoji } from "@/lib/ogFonts"
import { prisma } from "@/lib/prisma"
import DefaultOpengraphImage from "@/app/opengraph-image"

export const alt = "데이트립 코스"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"
// 수정·신고·삭제가 바로 반영되도록 저장해 둔 이미지를 쓰지 않는다
export const dynamic = "force-dynamic"

export default async function CourseOpengraphImage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  // 페이지와 별개로 열리는 공개 주소라 가려진 코스를 여기서도 막아야 한다
  const course = await prisma.course.findFirst({
    where: { id, hiddenAt: null },
    select: {
      title: true,
      region: true,
      places: { orderBy: { order: "asc" }, select: { id: true, name: true } },
    },
  })
  if (!course) return new Response("not found", { status: 404 })

  const shown = course.places.slice(0, 4)
  const rest = course.places.length - shown.length

  const image = new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", padding: "64px 72px", background: "#f8f7f2",
          color: "#202c25", fontFamily: "Pretendard",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 32, color: "#5d695f" }}>
            {`${course.region} · 장소 ${course.places.length}곳`}
          </div>
          <div
            style={{
              // satori는 display: block일 때만 lineClamp를 지원한다
              display: "block", lineClamp: 2, marginTop: 12, fontSize: 68, fontWeight: 700,
              lineHeight: 1.2, letterSpacing: -2, wordBreak: "keep-all",
            }}
          >
            {withoutEmoji(course.title)}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {shown.map((place, i) => (
            <div key={place.id} style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 32 }}>
              <div
                style={{
                  display: "flex", alignItems: "center", justifyContent: "center", width: 44, height: 44,
                  borderRadius: 999, background: "#234f3f", color: "#ffffff", fontSize: 24, fontWeight: 700,
                }}
              >
                {i + 1}
              </div>
              <div style={{ display: "flex" }}>{withoutEmoji(place.name)}</div>
              {i === shown.length - 1 && rest > 0 && (
                <div style={{ display: "flex", color: "#5d695f" }}>{`외 ${rest}곳`}</div>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#234f3f" }}>데이트립</div>
      </div>
    ),
    { ...size, fonts: await loadOgFonts() },
  )

  // 글꼴에 없는 글자(한자 등)는 렌더러가 외부에서 글꼴을 받아오다 실패할 수 있다.
  // 응답을 보내기 전에 끝까지 그려 보고, 실패하면 사이트 공통 이미지로 대신한다
  try {
    return new Response(await image.arrayBuffer(), { headers: { "content-type": contentType } })
  } catch (error) {
    console.error("[og] 코스 이미지 생성 실패:", error)
    return DefaultOpengraphImage()
  }
}
