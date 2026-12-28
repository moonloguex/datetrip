import Link from "next/link"
import { isTermsRevisionEffective, TERMS_REVISION } from "@/lib/termsRevision"

// 닫기 버튼이 없는 이유: 공지 기간 동안 모든 이용자에게 보여야 하고, 시행일이 되면 저절로 사라짐.
export function TermsRevisionBanner() {
  if (isTermsRevisionEffective()) return null

  return (
    <div className="border-b bg-muted px-4 py-2.5 text-center text-sm text-muted-foreground">
      {TERMS_REVISION.label}부터 이용약관과 개인정보처리방침이 바뀌어요.{" "}
      <Link
        href="/notices"
        className="whitespace-nowrap font-medium text-foreground underline underline-offset-2"
      >
        자세히 보기
      </Link>
    </div>
  )
}
