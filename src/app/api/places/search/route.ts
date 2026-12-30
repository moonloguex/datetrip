import { NextResponse } from "next/server"
import { checkRateLimit, getClientIp } from "@/lib/ratelimit"
import { isKakaoPlaceId } from "@/lib/courseInput"

export type SearchedPlace = { id: string; name: string; latitude: number; longitude: number }

// REST API 키를 숨기기 위해 서버가 대신 호출한다.
// 결과는 지도를 그 근처로 옮기고 장소 ID를 고르는 데만 쓴다. 주소·전화번호는 브라우저로도 보내지 않는다.
export async function GET(request: Request) {
  const query = new URL(request.url).searchParams.get("q")?.trim().slice(0, 60)
  if (!query) return NextResponse.json({ places: [] })

  const blocked = await checkRateLimit("search", getClientIp(request.headers))
  if (blocked) return NextResponse.json({ error: blocked }, { status: 429 })

  try {
    const params = new URLSearchParams({ query, size: "7" })
    const res = await fetch(`https://dapi.kakao.com/v2/local/search/keyword.json?${params}`, {
      headers: { Authorization: `KakaoAK ${process.env.KAKAO_REST_API_KEY}` },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)

    const data = (await res.json()) as {
      documents: { id: string; place_name: string; x: string; y: string }[]
    }
    const places: SearchedPlace[] = data.documents
      .filter((d) => isKakaoPlaceId(d.id))
      .map((d) => ({ id: d.id, name: d.place_name, latitude: Number(d.y), longitude: Number(d.x) }))
    return NextResponse.json({ places })
  } catch (error) {
    console.error("[places] 카카오 검색 실패:", error)
    return NextResponse.json(
      { error: "장소를 찾지 못했어요. 지도에서 직접 위치를 찍어 주세요" },
      { status: 502 },
    )
  }
}
