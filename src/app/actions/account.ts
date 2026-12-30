"use server"

import * as Sentry from "@sentry/nextjs"
import { revalidatePath } from "next/cache"
import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { validateNickname } from "@/lib/nickname"
import { isTermsRevisionEffective } from "@/lib/termsRevision"
import {
  copyPhotosAnonymously,
  deleteUserPhotos,
  discardPhotos,
  userPhotoPrefix,
} from "@/lib/userPhotos"
import { deleteUserKeepingPublicTrips, getPublicTripPhotoUrls } from "@/lib/withdrawal"

export type UpdateNicknameResult =
  | { ok: true; nickname: string }
  | { ok: false; error: string }

export async function updateNickname(
  input: string
): Promise<UpdateNicknameResult> {
  const session = await auth()
  if (!session?.user?.id) {
    return { ok: false, error: "로그인이 필요합니다" }
  }

  // 클라이언트 검증을 신뢰하지 않음. 서버에서 다시 검증.
  const validation = validateNickname(input)
  if (!validation.ok) {
    return { ok: false, error: validation.error }
  }

  const trimmed = input.trim()

  // 현재 닉네임과 동일하면 불필요한 update/unique 충돌 없이 조기 반환.
  const current = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { nickname: true },
  })
  if (current?.nickname === trimmed) {
    return { ok: true, nickname: trimmed }
  }

  try {
    await prisma.user.update({
      where: { id: session.user.id },
      data: { nickname: trimmed },
    })
    revalidatePath("/me")
    revalidatePath("/")
    return { ok: true, nickname: trimmed }
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "P2002"
    ) {
      return { ok: false, error: "이미 사용 중인 닉네임이에요" }
    }
    console.error("[updateNickname] error:", error)
    return { ok: false, error: "닉네임 수정에 실패했어요" }
  }
}

export type DeleteAccountResult =
  | { ok: true }
  | { ok: false; error: string }

export async function deleteAccount(options?: {
  keepPublicTrips?: boolean
}): Promise<DeleteAccountResult> {
  const session = await auth()
  if (!session?.user?.id) {
    return { ok: false, error: "로그인이 필요합니다" }
  }

  const userId = session.user.id
  // 서버 액션의 인자는 누구나 조작할 수 있는 입력. 정확히 true일 때만 남기고 나머지는 모두 삭제.
  const keepPublicTrips = options?.keepPublicTrips === true
  // 화면에서는 시행일 전에 고를 수 없음. 무시하고 진행하면 남기려던 코스까지 지워지므로 거절.
  if (keepPublicTrips && !isTermsRevisionEffective()) {
    return { ok: false, error: "코스 남기기는 아직 사용할 수 없어요" }
  }

  // 사진을 계정보다 먼저 지우는 이유: Blob과 DB는 한 트랜잭션으로 묶을 수 없음.
  // 계정을 먼저 지우면 사진 삭제가 실패했을 때 사용자가 다시 시도할 방법이 없어
  // 사진이 공개 URL로 계속 남는다. 이 순서면 계정이 남아 있어 재시도할 수 있다.
  let keptPhotos = new Map<string, string>()
  try {
    const keepUrls = keepPublicTrips
      ? await getPublicTripPhotoUrls(userId)
      : new Set<string>()
    const originals = await deleteUserPhotos(userId, { keepUrls })
    keptPhotos = await copyPhotosAnonymously(originals)
  } catch (error) {
    console.error("[deleteAccount] photo error:", error)
    Sentry.captureException(error)
    return {
      ok: false,
      error: "사진을 모두 처리하지 못해 탈퇴를 멈췄어요. 잠시 후 다시 시도해주세요.",
    }
  }

  try {
    if (keepPublicTrips) {
      await deleteUserKeepingPublicTrips(userId, keptPhotos)
    } else {
      // Account/Session/Trip/Like/Recommendation은 onDelete: Cascade로 함께 삭제됨.
      await prisma.user.delete({ where: { id: userId } })
    }
  } catch (error) {
    console.error("[deleteAccount] error:", error)
    await discardPhotos([...keptPhotos.values()])
    return { ok: false, error: "탈퇴 처리에 실패했어요" }
  }

  // 복사를 마친 원본과, 위의 단계 사이에 다른 탭에서 올린 사진을 정리.
  // 이후의 업로드는 /api/upload가 계정 존재 여부를 확인해 되돌린다.
  // 계정은 이미 지워졌으므로 실패해도 탈퇴는 성공. 수동으로 지울 수 있게 경로를 남긴다.
  try {
    await deleteUserPhotos(userId)
  } catch (error) {
    const prefix = userPhotoPrefix(userId)
    console.error("[deleteAccount] leftover photos:", prefix, error)
    Sentry.captureException(error, { extra: { prefix } })
  }

  revalidatePath("/")
  revalidatePath("/map")
  return { ok: true }
}
