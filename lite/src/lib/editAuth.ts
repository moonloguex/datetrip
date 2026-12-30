import type { Prisma } from "@prisma/client"
import { isPassword } from "@/lib/course"
import { matchesPassword, matchesToken } from "@/lib/secrets"

export type Credential = { token: string } | { password: string }

const FAILS_PER_LOCK = 5
const HOUR_MS = 3_600_000

/**
 * 5번 틀릴 때마다 1, 2, 4, 8...시간으로 길어지는 잠금. 잠글 때가 아니면 null.
 * IP 제한만으로는 IP를 바꿔 가며 1만 가지를 모두 시도할 수 있어 코스 자체를 잠근다.
 */
export function lockUntil(fails: number, now: number): Date | null {
  if (fails % FAILS_PER_LOCK !== 0) return null
  const hours = 2 ** Math.min(fails / FAILS_PER_LOCK - 1, 10)
  return new Date(now + hours * HOUR_MS)
}

/**
 * 수정 권한을 확인하고, 거절할 이유가 있으면 문구를 돌려준다.
 * 예외 대신 값을 돌려주는 이유: 예외를 던지면 트랜잭션이 취소되어 틀린 횟수 기록도 사라진다.
 */
export async function authorize(tx: Prisma.TransactionClient, id: string, credential: unknown): Promise<string | null> {
  // 행을 잠가 같은 코스에 대한 시도를 한 줄로 세운다. 동시에 수천 개를 보내 횟수 제한을 피하는 것을 막는다
  await tx.$queryRaw`SELECT 1 FROM "Course" WHERE "id" = ${id} FOR UPDATE`
  const course = await tx.course.findUnique({
    where: { id },
    select: { editTokenHash: true, passwordHash: true, passwordFails: true, passwordLockedUntil: true },
  })
  if (!course) return "코스를 찾을 수 없어요"

  const { token, password } = (credential ?? {}) as { token?: unknown; password?: unknown }
  if (typeof token === "string") {
    return matchesToken(token, course.editTokenHash) ? null : "이 브라우저에는 수정 권한이 없어요"
  }

  if (!isPassword(password)) return "비밀번호는 숫자 4자리예요"
  if (!course.passwordHash) return "비밀번호를 설정하지 않은 코스예요"
  const now = Date.now()
  if (course.passwordLockedUntil && course.passwordLockedUntil.getTime() > now) {
    return "비밀번호를 여러 번 틀려 잠겼어요. 나중에 다시 시도하거나 등록한 브라우저에서 수정해주세요"
  }
  if (await matchesPassword(password, course.passwordHash)) {
    await tx.course.update({ where: { id }, data: { passwordFails: 0, passwordLockedUntil: null } })
    return null
  }
  const passwordFails = course.passwordFails + 1
  await tx.course.update({
    where: { id },
    data: { passwordFails, passwordLockedUntil: lockUntil(passwordFails, now) },
  })
  return "비밀번호가 맞지 않아요"
}
