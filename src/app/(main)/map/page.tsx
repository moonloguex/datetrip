// 지도로 코스를 찾는 화면. 원래 홈이었고, 홈이 사진 카드로 바뀌면서 이 주소로 옮겼다.

import type { Metadata } from "next"
import { ExploreLayout } from "@/components/explore/ExploreLayout"
import { getExploreData } from "@/lib/explore"

export const metadata: Metadata = {
  title: "지도로 보기",
  description: "지도에서 동네별 데이트 코스를 찾아보세요",
}

type SearchParams = { mine?: string; trip?: string }

export default async function MapPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const wantsMine = params.mine === "1"
  const { userId, trips, recommendedIds, likedTripIds } = await getExploreData({
    mineOnly: wantsMine,
  })

  return (
    <ExploreLayout
      trips={trips}
      recommendedIds={recommendedIds}
      isAuthenticated={userId !== null}
      mineOnly={wantsMine && userId !== null}
      userId={userId}
      likedTripIds={likedTripIds}
      initialTripId={params.trip}
    />
  )
}
