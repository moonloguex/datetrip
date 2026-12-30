import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"
import { Logo } from "@/components/common/Logo"
import "./globals.css"

// metadataBase를 적지 않으면 Next.js가 Vercel 환경변수로 배포 주소를 채운다.
// 도메인이 바뀌거나 프리뷰로 볼 때도 OG 이미지 주소가 자동으로 맞는다.
export const metadata: Metadata = {
  title: { default: "데이트립", template: "%s | 데이트립" },
  description: "로그인 없이 데이트 코스를 올리고, 링크로 공유하세요",
  openGraph: { type: "website", siteName: "데이트립", locale: "ko_KR" },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="flex min-h-dvh flex-col font-sans antialiased">
        <header className="sticky top-0 z-40 border-b bg-background">
          <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
            <Logo />
            <Button render={<Link href="/new" />} nativeButton={false} className="h-11 px-4 font-semibold">
              코스 등록
            </Button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6">{children}</main>
        <footer className="border-t">
          <div className="mx-auto max-w-5xl px-4 py-6 text-sm text-muted-foreground sm:px-6">
            <Link href="/guide" className="underline-offset-4 hover:underline">
              이용 안내와 개인정보
            </Link>
          </div>
        </footer>
        <Toaster position="bottom-center" richColors />
      </body>
    </html>
  )
}
