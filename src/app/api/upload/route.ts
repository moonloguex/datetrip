import { del, put } from "@vercel/blob"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { userPhotoPrefix } from "@/lib/userPhotos"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: "로그인이 필요합니다" }, { status: 401 })
  }

  const formData = await req.formData()
  const file = formData.get("file") as File | null
  if (!file) {
    return NextResponse.json({ error: "파일이 없습니다" }, { status: 400 })
  }

  if (!file.type.startsWith("image/")) {
    return NextResponse.json({ error: "이미지 파일만 업로드할 수 있어요" }, { status: 400 })
  }
  if (file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ error: "5MB 이하 파일만 업로드할 수 있어요" }, { status: 400 })
  }

  const ext = file.name.split(".").pop() ?? "jpg"
  const path = `${userPhotoPrefix(session.user.id)}${Date.now()}.${ext}`
  // Blob은 URL만 알면 누구나 열 수 있다. userId + 업로드 시각만으로는 추측이 가능하므로
  // 비공개 코스의 사진 주소를 맞힐 수 없게 랜덤 suffix를 붙인다.
  const blob = await put(path, file, { access: "public", addRandomSuffix: true })

  // JWT 세션은 탈퇴한 뒤에도 다른 탭/기기에서 유효해 업로드가 통과될 수 있음.
  // 업로드 "후"에 확인해야 업로드 도중 탈퇴가 끝난 경우까지 잡힌다.
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { id: true },
  })
  if (!user) {
    await del(blob.url)
    return NextResponse.json({ error: "로그인이 필요합니다" }, { status: 401 })
  }

  return NextResponse.json({ url: blob.url })
}
