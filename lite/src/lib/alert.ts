import { after } from "next/server"
import { prisma } from "@/lib/prisma"
import { ALERT_SELECT, buildMessage, postToSlack } from "@/lib/slack"

/**
 * 운영자의 Slack 채널로 알린다. 설정하지 않으면 아무 일도 하지 않는다.
 * after를 쓰는 이유: 방문자는 Slack 응답을 기다리지 않고, 알림이 실패해도 등록이나 신고는 성공으로 끝난다.
 */
export function alertCourse(id: string, heading: string) {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL
  if (!webhookUrl) return
  after(async () => {
    try {
      const course = await prisma.course.findUnique({ where: { id }, select: ALERT_SELECT })
      if (course) await postToSlack(webhookUrl, buildMessage({ heading, course }))
    } catch (error) {
      console.error("[alertCourse] Slack 알림 실패:", error)
    }
  })
}
