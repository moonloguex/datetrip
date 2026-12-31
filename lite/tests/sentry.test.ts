import assert from "node:assert/strict"
import { randomUUID } from "node:crypto"
import { createServer, request, type Server } from "node:http"
import type { AddressInfo } from "node:net"
import { mock, test } from "node:test"
import * as Sentry from "@sentry/nextjs"
import { scrubEvent, sentryOptions, startSentry } from "../src/lib/sentry"

const DSN = "https://key@o0.ingest.sentry.io/1"

test("DSN이 없으면 Sentry를 켜지 않는다", (t) => {
  const before = process.env.NEXT_PUBLIC_SENTRY_DSN
  t.after(() => {
    if (before === undefined) delete process.env.NEXT_PUBLIC_SENTRY_DSN
    else process.env.NEXT_PUBLIC_SENTRY_DSN = before
  })
  const start = mock.fn()
  delete process.env.NEXT_PUBLIC_SENTRY_DSN
  startSentry(start, "production")
  assert.equal(start.mock.callCount(), 0)
  process.env.NEXT_PUBLIC_SENTRY_DSN = DSN
  startSentry(start, "production")
  assert.equal(start.mock.callCount(), 1)
})

test("성능 기록은 운영에서만 남긴다", () => {
  assert.equal(sentryOptions(DSN, "production").tracesSampleRate, 0.05)
  for (const env of ["preview", undefined]) assert.equal(sentryOptions(DSN, env).tracesSampleRate, 0)
})

test("오류 문구에 섞인 입력값, IP, 비밀 주소를 지운다", () => {
  const clean = (value: string) =>
    scrubEvent({ type: undefined, exception: { values: [{ value }] } }).exception?.values?.[0].value
  assert.equal(clean('\nInvalid `prisma.course.create()` invocation:\n\n{ title: "내용" }\n\nArgument `area` is missing.'), "Argument `area` is missing.")
  assert.equal(
    clean("\nInvalid `prisma.$queryRaw()` invocation:\n\n\nerror: Environment variable not found: LITE_DATABASE_URL.\n  -->  schema.prisma:10\n\nValidation Error Count: 1"),
    "error: Environment variable not found: LITE_DATABASE_URL.",
  )
  assert.equal(clean('WRONGPASS, command was: ["evalsha","datetrip-lite:create:9.9.9.9"]'), "WRONGPASS")
  assert.equal(clean("fetch https://hooks.slack.com/services/SECRET 실패"), "fetch https://hooks.slack.com 실패")
  assert.equal(clean("connect 9.9.9.9 실패"), "connect [ip] 실패")
})

// Sentry는 오류가 난 곳 주변의 소스 코드도 함께 보낸다. 값을 코드에 그대로 적으면 그 글자가 잡히므로 실행할 때 만든다
const secret = Object.fromEntries(
  ["content", "password", "cookie", "webhook", "search"].map((name) => [name, `${name}-${randomUUID()}`]),
)

const listen = (server: Server) =>
  new Promise<number>((resolve) => server.listen(0, "127.0.0.1", () => resolve((server.address() as AddressInfo).port)))

test("실제 요청에서 난 오류를 보낼 때 개인정보와 비밀값이 빠진다", async (t) => {
  const sent: string[] = []
  Sentry.init({
    ...sentryOptions(DSN, "production"),
    tracesSampleRate: 1,
    // 외부로 보내지 않고 보낼 내용만 모은다
    transport: () => ({
      send: async (envelope: unknown) => {
        sent.push(JSON.stringify(envelope))
        return {}
      },
      flush: async () => true,
    }),
  })
  const target = createServer((_, res) => res.end("ok"))
  const targetPort = await listen(target)
  const app = createServer((req, res) => {
    req.resume().on("end", async () => {
      await (await fetch(`http://127.0.0.1:${targetPort}/services/${secret.webhook}?query=${secret.search}`)).text()
      Sentry.captureException(new Error("시험 오류"), { extra: { courseId: "COURSE_ID" } })
      res.end()
    })
  })
  const appPort = await listen(app)
  t.after(async () => {
    target.close()
    app.close()
    target.closeAllConnections()
    app.closeAllConnections()
    await Sentry.close(1000)
  })

  await new Promise<void>((resolve, reject) => {
    const headers = { "x-forwarded-for": "9.9.9.9", cookie: `datetrip-lite-editor=${secret.cookie}`, "content-type": "text/plain" }
    request({ port: appPort, host: "127.0.0.1", method: "POST", path: `/c/1/edit?q=${secret.search}`, headers }, (res) =>
      res.resume().on("end", resolve),
    )
      .on("error", reject)
      .end(JSON.stringify([{ title: secret.content }, secret.password]))
  })
  // 성능 기록은 응답이 끝난 뒤 잠시 모았다가 보낸다
  const hasSent = (text: string) => sent.some((s) => s.includes(text))
  for (let i = 0; i < 50 && !(hasSent('"type":"transaction"') && hasSent("시험 오류")); i++) {
    await new Promise((resolve) => setTimeout(resolve, 100))
    await Sentry.flush(100)
  }

  const all = sent.join("\n")
  // 아무것도 보내지 않아서 통과하는 일이 없도록, 남아야 할 내용부터 확인한다
  for (const kept of ["시험 오류", "COURSE_ID", '"type":"transaction"']) assert.ok(all.includes(kept), `${kept}이(가) 없음`)
  for (const value of [...Object.values(secret), "9.9.9.9"]) {
    assert.ok(!all.includes(value), `${value}이(가) 전송됨`)
  }
})
