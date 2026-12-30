import { prisma } from "@/lib/prisma"
import { userPhotoPrefix } from "@/lib/userPhotos"

// 탈퇴자가 남긴 코스를 넘겨받는 일반 User 한 명. 로그인 수단(Account)이 없어 아무도 로그인할 수 없다.
//
// 원래 User 행을 비워서 남기지 않고 작성자를 바꾸는 이유:
//   - User 행을 완전히 지울 수 있고, 남은 코스끼리 같은 사람의 것인지도 알 수 없음
//   - 화면은 평소처럼 작성자 닉네임을 보여주면 되므로 탈퇴자용 분기가 필요 없음
// 닉네임 규칙이 공백을 허용하지 않아 다른 사용자가 이 이름을 쓸 수 없다.
const WITHDRAWN_USER = { id: "withdrawn-user", nickname: "탈퇴한 사용자" }

/** 공개 코스에 쓰인, 이 사용자가 올린 사진의 URL. */
export async function getPublicTripPhotoUrls(userId: string): Promise<Set<string>> {
  const places = await prisma.place.findMany({
    where: {
      trip: { authorId: userId, isPublic: true },
      imageUrl: { contains: `/${userPhotoPrefix(userId)}` },
    },
    select: { imageUrl: true },
  })
  return new Set(places.flatMap((place) => place.imageUrl ?? []))
}

/**
 * 공개 코스를 익명으로 남기고 계정을 지운다. 비공개 코스와 나머지 기록은 cascade로 삭제된다.
 * 한 트랜잭션이므로 실패하면 아무것도 바뀌지 않는다.
 *
 * @param photoUrls 원본 URL → 사용자 id가 없는 복사본 URL
 */
export async function deleteUserKeepingPublicTrips(
  userId: string,
  photoUrls: ReadonlyMap<string, string>,
): Promise<void> {
  const publicTrips = { authorId: userId, isPublic: true }

  await prisma.$transaction(
    async (tx) => {
      await tx.user.upsert({
        where: { id: WITHDRAWN_USER.id },
        create: WITHDRAWN_USER,
        update: {},
      })
      for (const [from, to] of photoUrls) {
        await tx.place.updateMany({
          where: { trip: publicTrips, imageUrl: from },
          data: { imageUrl: to },
        })
      }
      // 복사 대상이 아니었던 사진(이미 없는 파일, 탈퇴 도중 추가된 사진)은 곧 지워지므로
      // 깨진 이미지와 사용자 id가 남지 않게 비운다. null이면 폴백 카드가 표시됨.
      await tx.place.updateMany({
        where: {
          trip: publicTrips,
          imageUrl: { contains: `/${userPhotoPrefix(userId)}` },
        },
        data: { imageUrl: null },
      })
      await tx.trip.updateMany({
        where: publicTrips,
        data: { authorId: WITHDRAWN_USER.id },
      })
      await tx.user.delete({ where: { id: userId } })
    },
    // 사진 수만큼 UPDATE가 나가므로 기본 5초보다 넉넉하게.
    { timeout: 20_000 },
  )
}
