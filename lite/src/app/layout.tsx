import type { Metadata } from "next"
import Link from "next/link"
import { Toaster } from "sonner"
import { LegacyTokenMigration } from "@/components/LegacyTokenMigration"
import { CONTACT_EMAIL } from "@/lib/legal"
import "./globals.css"

export const metadata: Metadata = {
  title: { default: "데이트립", template: "%s | 데이트립" },
  description: "로그인 없이 데이트 코스를 보고, 올리고, 공유하세요",
  openGraph: { type: "website", siteName: "데이트립", locale: "ko_KR" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <header className="border-b">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
            <Link
              href="/"
              aria-label="데이트립 홈"
              className="flex min-h-11 items-center gap-1.5 text-2xl font-extrabold tracking-[-0.045em] text-primary"
            >
              <svg viewBox="0 0 32 36" aria-hidden className="h-7 w-6">
                <path d="M16 32S4 21 4 13a12 12 0 0 1 24 0c0 8-12 19-12 19Z" fill="currentColor" />
                <path d="M10 13c0-4 6-4 6 0 0-4 6-4 6 0 0 3-6 6-6 6s-6-3-6-6" className="fill-background" />
              </svg>
              datetrip
            </Link>
            <Link href="/new" className="btn btn-primary">
              코스 올리기
            </Link>
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-10">{children}</main>
        <footer className="border-t px-4 py-6 text-center text-xs text-muted-foreground">
          <nav aria-label="서비스 안내" className="mb-2 flex items-center justify-center gap-2">
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-foreground">
              이용약관
            </Link>
            <span aria-hidden>·</span>
            {/* 개인정보처리방침은 다른 안내보다 알아보기 쉽게 표시해야 해서 굵게 쓴다 */}
            <Link href="/privacy" className="inline-flex min-h-11 items-center font-semibold hover:text-foreground">
              개인정보처리방침
            </Link>
            {CONTACT_EMAIL && (
              <>
                <span aria-hidden>·</span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center hover:text-foreground">
                  문의
                </a>
              </>
            )}
          </nav>
          {/* 추천 코스 좌표에 쓴 OpenStreetMap 데이터의 라이선스(ODbL)가 출처 표시를 요구한다 */}
          추천 코스 위치 정보{" "}
          <a href="https://www.openstreetmap.org/copyright" className="underline underline-offset-2">
            © OpenStreetMap contributors
          </a>
          ,{" "}
          <a href="https://docs.overturemaps.org/attribution/" className="underline underline-offset-2">
            Overture Maps Foundation
          </a>
        </footer>
        <LegacyTokenMigration />
        <Toaster position="bottom-center" richColors />
      </body>
    </html>
  )
}
