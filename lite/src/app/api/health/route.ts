import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import { isAllowed } from "@/lib/rateLimit"
import { reportError } from "@/lib/report"

// 빌드할 때의 결과를 저장해 두고 계속 "정상"이라고 답하지 않게 한다
export const dynamic = "force-dynamic"

const respond = (ok: boolean, status: number) =>
  NextResponse.json({ ok }, { status, headers: { "Cache-Control": "no-store" } })

/** 외부 접속 확인 서비스가 부르는 주소. DB까지 닿는지 확인한다. */
export async function GET(request: Request) {
  // 누구나 부를 수 있으므로, 반복 호출로 DB를 계속 깨워 두지 못하게 한다
  if (!(await isAllowed("health", request.headers))) return respond(false, 429)
  try {
    await prisma.$queryRaw`SELECT 1`
    return respond(true, 200)
  } catch (error) {
    // 오류 문구에는 DB 주소가 들어 있을 수 있어 응답에는 담지 않는다
    reportError("health", "DB 확인 실패", error)
    return respond(false, 503)
  }
}
