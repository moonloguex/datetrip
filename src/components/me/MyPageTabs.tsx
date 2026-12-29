"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { MyTripCard } from "@/components/me/MyTripCard"
import type { MyTripCardData } from "@/lib/trips"

type Props = {
  myTrips: MyTripCardData[]
  likedTrips: MyTripCardData[]
}

export function MyPageTabs({ myTrips, likedTrips }: Props) {
  // 메뉴의 "저장한 코스"와 "나의 코스"가 같은 페이지의 다른 탭을 가리키므로 주소가 탭의 기준이다.
  const tab = useSearchParams().get("tab") === "liked" ? "liked" : "mine"
  const list = tab === "mine" ? myTrips : likedTrips

  // 목록은 이미 둘 다 받아왔다. router.replace는 서버를 다시 거치므로,
  // useSearchParams와 연동되는 replaceState로 주소만 바꾼다 (기록은 쌓지 않음).
  function setTab(next: "mine" | "liked") {
    window.history.replaceState(null, "", `/me?tab=${next}`)
  }

  return (
    <div id="courses" className="scroll-mt-20 space-y-4">
      <div className="flex gap-4 border-b">
        <button
          type="button"
          data-active={tab === "mine"}
          className="border-b-2 border-transparent px-1 pb-2 text-sm font-medium text-muted-foreground data-[active=true]:border-primary data-[active=true]:text-foreground"
          onClick={() => setTab("mine")}
        >
          내 코스 {myTrips.length}
        </button>
        <button
          type="button"
          data-active={tab === "liked"}
          className="border-b-2 border-transparent px-1 pb-2 text-sm font-medium text-muted-foreground data-[active=true]:border-primary data-[active=true]:text-foreground"
          onClick={() => setTab("liked")}
        >
          좋아요 {likedTrips.length}
        </button>
      </div>

      {list.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {list.map((t) => (
            <MyTripCard key={t.id} trip={t} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center gap-3 py-12 text-sm text-muted-foreground">
          {tab === "mine" ? (
            <>
              <p>아직 만든 코스가 없어요.</p>
              <Button
                render={<Link href="/trips/new" />}
                nativeButton={false}
                size="sm"
              >
                코스 만들기
              </Button>
            </>
          ) : (
            <>
              <p>아직 좋아요한 코스가 없어요.</p>
              <Button
                render={<Link href="/" />}
                nativeButton={false}
                variant="outline"
                size="sm"
              >
                코스 둘러보기
              </Button>
            </>
          )}
        </div>
      )}
    </div>
  )
}
