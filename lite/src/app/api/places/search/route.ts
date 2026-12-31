import { NextResponse } from "next/server"
import { isAllowed } from "@/lib/rateLimit"
import { reportError, reportProblem } from "@/lib/report"

// 카카오 정책: 이 응답은 검색 화면에 잠깐 보여주는 용도다. 저장해도 되는 값은 kakaoPlaceId뿐이다.
export type PlaceResult = {
  kakaoPlaceId: string
  name: string
  category: string
  address: string
  latitude: number
  longitude: number
}

type KakaoDocument = {
  id: string
  place_name: string
  category_name: string
  address_name: string
  road_address_name: string
  x: string // 경도
  y: string // 위도
}

// REST API 키는 노출되면 누구나 우리 한도를 쓸 수 있다. 브라우저 대신 서버가 카카오를 호출한다.
export async function GET(request: Request) {
  const q = new URL(request.url).searchParams.get("q")?.trim().slice(0, 100)
  if (!q) return NextResponse.json({ places: [] })

  if (!(await isAllowed("search", request.headers))) {
    return NextResponse.json({ error: "검색을 너무 자주 했어요. 잠시 후 다시 시도해주세요" }, { status: 429 })
  }

  const failed = NextResponse.json({ error: "장소를 검색하지 못했어요. 잠시 후 다시 시도해주세요" }, { status: 502 })
  const apiKey = process.env.KAKAO_REST_API_KEY
  if (!apiKey) {
    reportProblem("places/search", "KAKAO_REST_API_KEY가 설정되지 않았습니다", "error")
    return failed
  }

  try {
    const res = await fetch(
      `https://dapi.kakao.com/v2/local/search/keyword.json?size=10&query=${encodeURIComponent(q)}`,
      { headers: { Authorization: `KakaoAK ${apiKey}` }, signal: AbortSignal.timeout(5000) },
    )
    // 오류 응답을 빈 결과로 넘기면 "그런 장소가 없다"로 오해하므로 구분한다
    if (!res.ok) {
      reportProblem("places/search", `카카오 HTTP ${res.status}`)
      return failed
    }
    const { documents } = (await res.json()) as { documents: KakaoDocument[] }
    const places: PlaceResult[] = documents.map((d) => ({
      kakaoPlaceId: d.id,
      name: d.place_name,
      category: d.category_name,
      address: d.road_address_name || d.address_name,
      latitude: Number(d.y),
      longitude: Number(d.x),
    }))
    return NextResponse.json({ places })
  } catch (error) {
    reportError("places/search", "카카오 호출 실패", error)
    return failed
  }
}
