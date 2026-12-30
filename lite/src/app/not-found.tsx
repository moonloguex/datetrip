import Link from "next/link"

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-xl font-bold">코스를 찾을 수 없어요</h1>
      <p className="mt-2 text-muted-foreground">삭제되었거나 주소가 잘못되었어요.</p>
      <Link href="/" className="btn btn-primary mt-6">
        다른 코스 보기
      </Link>
    </div>
  )
}
