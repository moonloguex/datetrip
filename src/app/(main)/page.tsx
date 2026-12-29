// 홈. 사진 카드로 코스를 고르는 화면. 로그인 여부와 무관하게 볼 수 있다.
// 로그인하면 추천 순 정렬, 저장 상태, 내 비공개 코스, 관심 태그 배너가 더해진다.
// 지도 탐색은 /map.

import { redirect } from "next/navigation"
import { HomeExplore, type HomeTrip } from "@/components/home/HomeExplore"
import { PreferenceBanner } from "@/components/PreferenceBanner"
import { getExploreData } from "@/lib/explore"

type SearchParams = { mine?: string; trip?: string }

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  // 지도가 홈이던 때의 주소(/?trip=, /?mine=1)를 저장해 둔 사람을 위해 지도로 넘긴다.
  if (params.trip || params.mine) {
    const query = new URLSearchParams()
    if (params.trip) query.set("trip", params.trip)
    if (params.mine) query.set("mine", params.mine)
    redirect(`/map?${query}`)
  }

  const { userId, trips, recommendedIds, likedTripIds, needsPreferences } =
    await getExploreData()

  // 카드에 쓰는 값만 브라우저로 보낸다. 장소의 좌표, 주소, 메모까지 보내면 첫 화면이 무거워진다.
  const cards: HomeTrip[] = trips.map((t) => ({
    id: t.id,
    slug: t.slug,
    title: t.title,
    region: t.region,
    tags: t.tags,
    likeCount: t.likeCount,
    isPublic: t.isPublic,
    placeNames: t.places.map((p) => p.name),
    photos: t.places.flatMap((p) => (p.imageUrl ? [p.imageUrl] : [])),
  }))

  return (
    <>
      {needsPreferences && <PreferenceBanner />}
      <main>
        <HomeExplore
          trips={cards}
          recommendedIds={recommendedIds}
          likedTripIds={likedTripIds}
          isAuthenticated={userId !== null}
        />
      </main>
    </>
  )
}
