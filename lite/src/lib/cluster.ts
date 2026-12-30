type Located = { stops: { latitude: number; longitude: number }[] }
export type Cluster<T> = { latitude: number; longitude: number; courses: T[] }

// 이름표 하나가 차지하는 대략적인 크기(px). 이보다 가까우면 서로 글자를 가린다
const LABEL_WIDTH = 140
const LABEL_HEIGHT = 40
const METERS_PER_DEGREE = 111_320

/**
 * 지금 확대 단계에서 이름표가 겹칠 코스끼리 묶는다. 기준 위치는 첫 장소다.
 * 카카오맵은 3단계에서 1px이 1m이고, 한 단계마다 두 배가 된다.
 */
export function clusterCourses<T extends Located>(courses: T[], level: number): Cluster<T>[] {
  const metersPerPixel = 2 ** (level - 3)
  const clusters: Cluster<T>[] = []
  for (const course of courses) {
    const start = course.stops[0]
    if (!start) continue
    const lat = (LABEL_HEIGHT * metersPerPixel) / METERS_PER_DEGREE
    const lng = (LABEL_WIDTH * metersPerPixel) / (METERS_PER_DEGREE * Math.cos((start.latitude * Math.PI) / 180))
    // 가장 크게 확대하면 더 나눌 방법이 없으므로 묶지 않고 모두 보여준다
    const near =
      level > 1 &&
      clusters.find((c) => Math.abs(c.latitude - start.latitude) < lat && Math.abs(c.longitude - start.longitude) < lng)
    if (near) near.courses.push(course)
    else clusters.push({ latitude: start.latitude, longitude: start.longitude, courses: [course] })
  }
  return clusters
}
