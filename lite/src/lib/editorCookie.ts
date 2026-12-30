// "이 브라우저가 등록한 코스"를 증명하는 쿠키.
//
// 브라우저마다 무작위 토큰 하나를 쿠키에 두고, 코스에는 그 토큰의 해시를 저장한다.
// localStorage 대신 서버가 심는 HttpOnly 쿠키를 쓰는 이유:
//   - 자바스크립트로 읽을 수 없어 XSS가 생겨도 수정 권한이 새지 않는다
//   - Safari는 스크립트로 저장한 값을 7일 뒤 지울 수 있지만, 서버가 심은 쿠키는 유지한다

import { cookies } from "next/headers"
import { createEditToken, hashToken } from "@/lib/secrets"

const COOKIE_NAME = "datetrip-lite-editor"
// 브라우저가 허용하는 쿠키 수명의 상한
const MAX_AGE_SECONDS = 400 * 24 * 60 * 60

/** 지금 브라우저의 해시. 쿠키가 없으면 null. */
export async function getEditorHash(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value
  return token ? hashToken(token) : null
}

/** 쿠키가 없으면 만들고, 있으면 수명을 늘린다. 쿠키를 쓰므로 서버 액션에서만 부를 수 있다. */
export async function ensureEditorHash(): Promise<string> {
  const store = await cookies()
  const token = store.get(COOKIE_NAME)?.value ?? createEditToken()
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    // 개발 서버는 http라서 secure를 켜면 쿠키가 저장되지 않는다
    secure: process.env.NODE_ENV === "production",
    // 다른 사이트에서 보낸 요청에는 쿠키가 실리지 않게 해 몰래 수정하는 것(CSRF)을 막는다
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  })
  return hashToken(token)
}
