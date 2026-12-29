"use client"

// 주 메뉴. 데스크톱은 헤더 가운데, 모바일은 화면 하단 고정 바.
// 현재 위치 표시에 주소(경로와 ?tab=)가 필요해 클라이언트 컴포넌트로 분리.

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { Compass, Heart, Map, Route } from "lucide-react"

const ITEMS = [
  { key: "explore", label: "코스 발견", href: "/", icon: Compass },
  { key: "map", label: "지도로 보기", href: "/map", icon: Map },
  { key: "liked", label: "저장한 코스", href: "/me?tab=liked#courses", icon: Heart },
  { key: "mine", label: "나의 코스", href: "/me?tab=mine#courses", icon: Route },
] as const

type Props = {
  variant: "header" | "bottom"
  isAuthenticated: boolean
}

export function MainNav({ variant, isAuthenticated }: Readonly<Props>) {
  const pathname = usePathname()
  const tab = useSearchParams().get("tab")

  const current =
    pathname === "/"
      ? "explore"
      : pathname === "/map"
        ? "map"
        : pathname === "/me"
          ? tab === "liked"
            ? "liked"
            : "mine"
          : null

  const isBottom = variant === "bottom"

  return (
    <nav
      aria-label="주 메뉴"
      className={
        isBottom
          ? "fixed inset-x-0 bottom-0 z-40 grid h-14 grid-cols-4 border-t bg-background sm:hidden"
          : "hidden h-full gap-6 sm:flex lg:gap-8"
      }
    >
      {ITEMS.map(({ key, label, href, icon: Icon }) => {
        const active = current === key
        // /me는 비로그인 방문자를 말없이 홈으로 돌려보내므로 로그인 화면으로 직접 안내한다.
        const needsLogin = !isAuthenticated && (key === "liked" || key === "mine")
        return (
          <Link
            key={key}
            href={needsLogin ? "/login" : href}
            aria-current={active ? "page" : undefined}
            className={`relative flex items-center justify-center font-semibold transition-colors ${
              isBottom ? "flex-col gap-0.5 text-[11px]" : "text-sm"
            } ${
              active
                ? "text-primary after:absolute after:inset-x-0 after:h-[3px] after:bg-primary"
                : "text-foreground/75 hover:text-foreground"
            } ${isBottom ? "after:top-0" : "after:bottom-0"}`}
          >
            {isBottom && <Icon className="size-5" aria-hidden />}
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
