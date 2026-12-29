import Link from "next/link"

export function Footer() {
  return (
    <footer className="mt-12 border-t bg-background">
      <div className="mx-auto max-w-6xl px-4 py-8 text-sm text-muted-foreground">
        <div className="mb-4 flex flex-wrap gap-x-6 gap-y-2">
          <Link href="/about" className="hover:text-foreground">
            데이트립 소개
          </Link>
          <Link href="/faq" className="hover:text-foreground">
            자주 묻는 질문
          </Link>
          <Link href="/contact" className="hover:text-foreground">
            문의하기
          </Link>
          <Link href="/privacy" className="hover:text-foreground">
            개인정보처리방침
          </Link>
          <Link href="/terms" className="hover:text-foreground">
            이용약관
          </Link>
        </div>
        <p className="text-xs">
          © {new Date().getFullYear()} 데이트립. Powered by 카카오맵.
        </p>
      </div>
    </footer>
  )
}
