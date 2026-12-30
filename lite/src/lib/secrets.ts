import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto"
import { promisify } from "node:util"

const scryptAsync = promisify<string, Buffer, number, Buffer>(scrypt)

function isSame(a: Buffer, b: Buffer): boolean {
  // 길이가 다르면 timingSafeEqual이 예외를 던지므로 먼저 확인한다
  return a.length === b.length && timingSafeEqual(a, b)
}

// 수정 열쇠: 32바이트 무작위 값은 추측이 불가능해 빠른 해시(SHA-256)로 충분하다.
export const createEditToken = () => randomBytes(32).toString("base64url")
export const hashToken = (token: string) => createHash("sha256").update(token).digest("hex")
export const matchesToken = (token: string, hash: string) => isSame(Buffer.from(hashToken(token)), Buffer.from(hash))

// 4자리 비밀번호: 경우의 수가 적어, 일부러 느린 scrypt와 코스마다 다른 salt로 대입 비용을 올린다.
// 그래도 DB가 통째로 유출되면 1만 가지를 모두 대입할 수 있으므로, 화면에서 다른 곳의 비밀번호를 쓰지 말라고 안내한다.
export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16)
  return `${salt.toString("hex")}:${(await scryptAsync(password, salt, 32)).toString("hex")}`
}

export async function matchesPassword(password: string, stored: string): Promise<boolean> {
  const [salt, hash] = stored.split(":").map((part) => Buffer.from(part, "hex"))
  return isSame(await scryptAsync(password, salt, 32), hash)
}
