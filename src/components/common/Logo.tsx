import Link from "next/link"

// 핀 안에 하트를 넣은 심볼 + 영문 워드마크 (phase-1 디자인).
// 화면에는 영문만 보이므로 스크린리더용 이름은 한글 서비스명으로 준다.
//
// size prop으로 헤더용(default)과 로그인 화면용(large) 분기.

export function Logo({ size = "default" }: { size?: "default" | "large" }) {
  const large = size === "large"
  return (
    <Link
      href="/"
      aria-label="데이트립 홈"
      className={`inline-flex items-center gap-1.5 font-extrabold leading-none tracking-[-0.045em] text-primary ${
        large ? "text-4xl" : "text-2xl sm:text-[1.75rem]"
      }`}
    >
      <svg
        viewBox="0 0 32 36"
        aria-hidden
        className={large ? "h-10 w-9" : "h-7 w-6 sm:h-8 sm:w-7"}
      >
        <path d="M16 32S4 21 4 13a12 12 0 0 1 24 0c0 8-12 19-12 19Z" fill="currentColor" />
        <path
          d="M10 13c0-4 6-4 6 0 0-4 6-4 6 0 0 3-6 6-6 6s-6-3-6-6"
          className="fill-background"
        />
      </svg>
      <span>
        datetrip<span className="text-[#779256]">.</span>
      </span>
    </Link>
  )
}
