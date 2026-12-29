// 원본이 404인 장소 사진 주소를 정리하는 1회용 스크립트.
//
// 배경: 시드에 적힌 외부 사진 주소 중 일부가 원본 서버에서 404를 돌려줘 코스 사진이 깨진다
// (2026-12-29에 운영 사이트의 이미지 경로로 확인).
//   - 그 장소를 실제로 찍은, 이용 조건이 확인된 사진이 있으면 public/photos의 사진으로 바꾼다.
//   - 없으면 null로 비운다. 다른 장소의 사진을 넣지 않기 위해서다.
//
// 안전장치:
//   - 기본은 미리 보기. --apply를 붙여야 DB를 수정한다.
//   - 아래 주소와 정확히 같은 imageUrl만 건드린다. 사용자가 올린 사진은 주소가 달라 대상이 아니다.
//   - prisma/migrations에 넣지 않은 이유: build가 migrate deploy를 실행하고 미리 보기 배포도
//     운영 DB를 쓰므로, PR을 여는 것만으로 운영 데이터가 바뀐다.
//
// 실행 (새 사진이 배포된 뒤에):
//   npx tsx scripts/fix-broken-place-images.ts           미리 보기
//   npx tsx scripts/fix-broken-place-images.ts --apply   적용

import { config } from "dotenv"
import { PrismaClient } from "@prisma/client"

config({ path: [".env.local", ".env"] })

const prisma = new PrismaClient()
const apply = process.argv.includes("--apply")

type BrokenPhoto = {
  url: string
  /** 이 장소에만 새 사진을 넣고, 같은 주소를 쓰던 다른 장소는 비운다 */
  replacement?: { placeName: string; imageUrl: string }
}

const BROKEN_PHOTOS: BrokenPhoto[] = [
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Banpo_Bridge_Moonlight_Rainbow_Fountain_02.jpg/960px-Banpo_Bridge_Moonlight_Rainbow_Fountain_02.jpg",
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Marronnier_Park%2C_Seoul.jpg/960px-Marronnier_Park%2C_Seoul.jpg",
    replacement: { placeName: "마로니에공원", imageUrl: "/photos/marronnier-park.jpg" },
  },
  {
    url: "https://search.pstatic.net/common/?src=https%3A%2F%2Fldb-phinf.pstatic.net%2F20210510_184%2F1620634845434rVrxW_JPEG%2FKakaoTalk_Photo_2021-05-10-10-40-45_001.jpeg",
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/Gansong_Museum.jpg/960px-Gansong_Museum.jpg",
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Incheon_Open_Port_Museum.jpg/960px-Incheon_Open_Port_Museum.jpg",
    replacement: { placeName: "인천개항박물관", imageUrl: "/photos/incheon-open-port-museum.jpg" },
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Incheon_Chinatown_2019.jpg/960px-Incheon_Chinatown_2019.jpg",
    replacement: { placeName: "인천차이나타운", imageUrl: "/photos/incheon-chinatown.jpg" },
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Korea-Suwon-Hwaseong-01.jpg/960px-Korea-Suwon-Hwaseong-01.jpg",
    replacement: { placeName: "수원화성", imageUrl: "/photos/suwon-banghwasuryujeong.jpg" },
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Hwahongmun_at_Hwaseong_Fortress%2C_Suwon.jpg/960px-Hwahongmun_at_Hwaseong_Fortress%2C_Suwon.jpg",
    replacement: { placeName: "수원화성 화홍문", imageUrl: "/photos/suwon-hwahongmun.jpg" },
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Seoul_Olympic_Park_20240929.jpg/960px-Seoul_Olympic_Park_20240929.jpg",
    replacement: { placeName: "올림픽공원", imageUrl: "/photos/olympic-park.jpg" },
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/National_Museum_of_Korea.jpg/960px-National_Museum_of_Korea.jpg",
    replacement: { placeName: "국립중앙박물관", imageUrl: "/photos/national-museum-of-korea.jpg" },
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/%EA%B2%BD%EB%B3%B5%EA%B6%81.jpg/960px-%EA%B2%BD%EB%B3%B5%EA%B6%81.jpg",
    replacement: { placeName: "경복궁", imageUrl: "/photos/gyeongbokgung.jpg" },
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/National_Folk_Museum_of_Korea.jpg/960px-National_Folk_Museum_of_Korea.jpg",
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Cheong_Wa_Dae_main_building.jpg/960px-Cheong_Wa_Dae_main_building.jpg",
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Seoul_Gwanghwamun_Square_20230401.jpg/960px-Seoul_Gwanghwamun_Square_20230401.jpg",
    replacement: { placeName: "광화문광장", imageUrl: "/photos/gwanghwamun-square.jpg" },
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Banpo_Hangang_Park_%28%EC%84%9C%EC%B4%88%EA%B5%AC_2020%29.jpg/960px-Banpo_Hangang_Park_%28%EC%84%9C%EC%B4%88%EA%B5%AC_2020%29.jpg",
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Sevit-do_Island_in_Seoul_Korea.jpg/960px-Sevit-do_Island_in_Seoul_Korea.jpg",
  },
  {
    url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Gyeongui_Line_Forest_Park_Seoul_Korea_2019.jpg/960px-Gyeongui_Line_Forest_Park_Seoul_Korea_2019.jpg",
  },
]

async function main() {
  let replaced = 0
  let cleared = 0

  for (const { url, replacement } of BROKEN_PHOTOS) {
    const places = await prisma.place.findMany({
      where: { imageUrl: url },
      select: { id: true, name: true, trip: { select: { title: true } } },
      orderBy: { order: "asc" },
    })

    for (const place of places) {
      const next = place.name === replacement?.placeName ? replacement.imageUrl : null
      console.log(`${place.trip.title} / ${place.name}: ${next ?? "사진 비움"}`)
      if (next) replaced++
      else cleared++
      if (apply) {
        await prisma.place.update({ where: { id: place.id }, data: { imageUrl: next } })
      }
    }
  }

  console.log(`\n새 사진 ${replaced}곳, 비움 ${cleared}곳`)
  console.log(apply ? "적용했습니다." : "미리 보기입니다. 적용하려면 --apply를 붙이세요.")
}

main()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
