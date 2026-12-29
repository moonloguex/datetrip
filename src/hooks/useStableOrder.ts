import { useMemo, useState } from "react"

/**
 * 추천 코스를 앞에 두고 정렬하되, 화면에 있는 동안은 처음 순서를 유지한다.
 *
 * 좋아요를 누르면 서버가 좋아요 수와 추천을 다시 계산해 새 순서를 내려준다.
 * 그대로 따르면 방금 누른 카드가 눈앞에서 다른 자리로 옮겨가므로, 새 순서는 다음 방문부터 적용한다.
 */
export function useStableOrder<T extends { id: string }>(trips: T[], recommendedIds: string[]): T[] {
  const [initialRank] = useState(() => {
    const ids = [...recommendedIds, ...trips.map((t) => t.id)]
    return new Map([...new Set(ids)].map((id, i) => [id, i]))
  })

  // 처음에 없던 코스(필터를 풀어 새로 들어온 코스 등)는 서버가 준 순서대로 뒤에 붙인다.
  return useMemo(() => {
    const rank = (t: T) => initialRank.get(t.id) ?? initialRank.size
    return [...trips].sort((a, b) => rank(a) - rank(b))
  }, [trips, initialRank])
}
