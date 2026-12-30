import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto"
import { promisify } from "node:util"

const scryptAsync = promisify<string | Buffer, Buffer, number, Buffer>(scrypt)

function appSecret(): string {
  const secret = process.env.APP_SECRET
  if (secret) return secret
  // 비밀키 없이 저장하면 4자리 비밀번호와 IP는 DB만 유출돼도 전부 대입해 볼 수 있다.
  if (process.env.NODE_ENV === "production") throw new Error("APP_SECRET 환경변수가 없습니다")
  return "dev-only-secret"
}

/** 신고자 IP처럼 원본을 남기지 않고 같은 값인지만 비교할 때 쓴다. */
export function keyedHash(purpose: string, value: string): string {
  return createHmac("sha256", appSecret()).update(`${purpose}:${value}`).digest("hex")
}

/**
 * 4자리 비밀번호 해시.
 * scrypt(느린 해시)만으로는 1만 가지를 몇 분이면 다 대입할 수 있어, DB 밖에 있는 비밀키를 먼저 섞는다.
 * scrypt는 Node 내장이라 bcrypt 같은 라이브러리를 추가하지 않아도 된다.
 */
export async function hashPin(pin: string): Promise<string> {
  const salt = randomBytes(16)
  const hash = await scryptAsync(keyedHash("pin", pin), salt, 32)
  return `${salt.toString("hex")}:${hash.toString("hex")}`
}

export async function verifyPin(pin: string, stored: string): Promise<boolean> {
  const [salt, hash] = stored.split(":").map((part) => Buffer.from(part, "hex"))
  const actual = await scryptAsync(keyedHash("pin", pin), salt, 32)
  return timingSafeEqual(actual, hash)
}
