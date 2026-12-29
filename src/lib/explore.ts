// 홈(사진 카드)과 /map(지도)이 함께 쓰는 코스 탐색 데이터.
// 두 화면이 각자 조회하면 비공개 코스 조건이나 추천 순서가 어긋날 수 있어 한 곳에 둔다.

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { getPublicTrips, getLikedTripIds } from "@/lib/trips"
import { getRecommendations } from "@/lib/recommend"

export async function getExploreData({ mineOnly = false }: { mineOnly?: boolean } = {}) {
  const session = await auth()
  const userId = session?.user?.id ?? null

  if (!userId) {
    return {
      userId,
      trips: await getPublicTrips(),
      recommendedIds: [] as string[],
      likedTripIds: [] as string[],
      needsPreferences: false,
    }
  }

  const [user, trips, recommendations] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { nickname: true, preferences: true },
    }),
    getPublicTrips({ authorIdFilter: mineOnly ? userId : undefined, viewerId: userId }),
    getRecommendations(userId),
  ])

  // 좋아요 상태는 trips 목록을 먼저 알아야 하므로 순차 실행
  const likedSet = await getLikedTripIds(userId, trips.map((t) => t.id))

  return {
    userId,
    trips,
    recommendedIds: recommendations.recommendations.map((r) => r.trip.id),
    likedTripIds: Array.from(likedSet),
    needsPreferences: !!user?.nickname && (user.preferences ?? []).length === 0,
  }
}
