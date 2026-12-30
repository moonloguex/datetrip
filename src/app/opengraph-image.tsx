import { ImageResponse } from "next/og"
import { loadOgFonts } from "@/lib/ogFonts"

export const alt = "데이트립 - 로그인 없이 나누는 데이트 코스"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "center", padding: 80, background: "#f8f7f2", color: "#202c25",
          fontFamily: "Pretendard",
        }}
      >
        <div style={{ fontSize: 128, fontWeight: 700, color: "#234f3f", letterSpacing: -4 }}>데이트립</div>
        <div style={{ marginTop: 16, fontSize: 48, letterSpacing: -1 }}>로그인 없이 나누는 데이트 코스</div>
      </div>
    ),
    { ...size, fonts: await loadOgFonts() },
  )
}
