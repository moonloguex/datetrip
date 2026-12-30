import { NextResponse } from "next/server"
import { auth } from "@/auth"
import { getTripById } from "@/lib/trips"
import { getWalkLegs } from "@/lib/kakaoRoute"

// 좌표가 아니라 코스 ID를 받는다. 좌표를 받으면 누구나 이 주소를 무료 길찾기 API처럼 써서
// 우리 쿼터를 소모할 수 있다.
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const trip = await getTripById(id)
  // 비공개 코스는 존재 여부도 알리지 않도록 없는 코스와 같은 응답을 준다
  if (!trip || (!trip.isPublic && trip.authorId !== (await auth())?.user?.id)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }

  const legs = await getWalkLegs(trip.places)
  return NextResponse.json({ legs }, { headers: { "Cache-Control": "no-store" } })
}
