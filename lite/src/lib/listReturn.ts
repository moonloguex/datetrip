// 목록에서 상세 화면으로 들어간 직후인지 기억한다.
// 브라우저 기록만으로는 바로 앞 화면이 목록인지, 카카오톡 같은 다른 곳인지 알 수 없다.
// 새로고침하면 함께 사라져야 하는 값이라 sessionStorage가 아닌 변수에 둔다.

let openedId: string | null = null
let shownCount: number | null = null

export function leaveList(courseId: string, count: number) {
  openedId = courseId
  shownCount = count
}

export const isOpenedFromList = (courseId: string) => openedId === courseId

export function forgetOpened() {
  openedId = null
}

/** "더 보기"로 늘려 둔 개수. 목록이 다시 짧아지면 보던 스크롤 위치로 돌아갈 수 없다. */
export const lastShownCount = () => shownCount
