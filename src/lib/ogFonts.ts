import { readFile } from "node:fs/promises"
import { join } from "node:path"

// OG 이미지 렌더러에는 한글 글꼴이 없어 직접 넣지 않으면 한글이 네모로 나온다.
// 경로를 변수로 조립하면 배포 파일에서 글꼴이 빠질 수 있어 문자열 그대로 적는다.
export async function loadOgFonts() {
  const [bold, regular] = await Promise.all([
    readFile(join(process.cwd(), "node_modules/pretendard/dist/web/static/woff/Pretendard-Bold.woff")),
    readFile(join(process.cwd(), "node_modules/pretendard/dist/web/static/woff/Pretendard-Regular.woff")),
  ])
  return [
    { name: "Pretendard", data: bold, weight: 700 as const, style: "normal" as const },
    { name: "Pretendard", data: regular, weight: 400 as const, style: "normal" as const },
  ]
}

/**
 * OG 이미지에 쓸 글자에서 이모지를 뺀다.
 * 렌더러가 이모지 그림을 외부 CDN에서 받아오기 때문에, CDN이 느리거나 막히면 미리보기가 통째로 깨진다.
 */
export function withoutEmoji(text: string): string {
  return text
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\u200D\uFE0F\u20E3]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
}
