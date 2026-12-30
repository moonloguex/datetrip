// 구간 색. 크림색 화면에서 튀지 않도록 채도를 낮춘 색만 쓴다 (기존 데이트립과 동일).
const SEGMENT_COLORS = ["#234f3f", "#b55c32", "#3e65a0", "#9060a3", "#947328", "#267b81", "#a64260"] as const

export function getSegmentColor(index: number): string {
  return SEGMENT_COLORS[index % SEGMENT_COLORS.length]
}

/** 코스 id로 색을 정해, 목록이나 검색 결과가 바뀌어도 같은 코스는 같은 색을 유지한다. */
export function getCourseColor(courseId: string): string {
  let hash = 0
  for (const char of courseId) hash = (hash * 31 + char.charCodeAt(0)) >>> 0
  return getSegmentColor(hash)
}
