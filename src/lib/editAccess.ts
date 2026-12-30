// 로그인 없는 수정 권한.
//
// 브라우저마다 무작위 토큰 하나를 쿠키에 두고, 코스에는 그 토큰의 해시를 저장한다.
// localStorage 대신 서버가 심는 httpOnly 쿠키를 쓰는 이유:
//   - 자바스크립트로 읽을 수 없어 XSS가 생겨도 수정 권한이 새지 않는다
//   - Safari는 자바스크립트로 저장한 값을 7일 뒤 지우지만 서버가 심은 쿠키는 유지한다

import { createHash, randomBytes } from "node:crypto"
import { cookies } from "next/headers"

const COOKIE_NAME = "datetrip_editor"
// 브라우저가 허용하는 쿠키 수명의 상한
const MAX_AGE_SECONDS = 400 * 24 * 60 * 60

// 토큰이 256비트 무작위 값이라 대입이 불가능하므로, 비밀번호와 달리 빠른 해시로 충분하다
function hashToken(token: string): string {
  return createHash("sha256").update(token).digest("hex")
}

/** 지금 브라우저의 해시. 등록한 적이 없으면 null. */
export async function getEditorHash(): Promise<string | null> {
  const token = (await cookies()).get(COOKIE_NAME)?.value
  return token ? hashToken(token) : null
}

/** 토큰이 없으면 만들고, 있으면 수명을 늘린다. 쿠키를 쓰므로 서버 액션에서만 부를 수 있다. */
export async function ensureEditorHash(): Promise<string> {
  const store = await cookies()
  const token = store.get(COOKIE_NAME)?.value ?? randomBytes(32).toString("base64url")
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  })
  return hashToken(token)
}
