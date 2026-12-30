// public/photos에 담은 사진의 저작자 표시. CC BY 계열은 이용 조건으로 표시를 요구한다.
// public/photos에 사진을 추가하면 아래 목록에도 추가할 것. 출처는 phase-1 브랜치의 PHOTO-CREDITS.csv.

import { COMMONS_PHOTOS } from "./commonsPhotos"

export type PhotoCredit = {
  file: string
  subject: string
  author: string
  year: string | null
  license: string
  licenseUrl: string | null
  sourceUrl: string
}

const LOCAL_PHOTO_CREDITS: PhotoCredit[] = [
  {
    file: "/photos/gyeongbokgung.jpg",
    subject: "경복궁",
    author: "kallerna",
    year: "2022",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gwanghwamun_from_National_Museum_of_Korean_Contemporary_History.jpg",
  },
  {
    file: "/photos/gwanghwamun-square.jpg",
    subject: "광화문광장",
    author: "서울관광재단",
    year: "2024",
    license: "KOGL Type 1",
    licenseUrl: "https://www.kogl.or.kr/info/license.do?lCode=1",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nightview_of_the_Gwanghwamun_Square_2024.jpg",
  },
  {
    file: "/photos/suwon-hwahongmun.jpg",
    subject: "수원화성 화홍문",
    author: "Jpbarrass",
    year: "2009",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:2009-01-24_-_North_Side_of_Hwahongmun.JPG",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:2009-01-24_-_North_Side_of_Hwahongmun.JPG",
  },
  {
    file: "/photos/suwon-banghwasuryujeong.jpg",
    subject: "방화수류정",
    author: "Seungh",
    year: "2017",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:%EC%95%84%EB%A6%84%EB%8B%A4%EC%9A%B4_%EB%B0%A9%ED%99%94%EC%88%98%EB%A5%98%EC%A0%95.jpg",
  },
  {
    file: "/photos/incheon-chinatown.jpg",
    subject: "인천차이나타운",
    author: "Mobius6",
    year: "2023",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Chinatown,_incheon_20230430_002.jpg",
  },
  {
    file: "/photos/incheon-open-port-museum.jpg",
    subject: "인천개항박물관",
    author: "皓月旗",
    year: "2026",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:%EA%B5%AC%EC%9D%B8%EC%B2%9C%EC%9D%BC%EB%B3%B8%EC%A0%9C%EC%9D%BC%EC%9D%80%ED%96%89%EC%A7%80%EC%A0%902026.jpg",
  },
  {
    file: "/photos/olympic-park.jpg",
    subject: "나홀로나무",
    author: "Ziggymaster",
    year: "2003",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Autumn_Seoul_Olympic_Park.jpg",
  },
  {
    file: "/photos/national-museum-of-korea.jpg",
    subject: "국립중앙박물관 거울못",
    author: "Richard Mortel",
    year: "2018",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:National_Museum_of_Korea,_Seoul_(2)_(40236586235).jpg",
  },
  {
    file: "/photos/marronnier-park.jpg",
    subject: "마로니에공원",
    author: "서울연구원",
    year: "2020",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:%EB%A7%88%EB%A1%9C%EB%8B%88%EC%97%90%EA%B3%B5%EC%9B%90.jpg",
  },
]

export const PHOTO_CREDITS: PhotoCredit[] = [
  ...LOCAL_PHOTO_CREDITS,
  ...COMMONS_PHOTOS.map(({ originalUrl, blobUrl, title, ...credit }) => ({
    ...credit,
    file: blobUrl ?? originalUrl,
    subject: title,
  })),
]
