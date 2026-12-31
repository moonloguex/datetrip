import { after } from "next/server"
import { prisma } from "@/lib/prisma"
import { reportError, reportProblem } from "@/lib/report"
import { ALERT_SELECT, buildMessage, isFromSlack, parseInteraction, postToSlack, type SlackAction } from "@/lib/slack"

const LABELS: Record<SlackAction, string> = { hide: "🙈 숨김", show: "👀 다시 보임", delete: "🗑️ 삭제함" }

/** 알림 메시지의 버튼을 누르면 Slack이 이 주소로 요청을 보낸다. */
export async function POST(request: Request) {
  const secret = process.env.SLACK_SIGNING_SECRET
  if (!secret) {
    reportProblem("slack", "SLACK_SIGNING_SECRET이 설정되지 않았습니다", "error")
    return new Response(null, { status: 503 })
  }
  // 서명은 받은 글자 그대로를 기준으로 하므로 해석하기 전의 본문을 쓴다
  const body = await request.text()
  if (!isFromSlack(request.headers, body, secret)) return new Response(null, { status: 401 })

  const interaction = parseInteraction(body)
  // Slack은 3초 안에 응답이 없으면 실패로 표시한다. 잠든 DB가 깨어나는 시간이 있어 응답부터 보낸다
  if (interaction) after(() => handle(interaction))
  return new Response(null, { status: 200 })
}

async function handle({ action, id, heading, user, responseUrl }: NonNullable<ReturnType<typeof parseInteraction>>) {
  try {
    const course = await change(action, id)
    await postToSlack(
      responseUrl,
      course
        ? {
            replace_original: true,
            ...buildMessage({ heading, course, result: `${LABELS[action]} · ${user}`, isDeleted: action === "delete" }),
          }
        : { replace_original: false, text: "이미 삭제된 코스예요." },
    )
  } catch (error) {
    reportError("slack", "버튼 처리 실패", error, { courseId: id })
    await postToSlack(responseUrl, {
      replace_original: false,
      text: "처리하지 못했을 수 있어요. 사이트에서 확인한 뒤 다시 눌러주세요.",
    }).catch(() => {})
  }
}

/** 이미 없는 코스면 null. */
async function change(action: SlackAction, id: string) {
  // 두 사람이 동시에 눌러도 오류가 나지 않도록 있는지 먼저 확인하고, 한 트랜잭션에서 바꾼다
  return prisma.$transaction(async (tx) => {
    await tx.$queryRaw`SELECT 1 FROM "Course" WHERE "id" = ${id} FOR UPDATE`
    const where = { id }
    if (!(await tx.course.findUnique({ where, select: { id: true } }))) return null
    return action === "delete"
      ? tx.course.delete({ where, select: ALERT_SELECT })
      : tx.course.update({ where, data: { hiddenAt: action === "hide" ? new Date() : null }, select: ALERT_SELECT })
  })
}
