import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-xl font-bold">코스를 찾을 수 없어요</h1>
      <p className="mt-2 text-muted-foreground">삭제됐거나, 신고로 가려진 코스일 수 있어요.</p>
      <Button render={<Link href="/" />} nativeButton={false} className="mt-6 h-11 px-5">
        다른 코스 보기
      </Button>
    </div>
  )
}
