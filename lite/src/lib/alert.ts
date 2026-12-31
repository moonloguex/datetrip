import { after } from "next/server"
import { prisma } from "@/lib/prisma"
import { isFirstNotice } from "@/lib/rateLimit"
import { reportError, reportProblem } from "@/lib/report"
import { ALERT_SELECT, buildMessage, postTextToSlack, postToSlack } from "@/lib/slack"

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
      reportError("alertCourse", "Slack 알림 실패", error, { courseId: id })
    }
  })
}

/** 사이트 전체 등록 상한에 닿았음을 같은 시간대에 한 번만 알린다. */
export function alertCreateLimit() {
  after(async () => {
    try {
      if (!(await isFirstNotice("createGlobal"))) return
      reportProblem("alertCreateLimit", "시간당 등록 상한에 닿았습니다")
      const webhookUrl = process.env.SLACK_WEBHOOK_URL
      if (webhookUrl) await postTextToSlack(webhookUrl, "🚦 시간당 등록 상한에 닿았어요")
    } catch (error) {
      reportError("alertCreateLimit", "Slack 알림 실패", error)
    }
  })
}
