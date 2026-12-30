// 이 브라우저에서 등록한 코스의 삭제 열쇠 보관함.

const KEY = "datetrip-lite:delete-tokens"

function readAll(): Record<string, string> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}")
  } catch {
    // 시크릿 모드 등에서 저장소가 막혀 있거나 값이 깨진 경우
    return {}
  }
}

export function getDeleteToken(courseId: string): string | null {
  return readAll()[courseId] ?? null
}

/** 저장 성공 여부를 돌려준다. 실패하면 나중에 지울 수 없다는 사실을 알려야 한다. */
export function saveDeleteToken(courseId: string, token: string): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readAll(), [courseId]: token }))
    return true
  } catch {
    return false
  }
}

export function removeDeleteToken(courseId: string) {
  const all = readAll()
  delete all[courseId]
  try {
    localStorage.setItem(KEY, JSON.stringify(all))
  } catch {
    // 코스는 이미 지워졌으므로 열쇠가 남아도 문제없다
  }
}
