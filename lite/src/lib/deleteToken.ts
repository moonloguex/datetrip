import { createHash, randomBytes, timingSafeEqual } from "node:crypto"

// 계정이 없으니 "내가 쓴 글"을 증명할 방법이 필요하다. 등록할 때 무작위 열쇠를 한 번만 내려주고,
// DB에는 해시만 둔다. DB가 유출돼도 해시로는 남의 코스를 지울 수 없다.
// 비밀번호와 달리 32바이트 무작위 값은 추측이 불가능해, 느린 해시(bcrypt 등) 없이 SHA-256이면 충분하다.

export const createDeleteToken = () => randomBytes(32).toString("base64url")

export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex")

export function matchesToken(token: string, hash: string): boolean {
  const a = Buffer.from(hashToken(token))
  const b = Buffer.from(hash)
  // 길이가 다르면 timingSafeEqual이 예외를 던지므로 먼저 확인한다
  return a.length === b.length && timingSafeEqual(a, b)
}
