"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { claimCourses, prepareEditor } from "@/app/actions"

// 예전에는 코스마다 다른 열쇠를 localStorage에 { 코스 id: 열쇠 } 형태로 보관했다.
const KEY = "datetrip-lite:edit-tokens"

function readLegacy(): Record<string, string> | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    // 저장소가 막혀 있거나 값이 깨져 옮길 것이 없는 경우
    return null
  }
}

async function migrate(): Promise<boolean> {
  const tokens = readLegacy()
  if (!tokens) return false
  // 쿠키를 먼저 심고 다음 요청에서 권한을 옮긴다. 한 번에 하면 DB는 바뀌었는데 응답이 끊겨
  // 쿠키를 못 받는 경우, 예전 열쇠와 새 쿠키 둘 다 쓸 수 없게 된다
  await prepareEditor()
  if (!(await claimCourses(tokens))) return false
  localStorage.removeItem(KEY)
  return true
}

/** 예전 방식으로 저장된 수정 권한을 쿠키로 한 번 옮긴다. 실패하면 남겨 두고 다음 방문 때 다시 한다. */
export function LegacyTokenMigration() {
  const router = useRouter()

  useEffect(() => {
    if (!readLegacy()) return
    // 탭 두 개가 동시에 옮기면 서로 다른 쿠키를 만들어 한쪽 권한을 잃을 수 있어 한 번에 하나씩 실행한다
    const run = navigator.locks ? navigator.locks.request(KEY, migrate) : migrate()
    run
      .then((isMoved) => {
        // 서버가 쿠키를 보고 그리는 수정 버튼을 바로 반영한다
        if (isMoved) router.refresh()
      })
      .catch((error) => console.warn("수정 권한을 옮기지 못했습니다. 다음 방문 때 다시 시도합니다.", error))
  }, [router])

  return null
}
