import { Suspense } from "react"
import Link from "next/link"
import { auth } from "@/auth"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/common/Logo"
import { MainNav } from "@/components/common/MainNav"
import { UserMenu } from "@/components/auth/UserMenu"
import { signOutAction } from "@/app/actions/auth"

// 서버 컴포넌트로 두는 이유: auth() 호출이 서버에서 일어나야 하고,
// 세션 정보를 클라이언트로 넘기지 않아도 되어서 보안상 유리.
//
// 하단 메뉴를 <header> 밖에 두는 이유: header의 backdrop-blur가 fixed 자식의 기준점이 되어
// 화면 하단이 아니라 헤더 안에 붙어버린다.
// Suspense: MainNav의 useSearchParams가 페이지 전체를 클라이언트 렌더링으로 바꾸지 않도록 경계를 둔다.

export async function Header() {
  const session = await auth()
  const isAuthenticated = !!session?.user

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Logo />

          <Suspense>
            <MainNav variant="header" isAuthenticated={isAuthenticated} />
          </Suspense>

          <div className="flex items-center gap-2 sm:gap-3">
            {!isAuthenticated && (
              <Button render={<Link href="/login" />} variant="ghost" nativeButton={false} className="min-h-11 sm:min-h-0">
                로그인
              </Button>
            )}
            {/* 비로그인이면 /trips/new 페이지가 로그인 화면으로 보낸다 */}
            <Button render={<Link href="/trips/new" />} nativeButton={false} className="min-h-11 px-3 font-semibold sm:min-h-10 sm:px-4">
              + 코스 만들기
            </Button>
            {session?.user && (
              <UserMenu
                user={{
                  nickname: session.user.nickname ?? null,
                  email: session.user.email ?? null,
                  image: session.user.image ?? null,
                }}
                signOutAction={signOutAction}
              />
            )}
          </div>
        </div>
      </header>
      <Suspense>
        <MainNav variant="bottom" isAuthenticated={isAuthenticated} />
      </Suspense>
    </>
  )
}
