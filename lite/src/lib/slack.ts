import { createHmac } from "node:crypto"
import type { Prisma } from "@prisma/client"
import { matchesHash } from "@/lib/secrets"

export const ALERT_SELECT = {
  id: true,
  title: true,
  area: true,
  note: true,
  author: true,
  hiddenAt: true,
  stops: { select: { order: true, name: true, memo: true }, orderBy: { order: "asc" } },
} as const satisfies Prisma.CourseSelect

export type AlertCourse = Prisma.CourseGetPayload<{ select: typeof ALERT_SELECT }>

const ACTIONS = ["hide", "show", "delete"] as const
export type SlackAction = (typeof ACTIONS)[number]

type MessageOptions = {
  /** 알림 종류. 예: "🚨 신고: 광고나 도배예요" */
  heading: string
  course: AlertCourse
  /** 버튼을 누른 뒤 남기는 처리 기록 */
  result?: string
  isDeleted?: boolean
}

const plain = (text: string) => ({ type: "plain_text", text, emoji: true })

// 미리보기용 text는 Slack 문법으로 해석된다. 제목에 <!channel>을 넣어 전체 호출을 일으키지 못하게 막는다
const escape = (text: string) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")

// 요청의 Host 헤더 대신 Vercel이 넣어 주는 운영 주소를 쓴다. 알림 속 링크를 방문자가 바꿀 수 없다
const siteUrl = () =>
  process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"

export function buildMessage({ heading, course, result, isDeleted = false }: MessageOptions) {
  // 버튼을 누르면 이 값이 그대로 돌아온다. 처리한 뒤 같은 제목으로 메시지를 다시 만들 수 있다
  const value = JSON.stringify({ id: course.id, heading })
  const button = (action: SlackAction, label: string) => ({ type: "button", action_id: action, text: plain(label), value })

  const body = [
    `${course.title} (${course.area})`,
    course.note,
    ...course.stops.map((s) => `${s.order}. ${s.name}${s.memo ? ` - ${s.memo}` : ""}`),
    `작성자: ${course.author ?? "익명"}`,
  ]
  return {
    text: escape(`${heading} | ${course.title}`),
    blocks: [
      { type: "header", text: plain(heading) },
      // 사용자가 쓴 글은 mrkdwn이 아닌 plain_text로 보내 링크나 호출로 해석되지 않게 한다
      { type: "section", text: plain(body.filter(Boolean).join("\n")) },
      ...(result ? [{ type: "context", elements: [plain(result)] }] : []),
      ...(isDeleted
        ? []
        : [
            {
              type: "actions",
              elements: [
                // 숨긴 코스는 사이트에서도 열리지 않는다
                ...(course.hiddenAt
                  ? [button("show", "다시 보이기")]
                  : [
                      { type: "button", action_id: "view", text: plain("코스 보기"), url: `${siteUrl()}/c/${course.id}` },
                      button("hide", "숨기기"),
                    ]),
                {
                  ...button("delete", "삭제"),
                  style: "danger",
                  confirm: {
                    title: plain("코스를 삭제할까요?"),
                    text: plain("되돌릴 수 없어요. 잠시 내리려면 숨기기를 쓰세요."),
                    confirm: plain("삭제"),
                    deny: plain("취소"),
                    style: "danger",
                  },
                },
              ],
            },
          ]),
    ],
  }
}

export async function postToSlack(url: string, message: object): Promise<void> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(message),
    signal: AbortSignal.timeout(5000),
  })
  // 주소 자체가 비밀이므로 오류에 주소를 넣지 않는다
  if (!res.ok) throw new Error(`Slack HTTP ${res.status}: ${await res.text()}`)
}

/** 코스와 상관없는 운영 알림. 버튼 없이 글만 보낸다. */
export const postTextToSlack = (url: string, text: string) => postToSlack(url, { text: escape(text) })

const MAX_AGE_SECONDS = 300

/**
 * Slack이 보낸 요청인지 확인한다. 확인하지 않으면 주소를 알아낸 누구나 남의 코스를 지울 수 있다.
 * 시각도 함께 검사해, 가로챈 요청을 나중에 다시 보내는 공격을 막는다.
 */
export function isFromSlack(headers: Pick<Headers, "get">, body: string, secret: string, now = Date.now()): boolean {
  const timestamp = headers.get("x-slack-request-timestamp") ?? ""
  const signature = headers.get("x-slack-signature") ?? ""
  if (!/^\d+$/.test(timestamp) || Math.abs(now / 1000 - Number(timestamp)) > MAX_AGE_SECONDS) return false
  const expected = `v0=${createHmac("sha256", secret).update(`v0:${timestamp}:${body}`).digest("hex")}`
  return matchesHash(signature, expected)
}

type Interaction = { action: SlackAction; id: string; heading: string; user: string; responseUrl: string }

/** 우리가 처리할 버튼이 아니면 null. "코스 보기"는 링크지만 Slack이 누른 사실을 함께 보내온다. */
export function parseInteraction(body: string): Interaction | null {
  try {
    const payload = JSON.parse(new URLSearchParams(body).get("payload") ?? "")
    const pressed = payload.actions[0]
    if (!ACTIONS.includes(pressed.action_id)) return null
    const { id, heading } = JSON.parse(pressed.value)
    return {
      action: pressed.action_id,
      id,
      heading,
      user: payload.user.name ?? payload.user.username ?? payload.user.id,
      responseUrl: payload.response_url,
    }
  } catch {
    return null
  }
}
