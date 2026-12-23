'use strict';
const icons={search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',bookmark:'<path d="M6 3h12v18l-6-4-6 4Z"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',back:'<path d="M20 12H4m6-6-6 6 6 6"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',share:'<path d="M12 16V3m-5 5 5-5 5 5M5 13v8h14v-8"/>'};
Object.assign(icons,{
  map:'<path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  camera:'<path d="M3 7h4l2-3h6l2 3h4v13H3z"/><circle cx="12" cy="13" r="4"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  reset:'<path d="M4 4v6h6M4 10a8 8 0 1 1 1 7"/>',
  external:'<path d="M6 18 18 6M7 6h11v11"/>'
});
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[n]||icons.arrow}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const recommended=[
  {
    "id": "recommended-seongsu",
    "title": "서울숲에서 붉은 벽돌 카페까지",
    "region": "성수",
    "tag": "감성 카페",
    "duration": "5시간",
    "image": "forest",
    "desc": "숲에서 숨을 고르고, 성수의 골목과 오래된 창고의 커피로 이어가는 오후.",
    "stops": [
      {
        "name": "서울숲",
        "kind": "산책 · 60분",
        "note": "서울숲역에서 시작해 나무 그늘을 따라 걸어요. 사진은 2013년에 촬영한 서울숲 모습입니다.",
        "location": {
          "id": "11331488",
          "name": "서울숲",
          "address": "서울 성동구 성수동1가 678-1",
          "x": 127.037617759165,
          "y": 37.5443222301513
        }
      },
      {
        "name": "할머니의레시피",
        "location": {
          "id": "27373628",
          "name": "할머니의레시피",
          "address": "서울 성동구 서울숲2길 44-12",
          "x": 127.04308654785041,
          "y": 37.54617281557421
        },
        "kind": "식사 · 60분",
        "note": "서울숲을 나와 서울숲길에서 쌈밥 정식을 먹어요. 점심과 저녁 사이 준비 시간을 확인하세요."
      },
      {
        "name": "서울숲카페거리",
        "kind": "골목 구경 · 40분",
        "note": "서울숲 북쪽의 서울숲길로 나와 작은 가게들을 구경해요. 특정 팝업 운영을 전제로 하지 않는 산책 구간입니다.",
        "location": {
          "id": "1780698606",
          "name": "서울숲카페거리",
          "address": "서울 성동구 성수동1가 668-11",
          "x": 127.043028992489,
          "y": 37.5464440372535
        }
      },
      {
        "name": "로우키",
        "location": {
          "id": "1302549042",
          "name": "로우키",
          "address": "서울 성동구 연무장3길 6",
          "x": 127.05157665819107,
          "y": 37.5441908183721
        },
        "kind": "카페 · 25분",
        "note": "연무장길로 넘어오면 로스터리에서 원두를 골라보세요. 대림창고까지 갈 때는 한 잔을 나눠도 좋아요."
      },
      {
        "name": "대림창고",
        "kind": "카페 · 60분",
        "note": "성수이로 78. 붉은 벽돌과 높은 천장이 인상적인 공간에서 쉬어가요. 방문 당일 운영과 대기는 매장 공식 채널에서 확인해주세요.",
        "location": {
          "id": "1128989913",
          "name": "성수동대림창고갤러리",
          "address": "서울 성동구 성수이로 78",
          "x": 127.05624815815919,
          "y": 37.54171994709006
        }
      }
    ],
    "legs": [
      {
        "mode": "도보",
        "minutes": "13"
      },
      {
        "mode": "도보",
        "minutes": "1"
      },
      {
        "mode": "도보",
        "minutes": "20"
      },
      {
        "mode": "도보",
        "minutes": "10"
      }
    ],
    "sources": [
      {
        "label": "Visit Seoul · 성수동 이야기",
        "url": "https://korean.visitseoul.net/editorspicks/Seongsu-dong/KONg9y9rs"
      },
      {
        "label": "한국관광공사 · 대림창고",
        "url": "https://access.visitkorea.or.kr/food/detail.do?cotId=db497b75-f1ce-47c1-a48c-20a8385e818b"
      },
      {
        "label": "대림창고 공식 인스타그램",
        "url": "https://www.instagram.com/daelimchanggo_gallery"
      },
      {
        "label": "사진 원본 · Christian Bolz",
        "url": "https://commons.wikimedia.org/wiki/File:Seoul_Forest_서울숲.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0/"
      },
      {
        "label": "서울숲",
        "url": "https://parks.seoul.go.kr/park/detailView.do?pIdx=5"
      },
      {
        "label": "대림창고",
        "url": "https://korean.visitseoul.net/restaurants/daelimchanggo/KOPf8jiyc"
      },
      {
        "label": "카카오맵 · 서울숲",
        "url": "https://place.map.kakao.com/11331488"
      },
      {
        "label": "카카오맵 · 서울숲카페거리",
        "url": "https://place.map.kakao.com/1780698606"
      },
      {
        "label": "카카오맵 · 성수동대림창고갤러리",
        "url": "https://place.map.kakao.com/1128989913"
      },
      {
        "label": "카카오맵 · 할머니의레시피",
        "url": "https://place.map.kakao.com/27373628"
      },
      {
        "label": "할머니의레시피 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=OHHZtgfztiGO"
      },
      {
        "label": "카카오맵 · 로우키",
        "url": "https://place.map.kakao.com/1302549042"
      },
      {
        "label": "로우키 · 매장 정보",
        "url": "https://www.ktriptips.com/kor/food/2900494"
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,726m, 44분. 식사와 카페 체류를 포함해 약 4시간 49분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진: Christian Bolz, 2013년 촬영. 크기 축소·JPEG 압축, CC BY-SA 4.0 적용. 촬영 시점과 현재 모습은 다를 수 있습니다."
  },
  {
    "id": "recommended-seochon",
    "title": "시장 한 입, 서촌의 느린 오르막",
    "region": "서촌",
    "tag": "가볍게 산책",
    "duration": "5시간",
    "image": "coffee",
    "desc": "통인시장의 먹거리에서 작은 미술관을 지나, 수성동계곡의 바위 풍경까지.",
    "stops": [
      {
        "name": "잘빠진메밀 서촌점",
        "location": {
          "id": "24869605",
          "name": "잘빠진메밀 서촌점",
          "address": "서울 종로구 자하문로11길 4",
          "x": 126.97098201026118,
          "y": 37.57966895174509
        },
        "kind": "식사 · 60분",
        "note": "메밀국수 한 그릇을 먹고 통인시장에서는 간식 위주로 둘러봐요."
      },
      {
        "name": "통인시장",
        "kind": "먹거리 · 50분",
        "note": "자하문로15길 18. 식사 뒤 가볍게 시장 골목을 구경해요. 도시락카페는 일반 점포와 운영일·시간이 다를 수 있어 방문 전 확인하세요. 사진은 2015년 통인시장 먹거리 모습입니다.",
        "location": {
          "id": "8128836",
          "name": "통인시장",
          "address": "서울 종로구 자하문로15길 18",
          "x": 126.96994796046572,
          "y": 37.580769707479256
        }
      },
      {
        "name": "종로구립 박노수미술관",
        "kind": "전시 · 50분",
        "note": "옥인1길 34. 주택과 정원이 어우러진 미술관을 천천히 둘러봐요. 전시 교체와 휴관 여부를 확인하고, 관람이 어렵다면 옥인길 산책으로 이어가세요.",
        "location": {
          "id": "21631695",
          "name": "종로구립 박노수미술관",
          "address": "서울 종로구 옥인1길 34",
          "x": 126.966783450397,
          "y": 37.5813184655898
        }
      },
      {
        "name": "수성동계곡",
        "kind": "산책 · 40분",
        "note": "옥인길을 따라 인왕산 아래 계곡으로 올라가요. 완만한 오르막이 있어 편한 신발을 추천해요. 비가 많이 온 날은 계곡 진입보다 주변 길 위주로 걸어요.",
        "location": {
          "id": "17990926",
          "name": "인왕산 수성동계곡",
          "address": "서울 종로구 옥인동 179-1",
          "x": 126.96290319667345,
          "y": 37.58224803630631
        }
      },
      {
        "name": "더숲초소책방",
        "location": {
          "id": "1693563906",
          "name": "더숲초소책방",
          "address": "서울 종로구 인왕산로 172",
          "x": 126.96426791974277,
          "y": 37.58594883643918
        },
        "kind": "카페 · 40분",
        "note": "수성동계곡에서 인왕산로를 더 올라 책과 커피를 즐겨요. 경사가 있어 편한 신발이 좋아요."
      }
    ],
    "legs": [
      {
        "mode": "도보",
        "minutes": "4"
      },
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "9"
      },
      {
        "mode": "도보",
        "minutes": "15"
      }
    ],
    "sources": [
      {
        "label": "한국관광공사 · 서촌 골목 여행",
        "url": "https://korean.visitkorea.or.kr/detail/rem_detail.do?cotid=80e9ac2b-c4c8-473e-bd6d-6695e4411c23"
      },
      {
        "label": "서울시 · 통인시장에서 수성동계곡까지",
        "url": "https://mediahub.seoul.go.kr/archives/1195576"
      },
      {
        "label": "사진 원본 · Luvepoli",
        "url": "https://commons.wikimedia.org/wiki/File:Lunch_cafe_in_Tongin_Market.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0/"
      },
      {
        "label": "박노수미술관",
        "url": "https://www.jfac.or.kr/site/main/content/parkns01"
      },
      {
        "label": "카카오맵 · 통인시장",
        "url": "https://place.map.kakao.com/8128836"
      },
      {
        "label": "카카오맵 · 종로구립 박노수미술관",
        "url": "https://place.map.kakao.com/21631695"
      },
      {
        "label": "카카오맵 · 인왕산 수성동계곡",
        "url": "https://place.map.kakao.com/17990926"
      },
      {
        "label": "카카오맵 · 잘빠진메밀 서촌점",
        "url": "https://place.map.kakao.com/24869605"
      },
      {
        "label": "잘빠진메밀 서촌점 · 매장 정보",
        "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=60129"
      },
      {
        "label": "카카오맵 · 더숲초소책방",
        "url": "https://place.map.kakao.com/1693563906"
      },
      {
        "label": "더숲초소책방 · 매장 정보",
        "url": "https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=ceb18d67-0bbb-4cc1-b383-ad8c2433a319"
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,728m, 35분. 식사와 카페 체류를 포함해 약 4시간 35분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진: Luvepoli, 2015년 촬영. 크기 축소·JPEG 압축, CC BY-SA 4.0 적용. 촬영 시점과 현재 모습은 다를 수 있습니다."
  },
  {
    "id": "recommended-jeongdong",
    "title": "궁궐과 돌담, 그림이 있는 정동",
    "region": "정동",
    "tag": "문화 한 조각",
    "duration": "6시간",
    "image": "forest",
    "desc": "덕수궁의 고요한 마당을 거쳐 돌담길과 미술관으로 이어지는 도심 속 문화 산책.",
    "stops": [
      {
        "name": "덕수정",
        "location": {
          "id": "10325577",
          "name": "덕수정",
          "address": "서울 중구 정동길 41",
          "x": 126.972540313337,
          "y": 37.565884101522
        },
        "kind": "식사 · 60분",
        "note": "정동길에서 매콤한 오징어볶음으로 점심을 먹고 덕수궁으로 가요."
      },
      {
        "name": "덕수궁",
        "kind": "궁궐 산책 · 80분",
        "note": "시청역에서 만나 대한문으로 들어가요. 궁궐 마당과 건축을 둘러본 뒤 대한문으로 나와 돌담길로 향합니다. 입장·휴궁 정보는 공식 안내를 확인하세요. 사진은 2024년 4월 모습입니다.",
        "location": {
          "id": "10305191",
          "name": "덕수궁",
          "address": "서울 중구 세종대로 99",
          "x": 126.974894754989,
          "y": 37.5655638710672
        }
      },
      {
        "name": "덕수궁 돌담길",
        "kind": "산책 · 30분",
        "note": "대한문에서 정동길 방향으로 돌담을 따라 걸어요. 인물 사진을 찍을 때는 보행 동선을 비워두고, 잠시 멈춰 건물과 나무를 함께 담아보세요.",
        "location": {
          "id": "23209304",
          "name": "덕수궁돌담길",
          "address": "서울 중구 세종대로 지하 101",
          "x": 126.975664628917,
          "y": 37.564976582796
        }
      },
      {
        "name": "서울시립미술관 서소문본관",
        "kind": "전시 · 80분",
        "note": "덕수궁길 61. 관심 있는 전시 한두 개를 골라 여유롭게 관람해요. 일반적으로 월요일은 휴관이며 공휴일 예외가 있습니다. 전시별 요금·예약 여부는 공식 페이지를 확인하세요.",
        "location": {
          "id": "10507051",
          "name": "서울시립미술관 서소문본관",
          "address": "서울 중구 덕수궁길 61",
          "x": 126.9736988634857,
          "y": 37.56410579887691
        }
      },
      {
        "name": "커피앤시가렛",
        "location": {
          "id": "1198183678",
          "name": "커피앤시가렛",
          "address": "서울 중구 서소문로 116",
          "x": 126.97408981511032,
          "y": 37.5627823216139
        },
        "kind": "카페 · 40분",
        "note": "미술관을 나온 뒤 유원빌딩 17층에서 도심을 내려다보며 커피로 마무리해요."
      }
    ],
    "legs": [
      {
        "mode": "도보",
        "minutes": "11"
      },
      {
        "mode": "도보",
        "minutes": "3"
      },
      {
        "mode": "도보",
        "minutes": "10"
      },
      {
        "mode": "도보",
        "minutes": "7"
      }
    ],
    "sources": [
      {
        "label": "서울시 · 정동 역사 산책",
        "url": "https://mediahub.seoul.go.kr/archives/1229139"
      },
      {
        "label": "덕수궁 공식 안내",
        "url": "https://royal.khs.go.kr/ROYAL/contents/menuInfo-dsg.do?grpCode=dsg"
      },
      {
        "label": "서소문본관",
        "url": "https://sema.seoul.go.kr/kr/visit/seosomun"
      },
      {
        "label": "사진 원본 · Mobius6",
        "url": "https://commons.wikimedia.org/wiki/File:Deoksugung_Palace_20240409_001.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY 4.0",
        "url": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "label": "카카오맵 · 덕수궁",
        "url": "https://place.map.kakao.com/10305191"
      },
      {
        "label": "카카오맵 · 덕수궁돌담길",
        "url": "https://place.map.kakao.com/23209304"
      },
      {
        "label": "카카오맵 · 서울시립미술관 서소문본관",
        "url": "https://place.map.kakao.com/10507051"
      },
      {
        "label": "카카오맵 · 덕수정",
        "url": "https://place.map.kakao.com/10325577"
      },
      {
        "label": "덕수정 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=ynFnW1GEpEBA"
      },
      {
        "label": "카카오맵 · 커피앤시가렛",
        "url": "https://place.map.kakao.com/1198183678"
      },
      {
        "label": "커피앤시가렛 · 매장 정보",
        "url": "https://www.coffeeandcigarettes.kr/"
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,871m, 31분. 식사와 카페 체류를 포함해 약 5시간 21분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진: Mobius6, 2024년 촬영. 크기 축소·JPEG 압축, CC BY 4.0 적용. 촬영 시점과 현재 모습은 다를 수 있습니다."
  },
  {
    "id": "recommended-palace",
    "title": "궁궐의 지붕과 광장의 하늘",
    "region": "광화문",
    "tag": "문화 한 조각",
    "duration": "5시간",
    "image": "coffee",
    "desc": "경복궁 처마 밑에서 시작해 왕실의 물건을 보고, 광장에 서서 북악산을 돌아봐요.",
    "stops": [
      {
        "name": "토속촌삼계탕",
        "location": {
          "id": "26545925",
          "name": "토속촌삼계탕",
          "address": "서울 종로구 자하문로5길 5",
          "x": 126.971494461387,
          "y": 37.5777229294346
        },
        "kind": "식사 · 60분",
        "note": "뜨끈한 삼계탕으로 든든하게 시작해요. 점심 대기 줄이 길면 경복궁 입장 시간을 먼저 살펴보세요."
      },
      {
        "name": "경복궁",
        "kind": "궁궐 · 70분",
        "note": "화요일 정기 휴궁과 매표 마감 시간을 먼저 확인하세요. 근정전 앞마당에서 지붕의 선을 따라가 봐요.",
        "location": {
          "id": "18619553",
          "name": "경복궁",
          "address": "서울 종로구 사직로 161",
          "x": 126.97689786832184,
          "y": 37.577613288258206
        }
      },
      {
        "name": "국립고궁박물관",
        "kind": "전시 · 50분",
        "note": "궁궐에서 본 장식이 전시실의 어떤 유물에 남아 있는지 찾아봐요.",
        "location": {
          "id": "8214304",
          "name": "국립고궁박물관",
          "address": "서울 종로구 효자로 12",
          "x": 126.97483446000231,
          "y": 37.57656320804203
        }
      },
      {
        "name": "광화문광장",
        "kind": "산책 · 25분",
        "note": "광화문을 등지고 걷다 세종대왕상 근처에서 뒤를 돌아보세요.",
        "location": {
          "id": "8193961",
          "name": "광화문광장",
          "address": "서울 종로구 세종로 1-68",
          "x": 126.97691639601517,
          "y": 37.572602860810186
        }
      },
      {
        "name": "테라로사 광화문점",
        "location": {
          "id": "24725284",
          "name": "테라로사 광화문점",
          "address": "서울 종로구 종로1길 50",
          "x": 126.97982728286621,
          "y": 37.57482524736088
        },
        "kind": "카페 · 40분",
        "note": "광장 산책 뒤 더케이트윈타워 B동에서 오늘의 커피를 골라보세요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,144m, 37분. 식사와 카페 체류를 포함해 약 4시간 42분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 경복궁 광화문의 과거 모습입니다. kallerna · 2022 · 축소 및 JPEG 압축 · CC BY-SA 4.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "12"
      },
      {
        "mode": "도보",
        "minutes": "5"
      },
      {
        "mode": "도보",
        "minutes": "11"
      },
      {
        "mode": "도보",
        "minutes": "9"
      }
    ],
    "sources": [
      {
        "label": "궁궐 관람시간",
        "url": "https://royal.khs.go.kr/ROYAL/contents/R702000000.do?grpCode=dsg"
      },
      {
        "label": "국립고궁박물관",
        "url": "https://www.gogung.go.kr/gogung/main/main.do"
      },
      {
        "label": "카카오맵 · 경복궁",
        "url": "https://place.map.kakao.com/18619553"
      },
      {
        "label": "카카오맵 · 국립고궁박물관",
        "url": "https://place.map.kakao.com/8214304"
      },
      {
        "label": "카카오맵 · 광화문광장",
        "url": "https://place.map.kakao.com/8193961"
      },
      {
        "label": "사진 원본 · kallerna",
        "url": "https://commons.wikimedia.org/wiki/File:Gwanghwamun_from_National_Museum_of_Korean_Contemporary_History.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      {
        "label": "카카오맵 · 토속촌삼계탕",
        "url": "https://place.map.kakao.com/26545925"
      },
      {
        "label": "토속촌삼계탕 · 매장 정보",
        "url": "https://korean.visitseoul.net/restaurants/TosokchonSamgyetang/KOPywjsmm"
      },
      {
        "label": "카카오맵 · 테라로사 광화문점",
        "url": "https://place.map.kakao.com/24725284"
      },
      {
        "label": "테라로사 광화문점 · 매장 정보",
        "url": "https://and.terarosa.com/store/2/detail"
      }
    ]
  },
  {
    "id": "recommended-songdo",
    "title": "송도 수로를 따라 만나는 곡선",
    "region": "인천 송도",
    "tag": "가볍게 산책",
    "duration": "4시간",
    "image": "water",
    "desc": "빌딩이 비치는 물길과 도시의 옛 사진, 물 위에 뜬 듯한 트라이보울을 이어요.",
    "stops": [
      {
        "name": "경복궁 송도한옥마을점",
        "location": {
          "id": "26354443",
          "name": "경복궁 송도한옥마을점",
          "address": "인천 연수구 테크노파크로 180",
          "x": 126.63886487344135,
          "y": 37.39088421513732
        },
        "kind": "식사 · 60분",
        "note": "한옥마을에서 숯불갈비를 곁들인 식사를 즐겨요. 주말에는 예약 가능 여부를 확인하세요."
      },
      {
        "name": "송도센트럴파크",
        "kind": "산책 · 45분",
        "note": "센트럴파크역 쪽 수변에서 출발해 물에 비친 건물을 담아보세요.",
        "location": {
          "id": "13577707",
          "name": "송도센트럴파크",
          "address": "인천 연수구 송도동 24-5",
          "x": 126.63862968940775,
          "y": 37.393063959939425
        }
      },
      {
        "name": "인천도시역사관",
        "kind": "전시 · 45분",
        "note": "인천의 옛 지도와 지금 걸어온 송도의 모습을 비교해요. 휴관일을 확인하세요.",
        "location": {
          "id": "11682003",
          "name": "인천도시역사관",
          "address": "인천 연수구 인천타워대로 238",
          "x": 126.635951120095,
          "y": 37.3928124690851
        }
      },
      {
        "name": "트라이보울",
        "kind": "건축 · 20분",
        "note": "수변 보행로에서 굽이치는 외관을 감상해요. 내부는 공연과 행사 일정에 따라 열립니다.",
        "location": {
          "id": "14493497",
          "name": "트라이보울",
          "address": "인천 연수구 인천타워대로 250",
          "x": 126.635009329215,
          "y": 37.3942043410562
        }
      },
      {
        "name": "기노스코 송도점",
        "location": {
          "id": "1748484967",
          "name": "기노스코 송도점",
          "address": "인천 연수구 아트센터대로 203",
          "x": 126.63161916645609,
          "y": 37.39535974451107
        },
        "kind": "카페 · 40분",
        "note": "수변을 따라 아트센터대로 쪽으로 걸어가 로스터리 커피로 마무리해요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,670m, 28분. 식사와 카페 체류를 포함해 약 3시간 58분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 송도센트럴파크의 과거 모습입니다. José Carioca · 2021 · 축소 및 JPEG 압축 · CC BY-SA 4.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "5"
      },
      {
        "mode": "도보",
        "minutes": "9"
      }
    ],
    "sources": [
      {
        "label": "인천도시역사관",
        "url": "https://www.incheon.go.kr/museum/MU050102"
      },
      {
        "label": "트라이보울",
        "url": "https://itour.incheon.go.kr/ssst/ssst/detail.do?cotId=ITD21122911025744486"
      },
      {
        "label": "카카오맵 · 송도센트럴파크",
        "url": "https://place.map.kakao.com/13577707"
      },
      {
        "label": "카카오맵 · 인천도시역사관",
        "url": "https://place.map.kakao.com/11682003"
      },
      {
        "label": "카카오맵 · 트라이보울",
        "url": "https://place.map.kakao.com/14493497"
      },
      {
        "label": "사진 원본 · José Carioca",
        "url": "https://commons.wikimedia.org/wiki/File:Songdo_Central_Park_in_2021.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      {
        "label": "카카오맵 · 경복궁 송도한옥마을점",
        "url": "https://place.map.kakao.com/26354443"
      },
      {
        "label": "경복궁 송도한옥마을점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=ter8ei8gfwIu"
      },
      {
        "label": "카카오맵 · 기노스코 송도점",
        "url": "https://place.map.kakao.com/1748484967"
      },
      {
        "label": "기노스코 송도점 · 매장 정보",
        "url": "https://access.visitkorea.or.kr/food/detail.do?cotId=152587a7-a127-4610-bd4a-90ad5cb39f9c"
      }
    ]
  },
  {
    "id": "recommended-jamsil",
    "title": "석촌호수 두 빛깔 산책",
    "region": "잠실",
    "tag": "가볍게 산책",
    "duration": "4시간",
    "image": "water",
    "desc": "높은 탑이 비치는 동호에서 공연장을 지나 놀이기구가 보이는 서호로 건너가요.",
    "stops": [
      {
        "name": "피제리아라고",
        "location": {
          "id": "85237296",
          "name": "피제리아라고",
          "address": "서울 송파구 백제고분로41길 39",
          "x": 127.105881469302,
          "y": 37.5089479723871
        },
        "kind": "식사 · 60분",
        "note": "화덕 피자를 나눠 먹고 송리단길에서 동호 쪽으로 걸어가요."
      },
      {
        "name": "석촌호수 동호",
        "kind": "산책 · 30분",
        "note": "동호 물가에서 롯데월드타워가 한눈에 들어오는 지점을 찾아봐요.",
        "location": {
          "id": "27212955",
          "name": "석촌호수 동호",
          "address": "서울 송파구 신천동 32",
          "x": 127.105899949393,
          "y": 37.5116212351376
        }
      },
      {
        "name": "서울놀이마당",
        "kind": "쉼 · 15분",
        "note": "공연이 없는 날에는 놀이마당 바깥에서 잠깐 쉬어요. 관람하려면 편성표를 먼저 확인하세요.",
        "location": {
          "id": "7942060",
          "name": "서울놀이마당",
          "address": "서울 송파구 잠실로 124",
          "x": 127.098201204291,
          "y": 37.5093789801021
        }
      },
      {
        "name": "석촌호수 서호",
        "kind": "산책 · 30분",
        "note": "놀이공원 쪽 호숫가를 따라 걸으며 물 건너 풍경을 담아보세요.",
        "location": {
          "id": "7947003",
          "name": "석촌호수 서호",
          "address": "서울 송파구 잠실동 47",
          "x": 127.099112837006,
          "y": 37.5076807262772
        }
      },
      {
        "name": "카페이클립스",
        "location": {
          "id": "235831720",
          "name": "카페이클립스",
          "address": "서울 송파구 송파대로49길 52",
          "x": 127.09897855784652,
          "y": 37.50620319113905
        },
        "kind": "카페 · 40분",
        "note": "서호 건너편 2층에서 호수 쪽을 바라보며 디저트를 나눠요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,490m, 43분. 식사와 카페 체류를 포함해 약 3시간 38분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진 · 석촌호수 동호 · Christophe95 (2018) · CC BY-SA 4.0 · 크기 축소 및 JPEG 압축.",
    "legs": [
      {
        "mode": "도보",
        "minutes": "8"
      },
      {
        "mode": "도보",
        "minutes": "19"
      },
      {
        "mode": "도보",
        "minutes": "9"
      },
      {
        "mode": "도보",
        "minutes": "7"
      }
    ],
    "sources": [
      {
        "label": "석촌호수",
        "url": "https://www.songpa.go.kr/culture/detailInfo.do?key=3822&resrceCd=TR0147-1000053&sc1=TR0147"
      },
      {
        "label": "서울놀이마당",
        "url": "https://www.songpa.go.kr/culture/detailInfo.do?key=3799&resrceCd=CT0161-1082798&sc1=CT0153"
      },
      {
        "label": "카카오맵 · 석촌호수 동호",
        "url": "https://place.map.kakao.com/27212955"
      },
      {
        "label": "카카오맵 · 서울놀이마당",
        "url": "https://place.map.kakao.com/7942060"
      },
      {
        "label": "카카오맵 · 석촌호수 서호",
        "url": "https://place.map.kakao.com/7947003"
      },
      {
        "label": "카카오맵 · 피제리아라고",
        "url": "https://place.map.kakao.com/85237296"
      },
      {
        "label": "피제리아라고 · 매장 정보",
        "url": "https://www.esquirekorea.co.kr/eee/1339"
      },
      {
        "label": "카카오맵 · 카페이클립스",
        "url": "https://place.map.kakao.com/235831720"
      },
      {
        "label": "카페이클립스 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=xsz15Yw9CGAt"
      },
      {
        "label": "사진 원본 · Christophe95",
        "url": "https://commons.wikimedia.org/wiki/File:Seokchon_Lake.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    ]
  },
  {
    "id": "recommended-suwon",
    "title": "행궁에서 용연까지, 수원의 오후",
    "region": "수원",
    "tag": "문화 한 조각",
    "duration": "5시간",
    "image": "coffee",
    "desc": "행궁의 넓은 마당부터 물길을 내준 성곽과 정자까지 걸어요.",
    "stops": [
      {
        "name": "수원만두",
        "location": {
          "id": "7970465",
          "name": "수원만두",
          "address": "경기 수원시 팔달구 창룡대로8번길 6",
          "x": 127.0174555436597,
          "y": 37.28152659783932
        },
        "kind": "식사 · 60분",
        "note": "행궁에 들어가기 전 군만두와 찐만두의 식감을 비교해 봐요."
      },
      {
        "name": "화성행궁",
        "kind": "궁궐 · 65분",
        "note": "행궁 매표와 입장 마감 시간을 확인하고 봉수당 일대를 둘러봐요.",
        "location": {
          "id": "8175657",
          "name": "화성행궁",
          "address": "경기 수원시 팔달구 정조로 825",
          "x": 127.014041185109,
          "y": 37.2819144990562
        }
      },
      {
        "name": "콜링우드",
        "location": {
          "id": "2142052852",
          "name": "콜링우드",
          "address": "경기 수원시 팔달구 정조로 888",
          "x": 127.01535822357485,
          "y": 37.28732867895965
        },
        "kind": "카페 · 40분",
        "note": "화홍문으로 가는 길에 케이크와 커피를 나눠요. 케이크 종류는 계절에 따라 달라져요."
      },
      {
        "name": "수원화성 화홍문",
        "kind": "성곽 · 20분",
        "note": "수원천 쪽으로 내려가 물이 흐르는 홍예의 개수를 세어보세요.",
        "location": {
          "id": "11387143",
          "name": "수원화성 화홍문",
          "address": "경기 수원시 팔달구 북수동 9000-1",
          "x": 127.01762609024438,
          "y": 37.28754551327953
        }
      },
      {
        "name": "방화수류정",
        "kind": "전망 · 35분",
        "note": "바깥에서 정자를 감상한 뒤 용연 가장자리를 돌아보세요. 돌계단이 젖었을 때는 호숫가에서 바라봐요.",
        "location": {
          "id": "25049860",
          "name": "방화수류정",
          "address": "경기 수원시 팔달구 화성성곽길 233",
          "x": 127.01813356571698,
          "y": 37.28757246777094
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,681m, 29분. 식사와 카페 체류를 포함해 약 4시간 9분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 화성행궁의 과거 모습입니다. 잉여빵 · 2011 · 축소 및 JPEG 압축 · CC BY-SA 3.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "14"
      },
      {
        "mode": "도보",
        "minutes": "5"
      },
      {
        "mode": "도보",
        "minutes": "3"
      }
    ],
    "sources": [
      {
        "label": "수원화성 관람 안내",
        "url": "https://www.swcf.or.kr/?p=65"
      },
      {
        "label": "카카오맵 · 화성행궁",
        "url": "https://place.map.kakao.com/8175657"
      },
      {
        "label": "카카오맵 · 수원화성 화홍문",
        "url": "https://place.map.kakao.com/11387143"
      },
      {
        "label": "카카오맵 · 방화수류정",
        "url": "https://place.map.kakao.com/25049860"
      },
      {
        "label": "사진 원본 · 잉여빵",
        "url": "https://commons.wikimedia.org/wiki/File:%ED%99%94%EC%84%B1%ED%96%89%EA%B6%81_%ED%8C%94%EB%8B%AC%EC%82%B0%EC%97%90%EC%84%9C.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 3.0",
        "url": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      {
        "label": "카카오맵 · 수원만두",
        "url": "https://place.map.kakao.com/7970465"
      },
      {
        "label": "수원만두 · 매장 정보",
        "url": "https://www.ktriptips.com/kor/food/2867652"
      },
      {
        "label": "카카오맵 · 콜링우드",
        "url": "https://place.map.kakao.com/2142052852"
      },
      {
        "label": "콜링우드 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=ay7mnHCsXtWJ"
      }
    ]
  },
  {
    "id": "recommended-anguk",
    "title": "안국에서 듣는 옛 서울",
    "region": "안국",
    "tag": "문화 한 조각",
    "duration": "5시간",
    "image": "coffee",
    "desc": "창덕궁의 뜰, 민요 한 소절, 운현궁의 작은 마당을 차례로 만나요.",
    "stops": [
      {
        "name": "창덕궁",
        "kind": "궁궐 · 70분",
        "note": "인정전 일대를 중심으로 걸어요. 월요일 휴궁을 확인하고 별도 관람인 후원은 시간에 포함하지 마세요.",
        "location": {
          "id": "10771162",
          "name": "창덕궁",
          "address": "서울 종로구 율곡로 99",
          "x": 126.99099980677127,
          "y": 37.57964694739535
        }
      },
      {
        "name": "서울우리소리박물관",
        "kind": "감상 · 35분",
        "note": "소리 자료 중 서로의 고향에 가까운 지역의 노래를 골라 들어요.",
        "location": {
          "id": "1811870430",
          "name": "서울우리소리박물관",
          "address": "서울 종로구 율곡로 96",
          "x": 126.98961899281221,
          "y": 37.57714207035938
        }
      },
      {
        "name": "운현궁",
        "kind": "고택 · 30분",
        "note": "대문 안쪽에서 마당마다 다른 집의 규모를 살펴보세요. 입장 마감 전에 도착하세요.",
        "location": {
          "id": "8465462",
          "name": "운현궁",
          "address": "서울 종로구 삼일대로 464",
          "x": 126.987085596535,
          "y": 37.576226410093
        }
      },
      {
        "name": "깡통만두",
        "location": {
          "id": "19158798",
          "name": "깡통만두",
          "address": "서울 종로구 북촌로2길 5-6",
          "x": 126.986084505317,
          "y": 37.5781652360883
        },
        "kind": "식사 · 60분",
        "note": "운현궁을 나온 뒤 만두와 비빔국수를 나눠요. 점심과 저녁 사이 준비 시간을 확인하세요."
      },
      {
        "name": "어니언 안국",
        "location": {
          "id": "853028118",
          "name": "어니언 안국",
          "address": "서울 종로구 계동길 5",
          "x": 126.98657365849033,
          "y": 37.57763190416756
        },
        "kind": "카페 · 40분",
        "note": "계동길 한옥에서 빵과 커피를 골라요. 주말엔 자리 대기를 예상해 주세요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,599m, 26분. 식사와 카페 체류를 포함해 약 4시간 21분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 창덕궁의 과거 모습입니다. Jordan Wooley · 2008 · 축소 및 JPEG 압축 · CC BY-SA 2.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "9"
      },
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "3"
      }
    ],
    "sources": [
      {
        "label": "궁궐 관람시간",
        "url": "https://royal.khs.go.kr/ROYAL/contents/R702000000.do?grpCode=dsg"
      },
      {
        "label": "서울우리소리박물관",
        "url": "https://museum.seoul.go.kr/sekm/front/use/see.do?locale=KO"
      },
      {
        "label": "운현궁",
        "url": "https://www.unhyeongung.or.kr/"
      },
      {
        "label": "카카오맵 · 창덕궁",
        "url": "https://place.map.kakao.com/10771162"
      },
      {
        "label": "카카오맵 · 서울우리소리박물관",
        "url": "https://place.map.kakao.com/1811870430"
      },
      {
        "label": "카카오맵 · 운현궁",
        "url": "https://place.map.kakao.com/8465462"
      },
      {
        "label": "사진 원본 · Jordan Wooley",
        "url": "https://commons.wikimedia.org/wiki/File:Changdeokgung-Injeongjeon.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 2.0",
        "url": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      {
        "label": "카카오맵 · 깡통만두",
        "url": "https://place.map.kakao.com/19158798"
      },
      {
        "label": "깡통만두 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=Te0e56ZL6lxA"
      },
      {
        "label": "카카오맵 · 어니언 안국",
        "url": "https://place.map.kakao.com/853028118"
      },
      {
        "label": "어니언 안국 · 매장 정보",
        "url": "https://english.visitkorea.or.kr/svc/whereToGo/locIntrdn/rgnContentsView.do?vcontsId=191156"
      }
    ]
  },
  {
    "id": "recommended-incheon",
    "title": "차이나타운 한 그릇의 역사",
    "region": "인천 개항장",
    "tag": "문화 한 조각",
    "duration": "5시간",
    "image": "coffee",
    "desc": "인천역 앞 붉은 패루에서 공화춘의 옛 건물과 개항장 거리로 이어져요.",
    "stops": [
      {
        "name": "인천차이나타운",
        "kind": "먹거리 · 55분",
        "note": "패루에서 골목을 구경하며 신승반점 본점으로 걸어가요. 주말 대기는 별도예요.",
        "location": {
          "id": "12706268",
          "name": "인천차이나타운",
          "address": "인천 제물포구 북성동2가 14",
          "x": 126.61793637378366,
          "y": 37.475603588181436
        }
      },
      {
        "name": "신승반점 본점",
        "location": {
          "id": "9175466",
          "name": "신승반점 본점",
          "address": "인천 제물포구 차이나타운로44번길 31-3",
          "x": 126.617805923634,
          "y": 37.4754680156144
        },
        "kind": "식사 · 60분",
        "note": "박물관에 가기 전 유니짜장 한 그릇을 맛봐요. 본점 대기 시간을 먼저 확인하세요."
      },
      {
        "name": "짜장면박물관",
        "kind": "전시 · 35분",
        "note": "짜장면이 어떻게 바뀌어 왔는지 옛 식당 건물 안에서 살펴봐요.",
        "location": {
          "id": "19529404",
          "name": "짜장면박물관",
          "address": "인천 제물포구 차이나타운로 56-14",
          "x": 126.618188998904,
          "y": 37.4748349467982
        }
      },
      {
        "name": "카페아키라",
        "location": {
          "id": "467531375",
          "name": "카페아키라",
          "address": "인천 제물포구 차이나타운로44번길 16-24",
          "x": 126.61875390167974,
          "y": 37.476239635057894
        },
        "kind": "카페 · 40분",
        "note": "차이나타운 골목 안에서 커피를 마시고 개항장으로 계속 걸어요."
      },
      {
        "name": "인천개항박물관",
        "kind": "전시 · 40분",
        "note": "옛 은행 건물에서 인천항의 변화를 따라가요. 두 박물관의 휴관일과 통합권 여부를 확인하세요.",
        "location": {
          "id": "12960848",
          "name": "인천개항박물관",
          "address": "인천 제물포구 신포로23번길 89",
          "x": 126.620584468426,
          "y": 37.4732857266212
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 849m, 17분. 식사와 카페 체류를 포함해 약 4시간 7분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 인천차이나타운의 과거 모습입니다. Mobius6 · 2023 · 축소 및 JPEG 압축 · CC BY-SA 4.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "1"
      },
      {
        "mode": "도보",
        "minutes": "3"
      },
      {
        "mode": "도보",
        "minutes": "4"
      },
      {
        "mode": "도보",
        "minutes": "9"
      }
    ],
    "sources": [
      {
        "label": "짜장면박물관",
        "url": "https://www.jcf.or.kr/main/space/museum4.jsp"
      },
      {
        "label": "인천개항박물관",
        "url": "https://www.jcf.or.kr/main/space/museum2.jsp"
      },
      {
        "label": "카카오맵 · 인천차이나타운",
        "url": "https://place.map.kakao.com/12706268"
      },
      {
        "label": "카카오맵 · 짜장면박물관",
        "url": "https://place.map.kakao.com/19529404"
      },
      {
        "label": "카카오맵 · 인천개항박물관",
        "url": "https://place.map.kakao.com/12960848"
      },
      {
        "label": "사진 원본 · Mobius6",
        "url": "https://commons.wikimedia.org/wiki/File:Chinatown,_incheon_20230430_002.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      {
        "label": "카카오맵 · 신승반점 본점",
        "url": "https://place.map.kakao.com/9175466"
      },
      {
        "label": "신승반점 본점 · 매장 정보",
        "url": "https://ss-chinese.com/layout/res/home.php?go=store.view&mid=40&num=3"
      },
      {
        "label": "카카오맵 · 카페아키라",
        "url": "https://place.map.kakao.com/467531375"
      },
      {
        "label": "카페아키라 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=wsXgcF5C722x"
      }
    ]
  },
  {
    "id": "recommended-ddp",
    "title": "은빛 DDP 옆 성곽의 흔적",
    "region": "동대문",
    "tag": "가볍게 산책",
    "duration": "4시간",
    "image": "forest",
    "desc": "곡면을 따라 걷다 옛 물길을 찾고, 흥인지문 앞에서 걸음을 멈춰요.",
    "stops": [
      {
        "name": "대화정진짜해장국",
        "location": {
          "id": "8895765",
          "name": "대화정진짜해장국",
          "address": "서울 중구 장충단로 249-20",
          "x": 127.00776494708423,
          "y": 37.567537664098374
        },
        "kind": "식사 · 60분",
        "note": "DDP를 걷기 전 선지해장국으로 속을 채워요. 선지를 좋아하는 분께 추천해요."
      },
      {
        "name": "동대문디자인플라자",
        "kind": "건축 · 45분",
        "note": "외부 보행로에서 보는 각도에 따라 달라지는 건물을 감상해요.",
        "location": {
          "id": "25022134",
          "name": "동대문디자인플라자",
          "address": "서울 중구 을지로 281",
          "x": 127.00992120255088,
          "y": 37.56719512417004
        }
      },
      {
        "name": "이간수문",
        "kind": "유적 · 20분",
        "note": "동대문역사문화공원 안에서 성벽 아래로 물을 빼던 수문을 찾아요.",
        "location": {
          "id": "551924482",
          "name": "이간수문",
          "address": "서울 중구 을지로 281",
          "x": 127.01039109467449,
          "y": 37.56826726870434
        }
      },
      {
        "name": "이스트만",
        "location": {
          "id": "1974789422",
          "name": "이스트만",
          "address": "서울 종로구 종로 284",
          "x": 127.010137881299,
          "y": 37.5707639492206
        },
        "kind": "카페 · 40분",
        "note": "흥인지문 가까이에서 쑥라떼를 마시며 잠시 쉬어가요."
      },
      {
        "name": "흥인지문",
        "kind": "산책 · 20분",
        "note": "도로를 건너지 않고도 문 전체가 보이는 보도에서 지붕과 옹성을 살펴봐요.",
        "location": {
          "id": "8638884",
          "name": "흥인지문",
          "address": "서울 종로구 종로 288",
          "x": 127.009571946966,
          "y": 37.571141513487
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,235m, 23분. 식사와 카페 체류를 포함해 약 3시간 28분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진 · 흥인지문 · Mark Froelich (2012) · CC BY-SA 3.0 · 크기 축소 및 JPEG 압축.",
    "legs": [
      {
        "mode": "도보",
        "minutes": "9"
      },
      {
        "mode": "도보",
        "minutes": "4"
      },
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "3"
      }
    ],
    "sources": [
      {
        "label": "한양도성 동대문 구간",
        "url": "https://seoulcitywall.seoul.go.kr/content/134.do"
      },
      {
        "label": "카카오맵 · 동대문디자인플라자",
        "url": "https://place.map.kakao.com/25022134"
      },
      {
        "label": "카카오맵 · 이간수문",
        "url": "https://place.map.kakao.com/551924482"
      },
      {
        "label": "카카오맵 · 흥인지문",
        "url": "https://place.map.kakao.com/8638884"
      },
      {
        "label": "카카오맵 · 대화정진짜해장국",
        "url": "https://place.map.kakao.com/8895765"
      },
      {
        "label": "대화정진짜해장국 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=szamW2FGIXqT"
      },
      {
        "label": "카카오맵 · 이스트만",
        "url": "https://place.map.kakao.com/1974789422"
      },
      {
        "label": "이스트만 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=mfWvRkoq7B8H"
      },
      {
        "label": "사진 원본 · Mark Froelich",
        "url": "https://commons.wikimedia.org/wiki/File:Heunginjimun_Gate,_Seoul,_South_Korea.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 3.0",
        "url": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    ]
  },
  {
    "id": "recommended-olympic",
    "title": "평화의 문 너머 백제의 언덕",
    "region": "올림픽공원",
    "tag": "자연 속으로",
    "duration": "5시간",
    "image": "forest",
    "desc": "올림픽공원의 넓은 잔디와 낮은 언덕을 지나 백제의 시간을 만나요.",
    "stops": [
      {
        "name": "청와옥 본점",
        "location": {
          "id": "1677426767",
          "name": "청와옥 본점",
          "address": "서울 송파구 위례성대로 48",
          "x": 127.11744843855288,
          "y": 37.51539272982253
        },
        "kind": "식사 · 60분",
        "note": "공원으로 들어가기 전에 순댓국 한 그릇을 즐겨요. 대기가 길면 박물관 마감 시간을 확인하세요."
      },
      {
        "name": "올림픽공원 세계평화의문",
        "kind": "건축 · 15분",
        "note": "문 아래에서 천장 그림을 올려다본 뒤 공원 안으로 들어가요.",
        "location": {
          "id": "7945712",
          "name": "올림픽공원 세계평화의문",
          "address": "서울 송파구 올림픽로 424",
          "x": 127.115592319437,
          "y": 37.5183660689817
        }
      },
      {
        "name": "나홀로나무",
        "kind": "산책 · 35분",
        "note": "산책로에서 나무와 언덕의 윤곽을 담아보세요. 잔디 보호선을 지켜주세요.",
        "location": {
          "id": "26934379",
          "name": "나홀로나무",
          "address": "서울 송파구 올림픽로 424",
          "x": 127.120354818249,
          "y": 37.5227546001024
        }
      },
      {
        "name": "한성백제박물관",
        "kind": "전시 · 60분",
        "note": "송파의 옛 모습을 유물로 만나보세요. 박물관 입장 마감에 맞춰 공원에서 출발하세요.",
        "location": {
          "id": "20560529",
          "name": "한성백제박물관",
          "address": "서울 송파구 위례성대로 71",
          "x": 127.120895017165,
          "y": 37.5154126785182
        }
      },
      {
        "name": "스톤앤워터",
        "location": {
          "id": "810834327",
          "name": "스톤앤워터",
          "address": "서울 송파구 가락로 283",
          "x": 127.11981677986662,
          "y": 37.51311982247161
        },
        "kind": "카페 · 40분",
        "note": "박물관을 나온 뒤 방이동에서 직접 볶은 커피와 빵을 골라봐요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 3,313m, 57분. 식사와 카페 체류를 포함해 약 4시간 27분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 한성백제박물관의 과거 모습입니다. Asfreeas · 2013 · 축소 및 JPEG 압축 · CC BY-SA 3.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "9"
      },
      {
        "mode": "도보",
        "minutes": "17"
      },
      {
        "mode": "도보",
        "minutes": "22"
      },
      {
        "mode": "도보",
        "minutes": "9"
      }
    ],
    "sources": [
      {
        "label": "올림픽공원 9경",
        "url": "https://www.ksponco.or.kr/olympicpark/menu.es?mid=a20107010000"
      },
      {
        "label": "한성백제박물관",
        "url": "https://baekjemuseum.seoul.go.kr/contents.jsp?mpid=SBM0101000000"
      },
      {
        "label": "카카오맵 · 올림픽공원 세계평화의문",
        "url": "https://place.map.kakao.com/7945712"
      },
      {
        "label": "카카오맵 · 나홀로나무",
        "url": "https://place.map.kakao.com/26934379"
      },
      {
        "label": "카카오맵 · 한성백제박물관",
        "url": "https://place.map.kakao.com/20560529"
      },
      {
        "label": "사진 원본 · Asfreeas",
        "url": "https://commons.wikimedia.org/wiki/File:Seoul_Baekje_Museum_front_side2.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 3.0",
        "url": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      {
        "label": "카카오맵 · 청와옥 본점",
        "url": "https://place.map.kakao.com/1677426767"
      },
      {
        "label": "청와옥 본점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=lfRc5T3Ja8m2"
      },
      {
        "label": "카카오맵 · 스톤앤워터",
        "url": "https://place.map.kakao.com/810834327"
      },
      {
        "label": "스톤앤워터 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=CzNzMSsrCwm7"
      }
    ]
  },
  {
    "id": "recommended-ilsan",
    "title": "일산 호숫가에서 선인장 정원까지",
    "region": "고양 일산",
    "tag": "자연 속으로",
    "duration": "5시간",
    "image": "water",
    "desc": "호수의 넓은 물빛과 선인장의 작은 가시를 번갈아 보고 아람누리로 걸어요.",
    "stops": [
      {
        "name": "일산호수공원",
        "kind": "산책 · 45분",
        "note": "물가를 따라 걷되 호수 전체를 돌지 않고 식물원 방향으로 가요.",
        "location": {
          "id": "26298671",
          "name": "일산호수공원",
          "address": "경기 고양시 일산동구 호수로 595",
          "x": 126.764141543966,
          "y": 37.6561360415672
        }
      },
      {
        "name": "고양시선인장식물원",
        "kind": "식물 · 30분",
        "note": "선인장의 모양을 비교해 보세요. 휴관 시에는 호숫가 산책을 조금 더 이어가요.",
        "location": {
          "id": "11127467",
          "name": "고양시선인장식물원",
          "address": "경기 고양시 일산동구 호수로 595",
          "x": 126.76138788452418,
          "y": 37.65750359743355
        }
      },
      {
        "name": "양각도 일산본점",
        "location": {
          "id": "942504616",
          "name": "양각도 일산본점",
          "address": "경기 고양시 일산동구 호수로 640",
          "x": 126.76710003748015,
          "y": 37.65918002460308
        },
        "kind": "식사 · 60분",
        "note": "식물원을 나온 뒤 평양냉면과 굴림만두를 나눠 먹어요."
      },
      {
        "name": "피오커피로스터스",
        "location": {
          "id": "53717932",
          "name": "피오커피로스터스",
          "address": "경기 고양시 일산동구 정발산로 43-7",
          "x": 126.77313925406469,
          "y": 37.65774301782518
        },
        "kind": "카페 · 40분",
        "note": "아람누리로 가기 전 정발산로에서 로스팅한 커피 향을 즐겨요."
      },
      {
        "name": "고양아람누리",
        "kind": "쉼 · 30분",
        "note": "야외 공간에서 쉬어가요. 전시나 공연을 더하려면 예매와 소요 시간을 따로 확인하세요.",
        "location": {
          "id": "10159904",
          "name": "고양아람누리",
          "address": "경기 고양시 일산동구 중앙로 1286",
          "x": 126.77446520851335,
          "y": 37.66148462704847
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 3,379m, 56분. 식사와 카페 체류를 포함해 약 4시간 21분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 일산호수공원의 과거 모습입니다. travel oriented · 2013 · 축소 및 JPEG 압축 · CC BY-SA 2.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "15"
      },
      {
        "mode": "도보",
        "minutes": "13"
      },
      {
        "mode": "도보",
        "minutes": "14"
      },
      {
        "mode": "도보",
        "minutes": "14"
      }
    ],
    "sources": [
      {
        "label": "일산호수공원 전시관",
        "url": "https://www.goyang.go.kr/park/park02/park02_3.jsp"
      },
      {
        "label": "고양아람누리",
        "url": "https://artgy.or.kr/page.aspx?id=location"
      },
      {
        "label": "카카오맵 · 일산호수공원",
        "url": "https://place.map.kakao.com/26298671"
      },
      {
        "label": "카카오맵 · 고양시선인장식물원",
        "url": "https://place.map.kakao.com/11127467"
      },
      {
        "label": "카카오맵 · 고양아람누리",
        "url": "https://place.map.kakao.com/10159904"
      },
      {
        "label": "사진 원본 · travel oriented",
        "url": "https://commons.wikimedia.org/wiki/File:Goyang_Lake_Park.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 2.0",
        "url": "https://creativecommons.org/licenses/by-sa/2.0"
      },
      {
        "label": "카카오맵 · 양각도 일산본점",
        "url": "https://place.map.kakao.com/942504616"
      },
      {
        "label": "양각도 일산본점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=sRw9LvlHyf2E"
      },
      {
        "label": "카카오맵 · 피오커피로스터스",
        "url": "https://place.map.kakao.com/53717932"
      },
      {
        "label": "피오커피로스터스 · 매장 정보",
        "url": "https://www.tabling.co.kr/place/677ccb6066de5f06987d1fb2"
      }
    ]
  },
  {
    "id": "recommended-ichon",
    "title": "박물관 창밖으로 이어지는 정원",
    "region": "이촌",
    "tag": "문화 한 조각",
    "duration": "5시간",
    "image": "coffee",
    "desc": "좋아하는 유물 하나를 골라 보고 거울못과 용산가족공원에서 쉬어요.",
    "stops": [
      {
        "name": "스즈란테이 이촌점",
        "location": {
          "id": "16558563",
          "name": "스즈란테이 이촌점",
          "address": "서울 용산구 이촌로 245",
          "x": 126.97429919475923,
          "y": 37.51996235308729
        },
        "kind": "식사 · 60분",
        "note": "이촌동에서 일본식 정식이나 돈가스를 먹고 박물관으로 걸어가요."
      },
      {
        "name": "국립중앙박물관",
        "kind": "전시 · 90분",
        "note": "상설전시실 한두 곳을 골라 집중해서 둘러봐요. 특별전은 별도 예약을 확인하세요.",
        "location": {
          "id": "8830150",
          "name": "국립중앙박물관",
          "address": "서울 용산구 서빙고로 137",
          "x": 126.98018716127058,
          "y": 37.52392249364415
        }
      },
      {
        "name": "투썸플레이스 국립중앙박물관3점",
        "location": {
          "id": "222538046",
          "name": "투썸플레이스 국립중앙박물관3점",
          "address": "서울 용산구 서빙고로 137",
          "x": 126.977889931934,
          "y": 37.5227228515513
        },
        "kind": "카페 · 40분",
        "note": "박물관 안에서 케이크와 커피를 나눠요. 거울못으로 나오기 전에 3점 위치를 확인하세요."
      },
      {
        "name": "국립중앙박물관 거울못",
        "kind": "산책 · 20분",
        "note": "연못 둘레를 천천히 걸으며 물에 비치는 박물관을 바라봐요.",
        "location": {
          "id": "8190998",
          "name": "국립중앙박물관 거울못",
          "address": "서울 용산구 용산동6가",
          "x": 126.979452174755,
          "y": 37.5227168266626
        }
      },
      {
        "name": "용산가족공원",
        "kind": "쉼 · 35분",
        "note": "숲길 옆 벤치에서 오늘 기억에 남은 작품 이야기를 나눠요.",
        "location": {
          "id": "8471638",
          "name": "용산가족공원",
          "address": "서울 용산구 서빙고로 137",
          "x": 126.9828336430597,
          "y": 37.52186591898916
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,256m, 38분. 식사와 카페 체류를 포함해 약 4시간 43분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진 · 국립중앙박물관 거울못 · Richard Mortel (2018) · CC BY 2.0 · 크기 축소 및 JPEG 압축.",
    "legs": [
      {
        "mode": "도보",
        "minutes": "17"
      },
      {
        "mode": "도보",
        "minutes": "6"
      },
      {
        "mode": "도보",
        "minutes": "5"
      },
      {
        "mode": "도보",
        "minutes": "10"
      }
    ],
    "sources": [
      {
        "label": "국립중앙박물관",
        "url": "https://www.museum.go.kr/MUSEUM/contents/M0101000000.do?menuId=tour-guidance"
      },
      {
        "label": "용산가족공원",
        "url": "https://mediahub.seoul.go.kr/archives/2019124"
      },
      {
        "label": "카카오맵 · 국립중앙박물관",
        "url": "https://place.map.kakao.com/8830150"
      },
      {
        "label": "카카오맵 · 국립중앙박물관 거울못",
        "url": "https://place.map.kakao.com/8190998"
      },
      {
        "label": "카카오맵 · 용산가족공원",
        "url": "https://place.map.kakao.com/8471638"
      },
      {
        "label": "카카오맵 · 스즈란테이 이촌점",
        "url": "https://place.map.kakao.com/16558563"
      },
      {
        "label": "스즈란테이 이촌점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=OO5LERaBlkfV"
      },
      {
        "label": "카카오맵 · 투썸플레이스 국립중앙박물관3점",
        "url": "https://place.map.kakao.com/222538046"
      },
      {
        "label": "투썸플레이스 국립중앙박물관3점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=ixgf2oQFFNgX"
      },
      {
        "label": "사진 원본 · Richard Mortel",
        "url": "https://commons.wikimedia.org/wiki/File:National_Museum_of_Korea,_Seoul_(2)_(40236586235).jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY 2.0",
        "url": "https://creativecommons.org/licenses/by/2.0"
      }
    ]
  },
  {
    "id": "recommended-mapo",
    "title": "상암의 언덕과 오래된 탱크",
    "region": "상암",
    "tag": "자연 속으로",
    "duration": "5시간",
    "image": "forest",
    "desc": "평화의공원에서 하늘공원으로 올라 서울을 보고, 과거 석유 저장소까지 걸어요.",
    "stops": [
      {
        "name": "니뽕내뽕 상암월드컵점",
        "location": {
          "id": "824974012",
          "name": "니뽕내뽕 상암월드컵점",
          "address": "서울 마포구 월드컵로 240",
          "x": 126.89626518514325,
          "y": 37.56778516881654
        },
        "kind": "식사 · 60분",
        "note": "월드컵경기장 쪽 푸드코트에서 퓨전 짬뽕으로 출발해요. 마트 휴무일을 확인하세요."
      },
      {
        "name": "평화의공원",
        "kind": "산책 · 30분",
        "note": "연못 주변에서 가볍게 몸을 풀고 계단을 오르기 전에 물을 준비하세요.",
        "location": {
          "id": "8130030",
          "name": "평화의공원",
          "address": "서울 마포구 상암동 1535",
          "x": 126.89494717019,
          "y": 37.5624708313012
        }
      },
      {
        "name": "하늘공원",
        "kind": "전망 · 50분",
        "note": "오르막과 계단이 길어요. 일몰 무렵에는 공원 출입 마감부터 확인하세요.",
        "location": {
          "id": "8128910",
          "name": "하늘공원",
          "address": "서울 마포구 상암동 481-72",
          "x": 126.886883825534,
          "y": 37.5685396959502
        }
      },
      {
        "name": "문화비축기지",
        "kind": "건축 · 35분",
        "note": "탱크 사이 야외 길을 걸어요. 실내 전시는 공간별 개방 일정을 확인하세요.",
        "location": {
          "id": "27459153",
          "name": "문화비축기지",
          "address": "서울 마포구 증산로 87",
          "x": 126.89423666008835,
          "y": 37.57107560511949
        }
      },
      {
        "name": "카페탱크6",
        "location": {
          "id": "1924884513",
          "name": "카페탱크6",
          "address": "서울 마포구 증산로 87",
          "x": 126.89322100045725,
          "y": 37.57127381069546
        },
        "kind": "카페 · 40분",
        "note": "문화비축기지 T6에서 커피를 마셔요. 대관 행사나 휴관으로 출입이 제한될 수 있어요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 4,253m, 80분. 식사와 카페 체류를 포함해 약 4시간 55분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진 · 평화의공원 · Vanessaliam (2013) · CC BY-SA 3.0 · 크기 축소 및 JPEG 압축.",
    "legs": [
      {
        "mode": "도보",
        "minutes": "18"
      },
      {
        "mode": "도보",
        "minutes": "29"
      },
      {
        "mode": "도보",
        "minutes": "30"
      },
      {
        "mode": "도보",
        "minutes": "3"
      }
    ],
    "sources": [
      {
        "label": "월드컵공원",
        "url": "https://parks.seoul.go.kr/park/detailView.do?pIdx=6"
      },
      {
        "label": "문화비축기지",
        "url": "https://parks.seoul.go.kr/content.do?key=2604300014"
      },
      {
        "label": "카카오맵 · 평화의공원",
        "url": "https://place.map.kakao.com/8130030"
      },
      {
        "label": "카카오맵 · 하늘공원",
        "url": "https://place.map.kakao.com/8128910"
      },
      {
        "label": "카카오맵 · 문화비축기지",
        "url": "https://place.map.kakao.com/27459153"
      },
      {
        "label": "카카오맵 · 니뽕내뽕 상암월드컵점",
        "url": "https://place.map.kakao.com/824974012"
      },
      {
        "label": "니뽕내뽕 상암월드컵점 · 매장 정보",
        "url": "https://www.nipongnaepong.co.kr/store/store_list_wd.php?idx=105&keyword=&q_area="
      },
      {
        "label": "카카오맵 · 카페탱크6",
        "url": "https://place.map.kakao.com/1924884513"
      },
      {
        "label": "카페탱크6 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=eBgqpsPyVa03"
      },
      {
        "label": "사진 원본 · Vanessaliam",
        "url": "https://commons.wikimedia.org/wiki/File:Pyeonghwa_(Peace)_Park.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 3.0",
        "url": "https://creativecommons.org/licenses/by-sa/3.0"
      }
    ]
  },
  {
    "id": "recommended-gwacheon",
    "title": "과천 호숫길과 장미원, 미술관",
    "region": "과천",
    "tag": "자연 속으로",
    "duration": "5시간",
    "image": "forest",
    "desc": "서울대공원의 호수와 꽃길을 거쳐 산자락의 미술관에서 쉬어가는 반나절.",
    "stops": [
      {
        "name": "봉덕칼국수",
        "location": {
          "id": "9029351",
          "name": "봉덕칼국수",
          "address": "경기 과천시 궁말로 6",
          "x": 127.009749563472,
          "y": 37.4398974662265
        },
        "kind": "식사 · 60분",
        "note": "칼국수와 샤부샤부를 즐긴 뒤 가까운 궁말로 카페로 가요."
      },
      {
        "name": "앞마당",
        "location": {
          "id": "1144838175",
          "name": "앞마당",
          "address": "경기 과천시 궁말로 11",
          "x": 127.009695417359,
          "y": 37.4406218869451
        },
        "kind": "카페 · 40분",
        "note": "공원에 들어가기 전 앞마당에서 커피 한 잔을 즐겨요. 이후 미술관까지 걷는 시간이 길어요."
      },
      {
        "name": "서울대공원 종합안내소",
        "kind": "출발 · 15분",
        "note": "종합안내소에서 테마가든 개방과 입장권을 확인해요.",
        "location": {
          "id": "17573721",
          "name": "서울대공원 종합안내소",
          "address": "경기 과천시 대공원광장로 80",
          "x": 127.011154368953,
          "y": 37.4338100794341
        }
      },
      {
        "name": "서울대공원 장미원",
        "kind": "정원 · 40분",
        "note": "장미가 피는 계절에 추천해요. 휴장 때는 호숫길에서 풍경을 즐기세요.",
        "location": {
          "id": "12678223",
          "name": "서울대공원 장미원",
          "address": "경기 과천시 막계동 산 56-1",
          "x": 127.015203330581,
          "y": 37.4308506899516
        }
      },
      {
        "name": "국립현대미술관 과천",
        "kind": "전시 · 80분",
        "note": "전시와 휴관일을 미리 확인하고 돌아갈 셔틀이나 도보 시간도 남겨두세요.",
        "location": {
          "id": "8218715",
          "name": "국립현대미술관 과천",
          "address": "경기 과천시 광명로 313",
          "x": 127.020079902514,
          "y": 37.4312896582898
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,963m, 50분. 식사와 카페 체류를 포함해 약 4시간 45분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 서울대공원 장미원의 과거 모습입니다. Isaac Crumm · 2006 · 축소 및 JPEG 압축 · Public domain",
    "legs": [
      {
        "mode": "도보",
        "minutes": "3"
      },
      {
        "mode": "도보",
        "minutes": "16"
      },
      {
        "mode": "도보",
        "minutes": "17"
      },
      {
        "mode": "도보",
        "minutes": "14"
      }
    ],
    "sources": [
      {
        "label": "서울대공원",
        "url": "https://grandpark.seoul.go.kr/conts/contsView/ko/S001001001001.do"
      },
      {
        "label": "국립현대미술관 과천",
        "url": "https://www.mmca.go.kr/visitingInfo/gwacheonInfo.do"
      },
      {
        "label": "카카오맵 · 서울대공원 종합안내소",
        "url": "https://place.map.kakao.com/17573721"
      },
      {
        "label": "카카오맵 · 서울대공원 장미원",
        "url": "https://place.map.kakao.com/12678223"
      },
      {
        "label": "카카오맵 · 국립현대미술관 과천",
        "url": "https://place.map.kakao.com/8218715"
      },
      {
        "label": "사진 원본 · Isaac Crumm",
        "url": "https://commons.wikimedia.org/wiki/File:SeoulGrandParkRoseGardenPainter.jpg"
      },
      {
        "label": "카카오맵 · 봉덕칼국수",
        "url": "https://place.map.kakao.com/9029351"
      },
      {
        "label": "봉덕칼국수 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=mLyLlXsdGELX"
      },
      {
        "label": "카카오맵 · 앞마당",
        "url": "https://place.map.kakao.com/1144838175"
      },
      {
        "label": "앞마당 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=CLJHWbSurcf2"
      }
    ]
  },
  {
    "id": "recommended-namsan",
    "title": "남산 책 한 권과 백범광장",
    "region": "남산",
    "tag": "가볍게 산책",
    "duration": "4시간",
    "image": "forest",
    "desc": "남산도서관에서 고른 글 한 줄을 품고 기념관과 광장으로 걸어요.",
    "stops": [
      {
        "name": "23번지 남산돈까스 본점",
        "location": {
          "id": "27244728",
          "name": "23번지 남산돈까스 본점",
          "address": "서울 중구 소파로 23",
          "x": 126.97953468368163,
          "y": 37.55609799309515
        },
        "kind": "식사 · 60분",
        "note": "소파로 23에 있는 경양식 돈가스집에서 식사한 뒤 남산 오르막을 걸어요."
      },
      {
        "name": "남산도서관",
        "kind": "독서 · 35분",
        "note": "자료실에서 서울에 관한 책을 찾아봐요. 정기 휴관일에는 도서관 앞에서 출발하세요.",
        "location": {
          "id": "17806970",
          "name": "서울특별시교육청 남산도서관",
          "address": "서울 용산구 소월로 109",
          "x": 126.98134963959883,
          "y": 37.553003366396936
        }
      },
      {
        "name": "안중근의사기념관",
        "kind": "전시 · 40분",
        "note": "안중근 의사의 생애를 따라 전시실을 둘러봐요. 관람일을 먼저 확인하세요.",
        "location": {
          "id": "11106477",
          "name": "안중근의사기념관",
          "address": "서울 중구 소월로 91",
          "x": 126.9803988894174,
          "y": 37.55348074131232
        }
      },
      {
        "name": "백범광장",
        "kind": "산책 · 20분",
        "note": "성곽을 따라 걸으며 남산 아래 도심을 내려다봐요.",
        "location": {
          "id": "8381397",
          "name": "백범광장",
          "address": "서울 중구 회현동1가 100-115",
          "x": 126.97924870464,
          "y": 37.5548284375293
        }
      },
      {
        "name": "엘카페커피로스터스",
        "location": {
          "id": "13582387",
          "name": "엘카페커피로스터스",
          "address": "서울 용산구 후암로 68",
          "x": 126.97711288346454,
          "y": 37.55197007737681
        },
        "kind": "카페 · 40분",
        "note": "백범광장에서 후암로 쪽으로 내려가 원두를 골라 커피를 맛봐요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,285m, 42분. 식사와 카페 체류를 포함해 약 3시간 57분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 남산도서관의 과거 모습입니다. Pectus Solentis · 2009 · 축소 및 JPEG 압축 · CC BY-SA 2.0 kr",
    "legs": [
      {
        "mode": "도보",
        "minutes": "15"
      },
      {
        "mode": "도보",
        "minutes": "9"
      },
      {
        "mode": "도보",
        "minutes": "5"
      },
      {
        "mode": "도보",
        "minutes": "13"
      }
    ],
    "sources": [
      {
        "label": "남산 산책길",
        "url": "https://mediahub.seoul.go.kr/archives/2000705"
      },
      {
        "label": "남산도서관",
        "url": "https://futureheritage.seoul.go.kr/futureHeritageMeet/futureHeritage/view.do?htNo=404"
      },
      {
        "label": "안중근의사기념관",
        "url": "https://www.ahnjunggeun.or.kr/kwa-47034-48?PB_1300322733=5&pc=m"
      },
      {
        "label": "카카오맵 · 서울특별시교육청 남산도서관",
        "url": "https://place.map.kakao.com/17806970"
      },
      {
        "label": "카카오맵 · 안중근의사기념관",
        "url": "https://place.map.kakao.com/11106477"
      },
      {
        "label": "카카오맵 · 백범광장",
        "url": "https://place.map.kakao.com/8381397"
      },
      {
        "label": "사진 원본 · Pectus Solentis",
        "url": "https://commons.wikimedia.org/wiki/File:%EB%82%A8%EC%82%B0%EB%8F%84%EC%84%9C%EA%B4%80_%EC%A0%84%EA%B2%BD.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 2.0 kr",
        "url": "https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en"
      },
      {
        "label": "카카오맵 · 23번지 남산돈까스 본점",
        "url": "https://place.map.kakao.com/27244728"
      },
      {
        "label": "23번지 남산돈까스 본점 · 매장 정보",
        "url": "https://korean.visitkorea.or.kr/detail/ms_detail.do?cotid=6dc87983-8d11-4295-8c6f-2c6499345ebf"
      },
      {
        "label": "카카오맵 · 엘카페커피로스터스",
        "url": "https://place.map.kakao.com/13582387"
      },
      {
        "label": "엘카페커피로스터스 · 매장 정보",
        "url": "https://www.elcafe.co.kr/shopinfo/location.html"
      }
    ]
  },
  {
    "id": "recommended-yeouido",
    "title": "여의도 나무 그늘에서 한강까지",
    "region": "여의도",
    "tag": "가볍게 산책",
    "duration": "4시간",
    "image": "water",
    "desc": "공원의 연못을 돌아 한강으로 나가고, 강바람을 맞으며 저녁을 기다려요.",
    "stops": [
      {
        "name": "여의도공원",
        "kind": "산책 · 35분",
        "note": "숲길과 연못 주변을 돌아 한강 방향으로 나가요.",
        "location": {
          "id": "11358098",
          "name": "여의도공원",
          "address": "서울 영등포구 여의공원로 68",
          "x": 126.92234821796,
          "y": 37.5261349157513
        }
      },
      {
        "name": "타마",
        "location": {
          "id": "13098122",
          "name": "타마",
          "address": "서울 영등포구 은행로 30",
          "x": 126.92265832184749,
          "y": 37.52820021526056
        },
        "kind": "식사 · 60분",
        "note": "은행로에서 장어덮밥으로 점심을 먹어요. 주문 마감과 재료 소진 여부를 확인하세요."
      },
      {
        "name": "여의도물빛광장",
        "kind": "쉼 · 20분",
        "note": "분수는 계절과 날씨에 따라 쉬어요. 가동하지 않는 날은 강변에서 쉬어가요.",
        "location": {
          "id": "26974731",
          "name": "여의도물빛광장",
          "address": "서울 영등포구 여의도동 84-9",
          "x": 126.92883750358,
          "y": 37.5306836561511
        }
      },
      {
        "name": "여의도한강공원 이벤트광장",
        "kind": "노을 · 25분",
        "note": "행사로 붐비면 광장 가장자리에서 강 건너 불빛을 감상하세요.",
        "location": {
          "id": "17924712",
          "name": "여의도한강공원 이벤트광장",
          "address": "서울 영등포구 여의도동 84-4",
          "x": 126.93338807272929,
          "y": 37.52786617582259
        }
      },
      {
        "name": "스타벅스 여의도한강공원",
        "location": {
          "id": "1826762505",
          "name": "스타벅스 여의도한강공원",
          "address": "서울 영등포구 여의도동 85-1",
          "x": 126.93438039739449,
          "y": 37.52897496334257
        },
        "kind": "카페 · 40분",
        "note": "한강버스 여의도선착장 3층에서 음료를 마시며 강을 바라봐요. 기상 통제를 확인하세요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,869m, 32분. 식사와 카페 체류를 포함해 약 3시간 32분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 여의도공원의 과거 모습입니다. Wpcpey · 2016 · 축소 및 JPEG 압축 · CC BY 4.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "6"
      },
      {
        "mode": "도보",
        "minutes": "13"
      },
      {
        "mode": "도보",
        "minutes": "10"
      },
      {
        "mode": "도보",
        "minutes": "3"
      }
    ],
    "sources": [
      {
        "label": "물빛광장 분수",
        "url": "https://hangang.seoul.go.kr/www/contents/861.do?mid=622"
      },
      {
        "label": "여의도공원",
        "url": "https://parks.seoul.go.kr/park/detailView.do?key=2604070019&pIdx=21&tabTarget=2"
      },
      {
        "label": "카카오맵 · 여의도공원",
        "url": "https://place.map.kakao.com/11358098"
      },
      {
        "label": "카카오맵 · 여의도물빛광장",
        "url": "https://place.map.kakao.com/26974731"
      },
      {
        "label": "카카오맵 · 여의도한강공원 이벤트광장",
        "url": "https://place.map.kakao.com/17924712"
      },
      {
        "label": "사진 원본 · Wpcpey",
        "url": "https://commons.wikimedia.org/wiki/File:Yeouido_Park_Pond_201604.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY 4.0",
        "url": "https://creativecommons.org/licenses/by/4.0"
      },
      {
        "label": "카카오맵 · 타마",
        "url": "https://place.map.kakao.com/13098122"
      },
      {
        "label": "타마 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=M17Bc1R6IjkU"
      },
      {
        "label": "카카오맵 · 스타벅스 여의도한강공원",
        "url": "https://place.map.kakao.com/1826762505"
      },
      {
        "label": "스타벅스 여의도한강공원 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=CnFZed7tuO9U"
      }
    ]
  },
  {
    "id": "recommended-paju",
    "title": "임진각 바람을 따라 걷는 기억의 길",
    "region": "파주",
    "tag": "문화 한 조각",
    "duration": "5시간",
    "image": "coffee",
    "desc": "임진각의 분단 흔적과 평화누리의 넓은 언덕을 거쳐 기념관에 들러요.",
    "stops": [
      {
        "name": "임진각관광지",
        "kind": "역사 · 35분",
        "note": "자유의 다리 주변에서 안내판을 읽어봐요. 별도 신청이 필요한 안보관광은 제외했어요.",
        "location": {
          "id": "8055098",
          "name": "임진각관광지",
          "address": "경기 파주시 문산읍 마정리 1325-2",
          "x": 126.74054022766998,
          "y": 37.89002487572572
        }
      },
      {
        "name": "임진각두부누리",
        "location": {
          "id": "1644791662",
          "name": "임진각두부누리",
          "address": "경기 파주시 문산읍 임진각로 148-57",
          "x": 126.73962663882614,
          "y": 37.89054991082791
        },
        "kind": "식사 · 60분",
        "note": "임진각에서 두부전골을 나눠 먹고 평화누리로 걸어가요."
      },
      {
        "name": "임진각 평화누리공원",
        "kind": "산책 · 45분",
        "note": "바람개비가 있는 언덕을 돌아요. 그늘이 적으니 햇볕을 가릴 모자를 챙기세요.",
        "location": {
          "id": "27179264",
          "name": "임진각 평화누리공원",
          "address": "경기 파주시 문산읍 임진각로 148-40",
          "x": 126.74392019339928,
          "y": 37.89227562736691
        }
      },
      {
        "name": "포비 DMZ",
        "location": {
          "id": "926058545",
          "name": "포비 DMZ",
          "address": "경기 파주시 문산읍 임진각로 177",
          "x": 126.74024221423414,
          "y": 37.88942418971717
        },
        "kind": "카페 · 40분",
        "note": "기념관 관람 시간을 남겨두고 커피나 베이글을 즐겨요. 이른 주문 마감에 유의하세요."
      },
      {
        "name": "국립6.25전쟁납북자기념관",
        "kind": "전시 · 45분",
        "note": "전시를 보며 전쟁이 가족들에게 남긴 이야기를 들어요. 휴관일과 마지막 입장을 확인하세요.",
        "location": {
          "id": "704798149",
          "name": "국립6.25전쟁납북자기념관",
          "address": "경기 파주시 문산읍 임진각로 153",
          "x": 126.743520089823,
          "y": 37.8889773010847
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,887m, 30분. 식사와 카페 체류를 포함해 약 4시간 15분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 임진각관광지의 과거 모습입니다. Rbtjd0201 · 2008 · 축소 및 JPEG 압축 · Public domain",
    "legs": [
      {
        "mode": "도보",
        "minutes": "3"
      },
      {
        "mode": "도보",
        "minutes": "10"
      },
      {
        "mode": "도보",
        "minutes": "11"
      },
      {
        "mode": "도보",
        "minutes": "6"
      }
    ],
    "sources": [
      {
        "label": "임진각",
        "url": "https://tour.paju.go.kr/user/tour/place/BD_tourPlaceInfoView.do?cntntsSn=878&menuCode="
      },
      {
        "label": "국립6·25전쟁납북자기념관",
        "url": "https://www.abductions625.go.kr/home/memorialGuidance/memorialIntrcn.jsp"
      },
      {
        "label": "카카오맵 · 임진각관광지",
        "url": "https://place.map.kakao.com/8055098"
      },
      {
        "label": "카카오맵 · 임진각 평화누리공원",
        "url": "https://place.map.kakao.com/27179264"
      },
      {
        "label": "카카오맵 · 국립6.25전쟁납북자기념관",
        "url": "https://place.map.kakao.com/704798149"
      },
      {
        "label": "사진 원본 · Rbtjd0201",
        "url": "https://commons.wikimedia.org/wiki/File:Imjingak_001.jpg"
      },
      {
        "label": "카카오맵 · 임진각두부누리",
        "url": "https://place.map.kakao.com/1644791662"
      },
      {
        "label": "임진각두부누리 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=BNqHkSxuqaQu"
      },
      {
        "label": "카카오맵 · 포비 DMZ",
        "url": "https://place.map.kakao.com/926058545"
      },
      {
        "label": "포비 DMZ · 매장 정보",
        "url": "https://www.tabling.co.kr/place/6864cb54e92f62afd74e2bfd"
      }
    ]
  },
  {
    "id": "recommended-hyehwa",
    "title": "대학로 전시 한 편과 낙산의 노을",
    "region": "대학로",
    "tag": "문화 한 조각",
    "duration": "4시간",
    "image": "coffee",
    "desc": "마로니에공원에서 만나 현대미술을 보고, 골목을 올라 성곽 너머 해를 배웅해요.",
    "stops": [
      {
        "name": "정돈 대학로점",
        "location": {
          "id": "27306859",
          "name": "정돈 대학로점",
          "address": "서울 종로구 대학로9길 12",
          "x": 127.00109477184937,
          "y": 37.58178894763119
        },
        "kind": "식사 · 60분",
        "note": "대학로에서 등심과 안심 돈가스를 나눠요. 대기 시간을 고려해 전시 관람을 계획하세요."
      },
      {
        "name": "마로니에공원",
        "kind": "쉼 · 20분",
        "note": "공연 포스터를 구경하며 오늘 보고 싶은 작품을 골라봐요.",
        "location": {
          "id": "10353868",
          "name": "마로니에공원",
          "address": "서울 종로구 대학로 104",
          "x": 127.002825745303,
          "y": 37.5802887643268
        }
      },
      {
        "name": "아르코미술관",
        "kind": "전시 · 45분",
        "note": "전시 교체 기간을 확인하세요. 쉬는 날에는 공원 쪽에서 붉은 벽돌 외관을 살펴봐요.",
        "location": {
          "id": "7991363",
          "name": "아르코미술관",
          "address": "서울 종로구 동숭길 3",
          "x": 127.00323784065,
          "y": 37.5804617445584
        }
      },
      {
        "name": "낙산공원",
        "kind": "전망 · 40분",
        "note": "대학로 쪽 오르막과 계단을 지나 성곽에 닿아요. 해가 지기 전에 전망을 볼 시간을 남겨두세요.",
        "location": {
          "id": "8253524",
          "name": "낙산공원",
          "address": "서울 종로구 낙산길 41",
          "x": 127.007521763748,
          "y": 37.58056966858
        }
      },
      {
        "name": "개뿔",
        "location": {
          "id": "890843625",
          "name": "개뿔",
          "address": "서울 종로구 낙산성곽서1길 26",
          "x": 127.008069450086,
          "y": 37.5781910083009
        },
        "kind": "카페 · 40분",
        "note": "낙산 성곽길에서 전망을 즐기며 커피를 마셔요. 주택가에서는 조용히 걸어주세요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,579m, 32분. 식사와 카페 체류를 포함해 약 3시간 57분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 마로니에공원의 과거 모습입니다. 서울연구원 · 2020 · 축소 및 JPEG 압축 · CC BY 4.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "5"
      },
      {
        "mode": "도보",
        "minutes": "5"
      },
      {
        "mode": "도보",
        "minutes": "15"
      },
      {
        "mode": "도보",
        "minutes": "7"
      }
    ],
    "sources": [
      {
        "label": "아르코미술관",
        "url": "https://www.arko.or.kr/artcenter/content/500"
      },
      {
        "label": "낙산공원",
        "url": "https://parks.seoul.go.kr/content.do?key=2604070017"
      },
      {
        "label": "카카오맵 · 마로니에공원",
        "url": "https://place.map.kakao.com/10353868"
      },
      {
        "label": "카카오맵 · 아르코미술관",
        "url": "https://place.map.kakao.com/7991363"
      },
      {
        "label": "카카오맵 · 낙산공원",
        "url": "https://place.map.kakao.com/8253524"
      },
      {
        "label": "사진 원본 · 서울연구원",
        "url": "https://commons.wikimedia.org/wiki/File:%EB%A7%88%EB%A1%9C%EB%8B%88%EC%97%90%EA%B3%B5%EC%9B%90.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY 4.0",
        "url": "https://creativecommons.org/licenses/by/4.0"
      },
      {
        "label": "카카오맵 · 정돈 대학로점",
        "url": "https://place.map.kakao.com/27306859"
      },
      {
        "label": "정돈 대학로점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=YltfTH9OOS0u"
      },
      {
        "label": "카카오맵 · 개뿔",
        "url": "https://place.map.kakao.com/890843625"
      },
      {
        "label": "개뿔 · 매장 정보",
        "url": "https://korean.visitseoul.net/dongdaemun-around/CafeGaeppul/KOPg5kk8b"
      }
    ]
  },
  {
    "id": "recommended-coex",
    "title": "봉은사 처마에서 푸른 수조까지",
    "region": "삼성동",
    "tag": "문화 한 조각",
    "duration": "5시간",
    "image": "coffee",
    "desc": "사찰의 고요한 뜰과 높은 책장, 수조 속 작은 세계를 차례로 만나요.",
    "stops": [
      {
        "name": "봉은사",
        "kind": "사찰 · 35분",
        "note": "법회 중에는 건물 밖에서 조용히 둘러보고 촬영 안내를 지켜주세요.",
        "location": {
          "id": "8373155",
          "name": "대한불교조계종 봉은사",
          "address": "서울 강남구 봉은사로 531",
          "x": 127.05771026736103,
          "y": 37.51551811418552
        }
      },
      {
        "name": "솥내음 스타필드 코엑스몰",
        "location": {
          "id": "710342577",
          "name": "솥내음 스타필드 코엑스몰",
          "address": "서울 강남구 삼성동 159",
          "x": 127.0589678550608,
          "y": 37.51378936783269
        },
        "kind": "식사 · 60분",
        "note": "봉은사에서 코엑스몰로 들어와 따뜻한 솥밥을 먹어요. 몰 내부 안내도에서 매장을 찾으세요."
      },
      {
        "name": "별마당도서관",
        "kind": "독서 · 30분",
        "note": "높은 서가 아래에서 서로에게 권하고 싶은 책을 한 권씩 찾아봐요.",
        "location": {
          "id": "2104663194",
          "name": "별마당도서관 스타필드코엑스몰",
          "address": "서울 강남구 삼성동 159-9",
          "x": 127.06015941426635,
          "y": 37.510192859355016
        }
      },
      {
        "name": "%아라비카 코엑스점",
        "location": {
          "id": "109565743",
          "name": "%아라비카 코엑스점",
          "address": "서울 강남구 삼성동 159-9",
          "x": 127.06030170106231,
          "y": 37.50991257440908
        },
        "kind": "카페 · 40분",
        "note": "별마당도서관 근처에서 라떼를 맛봐요. 층간 이동과 주문 대기는 별도로 잡으세요."
      },
      {
        "name": "코엑스 아쿠아리움",
        "kind": "관람 · 90분",
        "note": "유료 입장권과 마지막 입장 시간을 확인하세요. 코엑스 내부에서는 층별 안내판을 따라가세요.",
        "location": {
          "id": "12860036",
          "name": "코엑스 아쿠아리움",
          "address": "서울 강남구 영동대로 513",
          "x": 127.05848344600409,
          "y": 37.513409385014874
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,903m, 31분. 식사와 카페 체류를 포함해 약 4시간 46분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진 · 봉은사 · Gaël Chardon (2008) · CC BY-SA 2.0 · 크기 축소 및 JPEG 압축.",
    "legs": [
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "10"
      },
      {
        "mode": "도보",
        "minutes": "1"
      },
      {
        "mode": "도보",
        "minutes": "13"
      }
    ],
    "sources": [
      {
        "label": "별마당도서관",
        "url": "https://www.starfield.co.kr/coexmall/starfieldLibrary/library.do"
      },
      {
        "label": "코엑스 아쿠아리움",
        "url": "https://www.visitsealife.com/coex-seoul/coex-seoul/plan-your-visit/before-you-visit/opening-hours/"
      },
      {
        "label": "봉은사",
        "url": "https://korean.visitseoul.net/attractions/%EB%B4%89%EC%9D%80%EC%82%AC_/411"
      },
      {
        "label": "카카오맵 · 대한불교조계종 봉은사",
        "url": "https://place.map.kakao.com/8373155"
      },
      {
        "label": "카카오맵 · 별마당도서관 스타필드코엑스몰",
        "url": "https://place.map.kakao.com/2104663194"
      },
      {
        "label": "카카오맵 · 코엑스 아쿠아리움",
        "url": "https://place.map.kakao.com/12860036"
      },
      {
        "label": "카카오맵 · 솥내음 스타필드 코엑스몰",
        "url": "https://place.map.kakao.com/710342577"
      },
      {
        "label": "솥내음 스타필드 코엑스몰 · 매장 정보",
        "url": "https://www.starfield.co.kr/coexmall/tenant/tenantDetail/TN202402280954374161.do"
      },
      {
        "label": "카카오맵 · %아라비카 코엑스점",
        "url": "https://place.map.kakao.com/109565743"
      },
      {
        "label": "%아라비카 코엑스점 · 매장 정보",
        "url": "https://www.starfield.co.kr/coexmall/tenant/tenantDetail/TN202209081415288625.do"
      },
      {
        "label": "사진 원본 · Gaël Chardon",
        "url": "https://commons.wikimedia.org/wiki/File:Korea-Seoul-Bongeunsa-04.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 2.0",
        "url": "https://creativecommons.org/licenses/by-sa/2.0"
      }
    ]
  },
  {
    "id": "recommended-bucheon",
    "title": "부천 호수 옆 온실과 만화책",
    "region": "부천",
    "tag": "자연 속으로",
    "duration": "5시간",
    "image": "forest",
    "desc": "상동호수공원을 돌고 온실 속 초록을 지나 만화 속 추억을 찾아가요.",
    "stops": [
      {
        "name": "정선당",
        "location": {
          "id": "548781064",
          "name": "정선당",
          "address": "경기 부천시 원미구 소향로13번길 14-11",
          "x": 126.74976321355807,
          "y": 37.50446412141909
        },
        "kind": "식사 · 60분",
        "note": "상동에서 라멘이나 가츠동을 먹고 공원으로 걸어가요. 수피아 예약 전에 여유를 두세요."
      },
      {
        "name": "상동호수공원",
        "kind": "산책 · 35분",
        "note": "식물원 예약 시간에 맞춰 호숫가를 짧게 돌아보세요.",
        "location": {
          "id": "7923766",
          "name": "상동호수공원",
          "address": "경기 부천시 원미구 조마루로 15",
          "x": 126.74505219709738,
          "y": 37.50296739249593
        }
      },
      {
        "name": "부천호수식물원 수피아",
        "kind": "식물 · 50분",
        "note": "수피아 입장 회차와 예약 가능 여부를 먼저 확인해요. 매진이면 호수 산책을 늘려보세요.",
        "location": {
          "id": "1629419905",
          "name": "부천호수식물원 수피아",
          "address": "경기 부천시 원미구 조마루로 15",
          "x": 126.74636165306458,
          "y": 37.50535786976324
        }
      },
      {
        "name": "오라델떼",
        "location": {
          "id": "774651460",
          "name": "오라델떼",
          "address": "경기 부천시 원미구 길주로 1",
          "x": 126.74369421030251,
          "y": 37.50751992486609
        },
        "kind": "카페 · 40분",
        "note": "만화박물관으로 향하기 전 길주로에서 플랫화이트를 마시며 쉬어요."
      },
      {
        "name": "한국만화박물관",
        "kind": "전시 · 65분",
        "note": "좋아했던 만화의 주인공을 찾아봐요. 공원에서 나가기 전에 박물관 휴관과 발권 마감을 확인하세요.",
        "location": {
          "id": "11356267",
          "name": "한국만화박물관",
          "address": "경기 부천시 원미구 길주로 1",
          "x": 126.742139781118,
          "y": 37.5086301809277
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,228m, 39분. 식사와 카페 체류를 포함해 약 4시간 49분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 한국만화박물관의 과거 모습입니다. hyolee2 · 2014 · 축소 및 JPEG 압축 · CC BY-SA 3.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "17"
      },
      {
        "mode": "도보",
        "minutes": "6"
      },
      {
        "mode": "도보",
        "minutes": "11"
      },
      {
        "mode": "도보",
        "minutes": "5"
      }
    ],
    "sources": [
      {
        "label": "수피아 예약 안내",
        "url": "https://bucheon.go.kr/site/homepage/menu/viewMenu?menuid=167003002"
      },
      {
        "label": "한국만화박물관",
        "url": "https://www.komacon.kr/comicsmuseum/etc/museum_schedule.asp"
      },
      {
        "label": "카카오맵 · 상동호수공원",
        "url": "https://place.map.kakao.com/7923766"
      },
      {
        "label": "카카오맵 · 부천호수식물원 수피아",
        "url": "https://place.map.kakao.com/1629419905"
      },
      {
        "label": "카카오맵 · 한국만화박물관",
        "url": "https://place.map.kakao.com/11356267"
      },
      {
        "label": "사진 원본 · hyolee2",
        "url": "https://commons.wikimedia.org/wiki/File:Korea_Manhwa_Museum.JPG"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 3.0",
        "url": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      {
        "label": "카카오맵 · 정선당",
        "url": "https://place.map.kakao.com/548781064"
      },
      {
        "label": "정선당 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=PgF22A9C54s0"
      },
      {
        "label": "카카오맵 · 오라델떼",
        "url": "https://place.map.kakao.com/774651460"
      },
      {
        "label": "오라델떼 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=gOQ7YnGr9Td8"
      }
    ]
  },
  {
    "id": "recommended-cheonggye",
    "title": "청계천 돌다리에서 시장 한 입까지",
    "region": "청계천",
    "tag": "가볍게 산책",
    "duration": "4시간",
    "image": "water",
    "desc": "물소리를 따라 동쪽으로 걷고 광장시장에 들러 따끈한 간식을 나눠요.",
    "stops": [
      {
        "name": "청계광장",
        "kind": "출발 · 15분",
        "note": "광장에서 하천 진입 안내를 확인해요. 비로 통제되면 지상 보도로 걸으세요.",
        "location": {
          "id": "11512319",
          "name": "청계광장",
          "address": "서울 중구 태평로1가 1",
          "x": 126.97759212096156,
          "y": 37.569074693516065
        }
      },
      {
        "name": "무교동북어국집",
        "location": {
          "id": "11064200",
          "name": "무교동북어국집",
          "address": "서울 중구 을지로1길 38",
          "x": 126.9798518336699,
          "y": 37.56773441926809
        },
        "kind": "식사 · 60분",
        "note": "청계광장에서 잠시 무교동 방향으로 걸어 북엇국과 밥을 먹고 광통교로 향해요."
      },
      {
        "name": "광통교",
        "kind": "역사 · 15분",
        "note": "다리 아래의 돌에 새긴 무늬를 살펴본 뒤 물길을 따라 동쪽으로 가요.",
        "location": {
          "id": "15163099",
          "name": "광통교",
          "address": "서울 종로구 서린동 43-3",
          "x": 126.9810230415467,
          "y": 37.569030245082345
        }
      },
      {
        "name": "호랑이",
        "location": {
          "id": "1709558766",
          "name": "호랑이",
          "address": "서울 중구 을지로 157",
          "x": 126.99544970010409,
          "y": 37.5674657521006
        },
        "kind": "카페 · 40분",
        "note": "시장에 들어가기 전 대림상가에서 호랑이 라떼를 맛봐요. 상가 층별 안내를 확인하세요."
      },
      {
        "name": "광장시장",
        "kind": "먹거리 · 45분",
        "note": "시장에서 빈대떡이나 국수를 나눠 먹어요. 점포마다 쉬는 날과 영업시간이 달라요.",
        "location": {
          "id": "27383851",
          "name": "광장시장",
          "address": "서울 종로구 창경궁로 88",
          "x": 126.99894728223626,
          "y": 37.57005529646949
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,642m, 45분. 식사와 카페 체류를 포함해 약 3시간 40분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진 · 청계광장 · 서울관광재단 (2022) · KOGL Type 1 · 크기 축소 및 JPEG 압축.",
    "legs": [
      {
        "mode": "도보",
        "minutes": "6"
      },
      {
        "mode": "도보",
        "minutes": "5"
      },
      {
        "mode": "도보",
        "minutes": "24"
      },
      {
        "mode": "도보",
        "minutes": "10"
      }
    ],
    "sources": [
      {
        "label": "청계천 지도",
        "url": "https://www.sisul.or.kr/open_content/cheonggye/enjoy/guide.jsp?bridge=gwangtong"
      },
      {
        "label": "광장시장",
        "url": "https://korean.visitseoul.net/Tourist-Attractions-list1/%EA%B4%91%EC%9E%A5%EC%8B%9C%EC%9E%A5/KOP000286"
      },
      {
        "label": "카카오맵 · 청계광장",
        "url": "https://place.map.kakao.com/11512319"
      },
      {
        "label": "카카오맵 · 광통교",
        "url": "https://place.map.kakao.com/15163099"
      },
      {
        "label": "카카오맵 · 광장시장",
        "url": "https://place.map.kakao.com/27383851"
      },
      {
        "label": "카카오맵 · 무교동북어국집",
        "url": "https://place.map.kakao.com/11064200"
      },
      {
        "label": "무교동북어국집 · 매장 정보",
        "url": "https://korean.visitseoul.net/restaurants/%EB%AC%B4%EA%B5%90%EB%8F%99%EB%B6%81%EC%96%B4%EA%B5%AD%EC%A7%91/KOP010848"
      },
      {
        "label": "카카오맵 · 호랑이",
        "url": "https://place.map.kakao.com/1709558766"
      },
      {
        "label": "호랑이 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=ocEeIojJ0jDE"
      },
      {
        "label": "사진 원본 · 서울관광재단",
        "url": "https://commons.wikimedia.org/wiki/File:Cheonggyecheon_Stream_in_sunset.jpg"
      },
      {
        "label": "사진 이용 조건 · KOGL Type 1",
        "url": "https://www.kogl.or.kr/info/license.do?lCode=1"
      }
    ]
  },
  {
    "id": "recommended-magok",
    "title": "마곡 온실에서 겸재의 산수까지",
    "region": "마곡",
    "tag": "자연 속으로",
    "duration": "5시간",
    "image": "forest",
    "desc": "온실의 잎맥, 옛 배수장의 벽돌, 그림 속 한강을 가까이 들여다봐요.",
    "stops": [
      {
        "name": "서울식물원 주제원",
        "kind": "식물 · 65분",
        "note": "주제원 입장권과 온실 입장 마감을 확인하고 기후대별 식물을 비교해요.",
        "location": {
          "id": "2034985788",
          "name": "서울식물원 주제원",
          "address": "서울 강서구 마곡동로 161",
          "x": 126.83361825323617,
          "y": 37.56816850372361
        }
      },
      {
        "name": "마곡문화관",
        "kind": "건축 · 25분",
        "note": "옛 양천수리조합 배수펌프장 건물을 살펴봐요. 문이 닫혀 있으면 바깥의 벽돌을 감상하세요.",
        "location": {
          "id": "1640960626",
          "name": "마곡문화관",
          "address": "서울 강서구 양천로 282",
          "x": 126.834994079093,
          "y": 37.57151672816
        }
      },
      {
        "name": "소곤면옥 양천향교본점",
        "location": {
          "id": "1685201182",
          "name": "소곤면옥 양천향교본점",
          "address": "서울 강서구 양천로47길 20",
          "x": 126.838020182033,
          "y": 37.5713632449749
        },
        "kind": "식사 · 60분",
        "note": "마곡문화관에서 양천향교 쪽으로 걸어 평양냉면으로 점심을 즐겨요."
      },
      {
        "name": "폴바셋 강서마곡DT점",
        "location": {
          "id": "221112768",
          "name": "폴바셋 강서마곡DT점",
          "address": "서울 강서구 양천로 300",
          "x": 126.83683899145633,
          "y": 37.57057414934931
        },
        "kind": "카페 · 40분",
        "note": "겸재정선미술관으로 가기 전 양천로에서 커피를 마셔요. 관람 마감이 가까우면 짧게 쉬어요."
      },
      {
        "name": "겸재정선미술관",
        "kind": "전시 · 45분",
        "note": "겸재가 그린 풍경에서 지금도 남은 지형을 찾아보세요. 미술관의 휴관일도 따로 확인해요.",
        "location": {
          "id": "8651724",
          "name": "겸재정선미술관",
          "address": "서울 강서구 양천로47길 36",
          "x": 126.838474523164,
          "y": 37.5722171090187
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,671m, 29분. 식사와 카페 체류를 포함해 약 4시간 24분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 서울식물원 주제원의 과거 모습입니다. Saewon108 · 2019 · 축소 및 JPEG 압축 · CC BY-SA 4.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "12"
      },
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "4"
      },
      {
        "mode": "도보",
        "minutes": "6"
      }
    ],
    "sources": [
      {
        "label": "겸재정선미술관",
        "url": "https://culture.gangseo.seoul.kr/gsfc/main/contents.do?menuNo=800056"
      },
      {
        "label": "서울식물원",
        "url": "https://botanicpark.seoul.go.kr/"
      },
      {
        "label": "카카오맵 · 서울식물원 주제원",
        "url": "https://place.map.kakao.com/2034985788"
      },
      {
        "label": "카카오맵 · 마곡문화관",
        "url": "https://place.map.kakao.com/1640960626"
      },
      {
        "label": "카카오맵 · 겸재정선미술관",
        "url": "https://place.map.kakao.com/8651724"
      },
      {
        "label": "사진 원본 · Saewon108",
        "url": "https://commons.wikimedia.org/wiki/File:%EC%84%9C%EC%9A%B8%EC%8B%9D%EB%AC%BC%EC%9B%90.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      {
        "label": "카카오맵 · 소곤면옥 양천향교본점",
        "url": "https://place.map.kakao.com/1685201182"
      },
      {
        "label": "소곤면옥 양천향교본점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=qI7UqnET8Gsc"
      },
      {
        "label": "카카오맵 · 폴바셋 강서마곡DT점",
        "url": "https://place.map.kakao.com/221112768"
      },
      {
        "label": "폴바셋 강서마곡DT점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=ov9DqqPGFxog"
      }
    ]
  },
  {
    "id": "recommended-bundang",
    "title": "분당의 오래된 집과 탄천 바람",
    "region": "성남 분당",
    "tag": "가볍게 산책",
    "duration": "5시간",
    "image": "forest",
    "desc": "중앙공원 연못에서 기와지붕을 지나 황새울공원까지 느긋하게 걸어요.",
    "stops": [
      {
        "name": "분당중앙공원",
        "kind": "산책 · 30분",
        "note": "연못과 정자가 함께 보이는 길을 골라 걸어요.",
        "location": {
          "id": "21385097",
          "name": "분당중앙공원",
          "address": "경기 성남시 분당구 수내동 65",
          "x": 127.124430949164,
          "y": 37.3775935483033
        }
      },
      {
        "name": "수내동가옥",
        "kind": "고택 · 20분",
        "note": "수내동 가옥의 지붕과 돌담을 길에서 바라봐요. 내부 개방 여부는 현장 안내를 따라주세요.",
        "location": {
          "id": "1326171540",
          "name": "수내동가옥",
          "address": "경기 성남시 분당구 수내동 84",
          "x": 127.124314343972,
          "y": 37.3753519221218
        }
      },
      {
        "name": "호시",
        "location": {
          "id": "13693283",
          "name": "호시",
          "address": "경기 성남시 분당구 분당로53번길 14",
          "x": 127.1221964844766,
          "y": 37.38381654650998
        },
        "kind": "식사 · 60분",
        "note": "수내동 가옥을 본 뒤 서현역 쪽으로 걸어 초밥을 즐겨요. 중간 준비 시간을 확인하세요."
      },
      {
        "name": "황새울 공원",
        "kind": "쉼 · 30분",
        "note": "탄천 가까운 공원 벤치에서 다리를 쉬어가세요. 돌아갈 때는 수내역 방향을 확인해요.",
        "location": {
          "id": "8183302",
          "name": "황새울 공원",
          "address": "경기 성남시 분당구 황새울로 287",
          "x": 127.118222177095,
          "y": 37.3840043950735
        }
      },
      {
        "name": "올덴브라운",
        "location": {
          "id": "977779113",
          "name": "올덴브라운",
          "address": "경기 성남시 분당구 동판교로52번길 17-7",
          "x": 127.11524165045984,
          "y": 37.38650046821303
        },
        "kind": "카페 · 40분",
        "note": "황새울공원에서 판교 쪽으로 조금 더 걸어 커피와 바나나 푸딩을 나눠요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 4,165m, 70분. 식사와 카페 체류를 포함해 약 4시간 10분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 분당중앙공원의 과거 모습입니다. Jfranklee · 2007 · 축소 및 JPEG 압축 · Public domain",
    "legs": [
      {
        "mode": "도보",
        "minutes": "17"
      },
      {
        "mode": "도보",
        "minutes": "25"
      },
      {
        "mode": "도보",
        "minutes": "11"
      },
      {
        "mode": "도보",
        "minutes": "17"
      }
    ],
    "sources": [
      {
        "label": "수내동 가옥",
        "url": "https://snvision.seongnam.go.kr/ins_photo.html?f_uid=4389&mode=view&psc="
      },
      {
        "label": "분당중앙공원",
        "url": "https://access.visitkorea.or.kr/ms/detail.do?cotId=ee150592-b6c4-4a17-bbfc-23e0f87acd7b"
      },
      {
        "label": "카카오맵 · 분당중앙공원",
        "url": "https://place.map.kakao.com/21385097"
      },
      {
        "label": "카카오맵 · 수내동가옥",
        "url": "https://place.map.kakao.com/1326171540"
      },
      {
        "label": "카카오맵 · 황새울 공원",
        "url": "https://place.map.kakao.com/8183302"
      },
      {
        "label": "사진 원본 · Jfranklee",
        "url": "https://commons.wikimedia.org/wiki/File:Bundang_Central_Park.JPG"
      },
      {
        "label": "카카오맵 · 호시",
        "url": "https://place.map.kakao.com/13693283"
      },
      {
        "label": "호시 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=dVp4GRiqmUdt"
      },
      {
        "label": "카카오맵 · 올덴브라운",
        "url": "https://place.map.kakao.com/977779113"
      },
      {
        "label": "올덴브라운 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=LNLbO9EMw3MB"
      }
    ]
  },
  {
    "id": "recommended-seonyu",
    "title": "정수장에서 강 위의 다리로",
    "region": "선유도",
    "tag": "자연 속으로",
    "duration": "5시간",
    "image": "water",
    "desc": "물이 지나던 콘크리트 구조물 사이를 거닐다 선유교를 건너 양화의 강변에 닿아요.",
    "stops": [
      {
        "name": "온수반 선유도점",
        "location": {
          "id": "1213474277",
          "name": "온수반 선유도점",
          "address": "서울 영등포구 양평로22가길 6",
          "x": 126.89377678225296,
          "y": 37.538595139230736
        },
        "kind": "식사 · 60분",
        "note": "선유도역 근처에서 따뜻한 온반으로 배를 채우고 섬으로 건너가요."
      },
      {
        "name": "선유도공원",
        "kind": "정원 · 50분",
        "note": "수생식물과 옛 정수 시설이 어우러진 정원 길을 따라가요.",
        "location": {
          "id": "17163566",
          "name": "선유도공원",
          "address": "서울 영등포구 선유로 343",
          "x": 126.89985734444757,
          "y": 37.543673079231255
        }
      },
      {
        "name": "선유교",
        "kind": "전망 · 15분",
        "note": "다리 위에서 한강의 흐름을 바라봐요. 강풍이나 점검 시에는 통제 안내를 확인하세요.",
        "location": {
          "id": "7944676",
          "name": "선유교",
          "address": "서울 영등포구 양화동",
          "x": 126.896888509682,
          "y": 37.54340743245
        }
      },
      {
        "name": "카페진정성 한강편커피하우스",
        "location": {
          "id": "169086389",
          "name": "카페진정성 한강편커피하우스",
          "address": "서울 영등포구 선유로 313",
          "x": 126.900869139549,
          "y": 37.5401149854506
        },
        "kind": "카페 · 40분",
        "note": "양화대교 전망카페에서 한강을 보며 쉬어요. 강변에서 다리 위로 올라가는 진입로를 확인하세요."
      },
      {
        "name": "양화한강공원",
        "kind": "산책 · 30분",
        "note": "강변을 따라 걷되 자전거도로와 구분된 보행로를 이용하세요.",
        "location": {
          "id": "8143124",
          "name": "양화한강공원",
          "address": "서울 영등포구 노들로 221",
          "x": 126.90293825104,
          "y": 37.5378083426973
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 3,218m, 53분. 식사와 카페 체류를 포함해 약 4시간 8분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 선유교의 과거 모습입니다. Nesnad · 2005 · 축소 및 JPEG 압축 · CC BY 4.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "18"
      },
      {
        "mode": "도보",
        "minutes": "13"
      },
      {
        "mode": "도보",
        "minutes": "12"
      },
      {
        "mode": "도보",
        "minutes": "10"
      }
    ],
    "sources": [
      {
        "label": "양화한강공원",
        "url": "https://hangang.seoul.go.kr/www/contents/678.do?mid=486"
      },
      {
        "label": "선유교",
        "url": "https://parks.seoul.go.kr/story/news/detailView.do?bIdx=3252&key=2604070028"
      },
      {
        "label": "카카오맵 · 선유도공원",
        "url": "https://place.map.kakao.com/17163566"
      },
      {
        "label": "카카오맵 · 선유교",
        "url": "https://place.map.kakao.com/7944676"
      },
      {
        "label": "카카오맵 · 양화한강공원",
        "url": "https://place.map.kakao.com/8143124"
      },
      {
        "label": "사진 원본 · Nesnad",
        "url": "https://commons.wikimedia.org/wiki/File:Seonyudo_Park_-_historical_-_2005_June_6_various_-_04.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY 4.0",
        "url": "https://creativecommons.org/licenses/by/4.0"
      },
      {
        "label": "카카오맵 · 온수반 선유도점",
        "url": "https://place.map.kakao.com/1213474277"
      },
      {
        "label": "온수반 선유도점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=I2jC22SxxfHb"
      },
      {
        "label": "카카오맵 · 카페진정성 한강편커피하우스",
        "url": "https://place.map.kakao.com/169086389"
      },
      {
        "label": "카페진정성 한강편커피하우스 · 매장 정보",
        "url": "https://korean.visitseoul.net/restaurants/cafejinjungsung/KOP7byvis"
      }
    ]
  },
  {
    "id": "recommended-jongno",
    "title": "인사동 손길을 따라 걷는 골목",
    "region": "인사동",
    "tag": "가볍게 산책",
    "duration": "4시간",
    "image": "forest",
    "desc": "조계사의 단청에서 공예품 가게까지, 마음에 드는 색을 하나씩 찾아봐요.",
    "stops": [
      {
        "name": "조계사",
        "kind": "사찰 · 25분",
        "note": "대웅전 앞마당에서 단청과 나무를 바라봐요. 예불과 기도를 방해하지 않도록 조용히 걸어요.",
        "location": {
          "id": "14876832",
          "name": "조계사",
          "address": "서울 종로구 우정국로 55",
          "x": 126.98185608504004,
          "y": 37.57395881968132
        }
      },
      {
        "name": "쌈지길",
        "kind": "공예 · 45분",
        "note": "완만하게 이어지는 길을 따라 작은 공방과 가게를 구경해요. 매장마다 운영시간이 달라요.",
        "location": {
          "id": "7984319",
          "name": "쌈지길",
          "address": "서울 종로구 인사동길 44",
          "x": 126.984731319433,
          "y": 37.5743520602942
        }
      },
      {
        "name": "이문설농탕",
        "location": {
          "id": "24725293",
          "name": "이문설농탕",
          "address": "서울 종로구 우정국로 38-13",
          "x": 126.983907557385,
          "y": 37.5727337640939
        },
        "kind": "식사 · 60분",
        "note": "쌈지길을 둘러본 뒤 우정국로 쪽에서 설농탕 한 그릇을 즐겨요."
      },
      {
        "name": "결",
        "location": {
          "id": "517442171",
          "name": "결",
          "address": "서울 종로구 우정국로 26",
          "x": 126.9835749364385,
          "y": 37.57188858492207
        },
        "kind": "카페 · 40분",
        "note": "식당에서 종각 방향으로 조금 걸어 커피와 까눌레를 나눠봐요."
      },
      {
        "name": "남인사마당",
        "kind": "산책 · 20분",
        "note": "인사동길 남쪽까지 내려오며 눈에 남은 공예품 이야기를 나눠요.",
        "location": {
          "id": "24941134",
          "name": "남인사마당",
          "address": "서울 종로구 인사동길 6",
          "x": 126.98736374801648,
          "y": 37.571493514391584
        }
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,561m, 26분. 식사와 카페 체류를 포함해 약 3시간 36분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 조계사의 과거 모습입니다. Francisco Anzola · 2007 · 축소 및 JPEG 압축 · CC BY 2.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "6"
      },
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "2"
      },
      {
        "mode": "도보",
        "minutes": "11"
      }
    ],
    "sources": [
      {
        "label": "인사동",
        "url": "https://korean.visitseoul.net/palace/%EC%9D%B8%EC%82%AC%EB%8F%99-%EC%9A%B4%ED%98%84%EA%B6%81-%EC%BD%94%EC%8A%A4/KON000653"
      },
      {
        "label": "카카오맵 · 조계사",
        "url": "https://place.map.kakao.com/14876832"
      },
      {
        "label": "카카오맵 · 쌈지길",
        "url": "https://place.map.kakao.com/7984319"
      },
      {
        "label": "카카오맵 · 남인사마당",
        "url": "https://place.map.kakao.com/24941134"
      },
      {
        "label": "사진 원본 · Francisco Anzola",
        "url": "https://commons.wikimedia.org/wiki/File:Jogyesa_Temple_(1509839597).jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY 2.0",
        "url": "https://creativecommons.org/licenses/by/2.0"
      },
      {
        "label": "카카오맵 · 이문설농탕",
        "url": "https://place.map.kakao.com/24725293"
      },
      {
        "label": "이문설농탕 · 매장 정보",
        "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=352&vcontsId=100222"
      },
      {
        "label": "카카오맵 · 결",
        "url": "https://place.map.kakao.com/517442171"
      },
      {
        "label": "결 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=jCyby5i6FH4K"
      }
    ]
  },
  {
    "id": "recommended-namhan",
    "title": "남한산성 행궁에서 서문 능선까지",
    "region": "경기 광주 남한산성",
    "tag": "자연 속으로",
    "duration": "5시간",
    "image": "forest",
    "desc": "산속 행궁을 둘러보고 수어장대를 거쳐 서문까지 오르는 짧고 가파른 산행이에요.",
    "stops": [
      {
        "name": "두부공방",
        "location": {
          "id": "24875811",
          "name": "두부공방",
          "address": "경기 광주시 남한산성면 남한산성로 769-18",
          "x": 127.1845264911418,
          "y": 37.47721968047834
        },
        "kind": "식사 · 60분",
        "note": "행궁에 들어가기 전 두부 요리로 속을 채워요. 산행 전에 물도 준비하세요."
      },
      {
        "name": "남한산성 행궁",
        "kind": "역사 · 45분",
        "note": "유료 관람과 휴궁일을 확인해요. 해 지기 전 내려올 수 있게 오전 출발을 권해요.",
        "location": {
          "id": "8226318",
          "name": "남한산성 행궁",
          "address": "경기 광주시 남한산성면 산성리 935-1",
          "x": 127.18126133399002,
          "y": 37.479040266271404
        }
      },
      {
        "name": "수어장대",
        "kind": "산행 · 35분",
        "note": "경사가 큰 흙길과 계단이 있어요. 미끄럽거나 결빙된 날은 오르지 마세요.",
        "location": {
          "id": "7965620",
          "name": "수어장대",
          "address": "경기 광주시 남한산성면 산성리 815-1",
          "x": 127.176557778944,
          "y": 37.4798537906359
        }
      },
      {
        "name": "남한산성 서문",
        "kind": "전망 · 25분",
        "note": "성벽 안쪽에서 시야가 트이는 곳을 찾아봐요. 서문에서 출발지로 돌아가는 시간은 별도예요.",
        "location": {
          "id": "11308262",
          "name": "남한산성 서문",
          "address": "경기 광주시 남한산성면 남한산성로780번길 105",
          "x": 127.176071559616,
          "y": 37.4846442732564
        }
      },
      {
        "name": "카페 작은 숲",
        "location": {
          "id": "857666059",
          "name": "카페 작은 숲",
          "address": "경기 광주시 남한산성면 남한산성로780번길 45",
          "x": 127.18216466854822,
          "y": 37.481369784607416
        },
        "kind": "카페 · 40분",
        "note": "서문에서 산성 마을 쪽으로 내려와 따뜻한 음료로 쉬어요. 해 지기 전에 하산하세요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,991m, 65분. 식사와 카페 체류를 포함해 약 4시간 30분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진 · 남한산성 행궁 · Jocelyndurrey (2015) · CC BY-SA 4.0 · 크기 축소 및 JPEG 압축.",
    "legs": [
      {
        "mode": "도보",
        "minutes": "8"
      },
      {
        "mode": "도보",
        "minutes": "31"
      },
      {
        "mode": "도보",
        "minutes": "11"
      },
      {
        "mode": "도보",
        "minutes": "15"
      }
    ],
    "sources": [
      {
        "label": "남한산성 탐방로",
        "url": "https://www.gg.go.kr/namhansansung-2/contents/contents.do?ciIdx=1280&menuId=3494"
      },
      {
        "label": "행궁 관람",
        "url": "https://www.gg.go.kr/namhansansung-2/contents/contents.do?ciIdx=1274&menuId=3486"
      },
      {
        "label": "카카오맵 · 남한산성 행궁",
        "url": "https://place.map.kakao.com/8226318"
      },
      {
        "label": "카카오맵 · 수어장대",
        "url": "https://place.map.kakao.com/7965620"
      },
      {
        "label": "카카오맵 · 남한산성 서문",
        "url": "https://place.map.kakao.com/11308262"
      },
      {
        "label": "카카오맵 · 두부공방",
        "url": "https://place.map.kakao.com/24875811"
      },
      {
        "label": "두부공방 · 매장 정보",
        "url": "https://www.tabling.co.kr/place/677cd5de66de5f06988ffaa8"
      },
      {
        "label": "카카오맵 · 카페 작은 숲",
        "url": "https://place.map.kakao.com/857666059"
      },
      {
        "label": "카페 작은 숲 · 매장 정보",
        "url": "https://www.tabling.co.kr/place/677cd21566de5f06988910ad"
      },
      {
        "label": "사진 원본 · Jocelyndurrey",
        "url": "https://commons.wikimedia.org/wiki/File:%EC%99%B8%ED%96%89%EC%A0%84_(5).jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0"
      }
    ]
  },
  {
    "id": "recommended-children",
    "title": "능동 숲길에서 만나는 동물 친구들",
    "region": "능동",
    "tag": "자연 속으로",
    "duration": "4시간",
    "image": "forest",
    "desc": "어린이대공원 정문에서 옛 건축물을 지나 동물원까지 짧게 걸어요.",
    "stops": [
      {
        "name": "은혜즉석떡볶이",
        "location": {
          "id": "11354357",
          "name": "은혜즉석떡볶이",
          "address": "서울 광진구 광나루로 381-1",
          "x": 127.07232485191693,
          "y": 37.54813531833237
        },
        "kind": "식사 · 60분",
        "note": "세종대 쪽에서 짜장 양념 즉석떡볶이를 나눠 먹고 정문으로 걸어가요."
      },
      {
        "name": "서울어린이대공원 정문",
        "kind": "산책 · 20분",
        "note": "어린이대공원역 쪽 정문에서 안내도를 보고 동물원 관람 시간을 확인하세요.",
        "location": {
          "id": "18164729",
          "name": "서울어린이대공원 정문",
          "address": "서울 광진구 능동로 216",
          "x": 127.07630660918782,
          "y": 37.54938520021207
        }
      },
      {
        "name": "어린이대공원 꿈마루",
        "kind": "건축 · 20분",
        "note": "꿈마루의 넓은 지붕과 기둥을 바깥에서 바라봐요. 운영 중단이 공지된 식물원은 제외했어요.",
        "location": {
          "id": "17558625",
          "name": "어린이대공원 꿈마루",
          "address": "서울 광진구 능동로 216",
          "x": 127.07928272923,
          "y": 37.5492931396026
        }
      },
      {
        "name": "서울어린이대공원 동물원",
        "kind": "관람 · 55분",
        "note": "동물별 관람 가능 시간은 달라요. 먹이를 주지 말고 관람선 밖에서 지켜봐요.",
        "location": {
          "id": "17556470",
          "name": "서울어린이대공원 동물원",
          "address": "서울 광진구 능동 18",
          "x": 127.082318892024,
          "y": 37.5482386958136
        }
      },
      {
        "name": "데케드파크",
        "location": {
          "id": "2078095229",
          "name": "데케드파크",
          "address": "서울 광진구 자양로37길 55",
          "x": 127.085618147096,
          "y": 37.5487373047983
        },
        "kind": "카페 · 40분",
        "note": "동물원을 본 뒤 아차산역 방향으로 나와 브런치 카페에서 커피를 마셔요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,119m, 36분. 식사와 카페 체류를 포함해 약 3시간 51분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 서울어린이대공원 정문의 과거 모습입니다. Integral · 2011 · 축소 및 JPEG 압축 · CC BY-SA 3.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "10"
      },
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "7"
      },
      {
        "mode": "도보",
        "minutes": "12"
      }
    ],
    "sources": [
      {
        "label": "꿈마루",
        "url": "https://culture.seoul.go.kr/night/sub/viewSpot/view.do?listType=list&pageIndex=3&viewId=57"
      },
      {
        "label": "동물원",
        "url": "https://www.sisul.or.kr/open_content/childrenpark/guidance/animal/guide.jsp"
      },
      {
        "label": "식물원 운영 중단",
        "url": "https://www.sisul.or.kr/open_content/childrenpark/bbs/bbsMsgDetail.do?bcd=notice&msg_seq=8749"
      },
      {
        "label": "카카오맵 · 서울어린이대공원 정문",
        "url": "https://place.map.kakao.com/18164729"
      },
      {
        "label": "카카오맵 · 어린이대공원 꿈마루",
        "url": "https://place.map.kakao.com/17558625"
      },
      {
        "label": "카카오맵 · 서울어린이대공원 동물원",
        "url": "https://place.map.kakao.com/17556470"
      },
      {
        "label": "사진 원본 · Integral",
        "url": "https://commons.wikimedia.org/wiki/File:Seoul_Childrens_Grand_Park_Main_Gate.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 3.0",
        "url": "https://creativecommons.org/licenses/by-sa/3.0"
      },
      {
        "label": "카카오맵 · 은혜즉석떡볶이",
        "url": "https://place.map.kakao.com/11354357"
      },
      {
        "label": "은혜즉석떡볶이 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=j5p9o2fsghKj"
      },
      {
        "label": "카카오맵 · 데케드파크",
        "url": "https://place.map.kakao.com/2078095229"
      },
      {
        "label": "데케드파크 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=19roYTELUjlx"
      }
    ]
  },
  {
    "id": "recommended-seodaemun",
    "title": "독립문에서 기억을 따라 걷는 길",
    "region": "독립문",
    "tag": "문화 한 조각",
    "duration": "5시간",
    "image": "coffee",
    "desc": "석조문과 붉은 벽돌 옥사를 지나 공원에서 조용히 생각을 정리해요.",
    "stops": [
      {
        "name": "대성집",
        "location": {
          "id": "24448306",
          "name": "대성집",
          "address": "서울 종로구 사직로 5",
          "x": 126.96088845235445,
          "y": 37.572704956161914
        },
        "kind": "식사 · 60분",
        "note": "독립문 가까이에서 도가니탕으로 시작해요. 재료 소진과 휴무를 확인하세요."
      },
      {
        "name": "독립문",
        "kind": "역사 · 15분",
        "note": "독립문 앞에서 양쪽에 남은 영은문 주초를 찾아보세요.",
        "location": {
          "id": "7834307",
          "name": "독립문",
          "address": "서울 서대문구 통일로 251",
          "x": 126.959542648447,
          "y": 37.5724504220421
        }
      },
      {
        "name": "서대문형무소역사관",
        "kind": "전시 · 75분",
        "note": "관람권과 휴관일을 확인하고 전시관과 옥사를 차분히 둘러보세요.",
        "location": {
          "id": "7936297",
          "name": "서대문형무소역사관",
          "address": "서울 서대문구 통일로 251",
          "x": 126.95561222756633,
          "y": 37.574608694202475
        }
      },
      {
        "name": "서대문독립공원",
        "kind": "산책 · 25분",
        "note": "역사관에서 나와 공원 길을 걸으며 기억에 남는 이름을 되새겨봐요.",
        "location": {
          "id": "10495717",
          "name": "서대문독립공원",
          "address": "서울 서대문구 통일로 251",
          "x": 126.955398396095,
          "y": 37.5744058898155
        }
      },
      {
        "name": "프릳츠 독립문점",
        "location": {
          "id": "1078751364",
          "name": "프릳츠 독립문점",
          "address": "서울 종로구 통일로12길 24-1",
          "x": 126.960714682168,
          "y": 37.5737996072201
        },
        "kind": "카페 · 40분",
        "note": "독립공원에서 통일로 쪽으로 걸어가 빵과 커피를 골라요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 1,779m, 30분. 식사와 카페 체류를 포함해 약 4시간 5분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 독립문의 과거 모습입니다. Rtflakfizer · 2016 · 축소 및 JPEG 압축 · CC BY-SA 4.0",
    "legs": [
      {
        "mode": "도보",
        "minutes": "4"
      },
      {
        "mode": "도보",
        "minutes": "11"
      },
      {
        "mode": "도보",
        "minutes": "2"
      },
      {
        "mode": "도보",
        "minutes": "13"
      }
    ],
    "sources": [
      {
        "label": "서대문형무소역사관",
        "url": "https://www.much.go.kr/cooperation/net/sscm.do"
      },
      {
        "label": "서대문독립공원",
        "url": "https://parks.seoul.go.kr/park/detailView.do?key=2604070019&pIdx=30&tabTarget=1"
      },
      {
        "label": "카카오맵 · 독립문",
        "url": "https://place.map.kakao.com/7834307"
      },
      {
        "label": "카카오맵 · 서대문형무소역사관",
        "url": "https://place.map.kakao.com/7936297"
      },
      {
        "label": "카카오맵 · 서대문독립공원",
        "url": "https://place.map.kakao.com/10495717"
      },
      {
        "label": "사진 원본 · Rtflakfizer",
        "url": "https://commons.wikimedia.org/wiki/File:Seodaemun_Monument,_Seoul.jpg"
      },
      {
        "label": "사진 이용 조건 · CC BY-SA 4.0",
        "url": "https://creativecommons.org/licenses/by-sa/4.0"
      },
      {
        "label": "카카오맵 · 대성집",
        "url": "https://place.map.kakao.com/24448306"
      },
      {
        "label": "대성집 · 매장 정보",
        "url": "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=67971"
      },
      {
        "label": "카카오맵 · 프릳츠 독립문점",
        "url": "https://place.map.kakao.com/1078751364"
      },
      {
        "label": "프릳츠 독립문점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=Fo7alVkHnxc6"
      }
    ]
  },
  {
    "id": "recommended-koreanfolk",
    "title": "용인 민속촌에서 옛 마을 한 바퀴",
    "region": "용인",
    "tag": "문화 한 조각",
    "duration": "5시간",
    "image": "coffee",
    "desc": "마을의 집과 관아를 둘러본 뒤 세계 여러 지역의 생활문화를 만나봐요.",
    "stops": [
      {
        "name": "두부마당 민속촌점",
        "location": {
          "id": "8942318",
          "name": "두부마당 민속촌점",
          "address": "경기 용인시 기흥구 민속촌로 75",
          "x": 127.11283488689534,
          "y": 37.256392732039
        },
        "kind": "식사 · 60분",
        "note": "민속촌에 들어가기 전 두부보쌈을 나누고 입구까지 걸어요."
      },
      {
        "name": "한국민속촌",
        "kind": "민속 · 70분",
        "note": "입장권과 당일 운영표를 확인하고 초가와 기와집을 비교하며 걸어요.",
        "location": {
          "id": "8135083",
          "name": "한국민속촌",
          "address": "경기 용인시 기흥구 민속촌로 90",
          "x": 127.11980072025162,
          "y": 37.25961522542851
        }
      },
      {
        "name": "한국민속촌 관아",
        "kind": "건축 · 30분",
        "note": "관아의 마당을 둘러봐요. 행사로 동선이 달라질 수 있어 현장 표지를 따라주세요.",
        "location": {
          "id": "17580554",
          "name": "한국민속촌 관아",
          "address": "경기 용인시 기흥구 민속촌로 90",
          "x": 127.120834283342,
          "y": 37.2609242904852
        }
      },
      {
        "name": "한국민속촌 세계민속관",
        "kind": "전시 · 45분",
        "note": "세계민속관의 개방 시간을 먼저 확인해요. 문이 닫힌 날은 마을 안 전통 가옥을 더 둘러보세요.",
        "location": {
          "id": "19197283",
          "name": "한국 민속촌 세계민속관",
          "address": "경기 용인시 기흥구 민속촌로 90",
          "x": 127.117528436457,
          "y": 37.2576550322742
        }
      },
      {
        "name": "스타벅스 한국민속촌DT점",
        "location": {
          "id": "1762719124",
          "name": "스타벅스 한국민속촌DT점",
          "address": "경기 용인시 기흥구 사은로 110",
          "x": 127.11684032312,
          "y": 37.2558824611399
        },
        "kind": "카페 · 40분",
        "note": "민속촌 관람을 마치고 밖으로 나와 사은로 매장에서 쉬어가요. 재입장 조건을 먼저 확인하세요."
      }
    ],
    "sourceNote": "2026.12.22 확인 · 카카오맵 도보 약 2,676m, 42분. 식사와 카페 체류를 포함해 약 4시간 47분 예상해요. 대기 시간은 별도예요. 방문 전 휴무일과 주문 마감을 확인하세요. 대표 사진은 한국민속촌의 과거 모습입니다. Isaac Crumm at English Wikipedia · 2006 · 축소 및 JPEG 압축 · Public domain",
    "legs": [
      {
        "mode": "도보",
        "minutes": "13"
      },
      {
        "mode": "도보",
        "minutes": "5"
      },
      {
        "mode": "도보",
        "minutes": "11"
      },
      {
        "mode": "도보",
        "minutes": "13"
      }
    ],
    "sources": [
      {
        "label": "세계민속관",
        "url": "https://www.koreanfolk.co.kr/entertainment/exhibition/cmdeus7d3000x8gcwhomuhy8t"
      },
      {
        "label": "민속촌 운영 안내",
        "url": "https://koreanfolk.co.kr/operation"
      },
      {
        "label": "카카오맵 · 한국민속촌",
        "url": "https://place.map.kakao.com/8135083"
      },
      {
        "label": "카카오맵 · 한국민속촌 관아",
        "url": "https://place.map.kakao.com/17580554"
      },
      {
        "label": "카카오맵 · 한국 민속촌 세계민속관",
        "url": "https://place.map.kakao.com/19197283"
      },
      {
        "label": "사진 원본 · Isaac Crumm at English Wikipedia",
        "url": "https://commons.wikimedia.org/wiki/File:TightropewalkerKoreanFolkVillage.jpg"
      },
      {
        "label": "카카오맵 · 두부마당 민속촌점",
        "url": "https://place.map.kakao.com/8942318"
      },
      {
        "label": "두부마당 민속촌점 · 매장 정보",
        "url": "https://www.diningcode.com/profile.php?rid=JiaUJZki3mHP"
      },
      {
        "label": "카카오맵 · 스타벅스 한국민속촌DT점",
        "url": "https://place.map.kakao.com/1762719124"
      },
      {
        "label": "스타벅스 한국민속촌DT점 · 매장 정보",
        "url": "https://daejeon.ferrorium.com/p/cafe/1458440940"
      }
    ]
  }
];
const coverCredits=new Map([
  [recommended[0],{"url":"/assets/seoul-real.jpg","author":"Christian Bolz","year":2013,"license":"CC BY-SA 4.0","subject":"서울숲","index":0}],
  [recommended[1],{"url":"/assets/tongin-real.jpg","author":"Luvepoli","year":2015,"license":"CC BY-SA 4.0","subject":"통인시장","index":1}],
  [recommended[2],{"url":"/assets/deoksu-real.jpg","author":"Mobius6","year":2024,"license":"CC BY 4.0","subject":"덕수궁","index":1}],
  [recommended[3],{"url":"/assets/palace-real.jpg","author":"kallerna","year":"2022","license":"CC BY-SA 4.0","index":1,"subject":"경복궁 광화문"}],
  [recommended[4],{"url":"/assets/songdo-real.jpg","author":"José Carioca","year":"2021","license":"CC BY-SA 4.0","index":1,"subject":"송도센트럴파크"}],
  [recommended[5],{"url":"/assets/place-27212955.jpg","author":"Christophe95","year":"2018","license":"CC BY-SA 4.0","index":1,"subject":"석촌호수 동호"}],
  [recommended[6],{"url":"/assets/suwon-real.jpg","author":"잉여빵","year":"2011","license":"CC BY-SA 3.0","index":1,"subject":"화성행궁"}],
  [recommended[7],{"url":"/assets/anguk-real.jpg","author":"Jordan Wooley","year":"2008","license":"CC BY-SA 2.0","index":0,"subject":"창덕궁"}],
  [recommended[8],{"url":"/assets/incheon-real.jpg","author":"Mobius6","year":"2023","license":"CC BY-SA 4.0","index":0,"subject":"인천차이나타운"}],
  [recommended[9],{"url":"/assets/place-8638884.jpg","author":"Mark Froelich","year":"2012","license":"CC BY-SA 3.0","index":4,"subject":"흥인지문"}],
  [recommended[10],{"url":"/assets/olympic-real.jpg","author":"Asfreeas","year":"2013","license":"CC BY-SA 3.0","index":3,"subject":"한성백제박물관"}],
  [recommended[11],{"url":"/assets/ilsan-real.jpg","author":"travel oriented","year":"2013","license":"CC BY-SA 2.0","index":0,"subject":"일산호수공원"}],
  [recommended[12],{"url":"/assets/ichon-real.jpg","author":"Richard Mortel","year":"2018","license":"CC BY 2.0","index":3,"subject":"국립중앙박물관 거울못"}],
  [recommended[13],{"url":"/assets/place-8130030.jpg","author":"Vanessaliam","year":"2013","license":"CC BY-SA 3.0","index":1,"subject":"평화의공원"}],
  [recommended[14],{"url":"/assets/gwacheon-real.jpg","author":"Isaac Crumm","year":"2006","license":"Public domain","index":3,"subject":"서울대공원 장미원"}],
  [recommended[15],{"url":"/assets/namsan-real.jpg","author":"Pectus Solentis","year":"2009","license":"CC BY-SA 2.0 kr","index":1,"subject":"남산도서관"}],
  [recommended[16],{"url":"/assets/yeouido-real.jpg","author":"Wpcpey","year":"2016","license":"CC BY 4.0","index":0,"subject":"여의도공원"}],
  [recommended[17],{"url":"/assets/paju-real.jpg","author":"Rbtjd0201","year":"2008","license":"Public domain","index":0,"subject":"임진각관광지"}],
  [recommended[18],{"url":"/assets/hyehwa-real.jpg","author":"서울연구원","year":"2020","license":"CC BY 4.0","index":1,"subject":"마로니에공원"}],
  [recommended[19],{"url":"/assets/place-8373155.jpg","author":"Gaël Chardon","year":"2008","license":"CC BY-SA 2.0","index":0,"subject":"봉은사"}],
  [recommended[20],{"url":"/assets/bucheon-real.jpg","author":"hyolee2","year":"2014","license":"CC BY-SA 3.0","index":4,"subject":"한국만화박물관"}],
  [recommended[21],{"url":"/assets/place-11512319.jpg","author":"서울관광재단","year":"2022","license":"KOGL Type 1","index":0,"subject":"청계광장"}],
  [recommended[22],{"url":"/assets/magok-real.jpg","author":"Saewon108","year":"2019","license":"CC BY-SA 4.0","index":0,"subject":"서울식물원 주제원"}],
  [recommended[23],{"url":"/assets/bundang-real.jpg","author":"Jfranklee","year":"2007","license":"Public domain","index":0,"subject":"분당중앙공원"}],
  [recommended[24],{"url":"/assets/seonyu-real.jpg","author":"Nesnad","year":"2005","license":"CC BY 4.0","index":2,"subject":"선유교"}],
  [recommended[25],{"url":"/assets/jongno-real.jpg","author":"Francisco Anzola","year":"2007","license":"CC BY 2.0","index":0,"subject":"조계사"}],
  [recommended[26],{"url":"/assets/place-8226318.jpg","author":"Jocelyndurrey","year":"2015","license":"CC BY-SA 4.0","index":1,"subject":"남한산성 행궁"}],
  [recommended[27],{"url":"/assets/children-real.jpg","author":"Integral","year":"2011","license":"CC BY-SA 3.0","index":1,"subject":"서울어린이대공원 정문"}],
  [recommended[28],{"url":"/assets/seodaemun-real.jpg","author":"Rtflakfizer","year":"2016","license":"CC BY-SA 4.0","index":1,"subject":"독립문"}],
  [recommended[29],{"url":"/assets/koreanfolk-real.jpg","author":"Isaac Crumm at English Wikipedia","year":"2006","license":"Public domain","index":1,"subject":"한국민속촌"}]
]);
const placePhotos={
  "7834307": {
    "url": "/assets/seodaemun-real.jpg",
    "author": "Rtflakfizer",
    "year": "2016",
    "title": "File:Seodaemun Monument, Seoul.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Seodaemun_Monument,_Seoul.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "7936297": {
    "url": "/assets/place-7936297.jpg",
    "title": "File:서대문 형무소 전경.jpg",
    "author": "WaffenSS",
    "source": "https://commons.wikimedia.org/wiki/File:%EC%84%9C%EB%8C%80%EB%AC%B8_%ED%98%95%EB%AC%B4%EC%86%8C_%EC%A0%84%EA%B2%BD.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0",
    "year": "2008"
  },
  "7944676": {
    "url": "/assets/seonyu-real.jpg",
    "author": "Nesnad",
    "year": "2005",
    "title": "File:Seonyudo Park - historical - 2005 June 6 various - 04.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Seonyudo_Park_-_historical_-_2005_June_6_various_-_04.jpg",
    "license": "CC BY 4.0",
    "terms": "https://creativecommons.org/licenses/by/4.0"
  },
  "7947003": {
    "url": "/assets/place-7947003.jpg",
    "title": "File:20250409 석촌호수공원 6.jpg",
    "author": "Striker9498",
    "source": "https://commons.wikimedia.org/wiki/File:20250409_%EC%84%9D%EC%B4%8C%ED%98%B8%EC%88%98%EA%B3%B5%EC%9B%90_6.jpg",
    "license": "CC0",
    "terms": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "year": "2025"
  },
  "7965620": {
    "url": "/assets/place-7965620.jpg",
    "title": "File:수어장대전경.jpg",
    "author": "Black207",
    "source": "https://commons.wikimedia.org/wiki/File:%EC%88%98%EC%96%B4%EC%9E%A5%EB%8C%80%EC%A0%84%EA%B2%BD.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2015"
  },
  "7984319": {
    "url": "/assets/place-7984319.jpg",
    "title": "File:Seoul-Insadong-Ssamzie Market-01.jpg",
    "author": "Gaël Chardon from Paris, France",
    "source": "https://commons.wikimedia.org/wiki/File:Seoul-Insadong-Ssamzie_Market-01.jpg",
    "license": "CC BY-SA 2.0",
    "terms": "https://creativecommons.org/licenses/by-sa/2.0",
    "year": "2008"
  },
  "8055098": {
    "url": "/assets/paju-real.jpg",
    "author": "Rbtjd0201",
    "year": "2008",
    "title": "File:Imjingak 001.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Imjingak_001.jpg",
    "license": "Public domain",
    "terms": "https://commons.wikimedia.org/wiki/File:Imjingak_001.jpg"
  },
  "8128836": {
    "url": "/assets/tongin-real.jpg",
    "author": "Luvepoli",
    "year": 2015,
    "title": "File:Lunch cafe in Tongin Market.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Lunch_cafe_in_Tongin_Market.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "8128910": {
    "url": "/assets/place-8128910.jpg",
    "title": "File:Haneul-Park.jpg",
    "author": "Vanessaliam",
    "source": "https://commons.wikimedia.org/wiki/File:Haneul-Park.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0",
    "year": "2013"
  },
  "8130030": {
    "url": "/assets/place-8130030.jpg",
    "title": "File:Pyeonghwa (Peace) Park.jpg",
    "author": "Vanessaliam",
    "source": "https://commons.wikimedia.org/wiki/File:Pyeonghwa_(Peace)_Park.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0",
    "year": "2013"
  },
  "8135083": {
    "url": "/assets/koreanfolk-real.jpg",
    "author": "Isaac Crumm at English Wikipedia",
    "year": "2006",
    "title": "File:TightropewalkerKoreanFolkVillage.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:TightropewalkerKoreanFolkVillage.jpg",
    "license": "Public domain",
    "terms": "https://commons.wikimedia.org/wiki/File:TightropewalkerKoreanFolkVillage.jpg"
  },
  "8143124": {
    "url": "/assets/place-8143124.jpg",
    "title": "File:Tree and Snow (나무와 눈) - panoramio.jpg",
    "author": "골뱅이",
    "source": "https://commons.wikimedia.org/wiki/File:Tree_and_Snow_(%EB%82%98%EB%AC%B4%EC%99%80_%EB%88%88)_-_panoramio.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0",
    "year": "2010"
  },
  "8175657": {
    "url": "/assets/suwon-real.jpg",
    "author": "잉여빵",
    "year": "2011",
    "title": "File:화성행궁 팔달산에서.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%ED%99%94%EC%84%B1%ED%96%89%EA%B6%81_%ED%8C%94%EB%8B%AC%EC%82%B0%EC%97%90%EC%84%9C.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "8183302": {
    "url": "/assets/place-8183302.jpg",
    "title": "File:황새울공원 (7).jpg",
    "author": "Jocelyndurrey",
    "source": "https://commons.wikimedia.org/wiki/File:%ED%99%A9%EC%83%88%EC%9A%B8%EA%B3%B5%EC%9B%90_(7).jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2015"
  },
  "8190998": {
    "url": "/assets/ichon-real.jpg",
    "author": "Richard Mortel",
    "year": "2018",
    "title": "File:National Museum of Korea, Seoul (2) (40236586235).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:National_Museum_of_Korea,_Seoul_(2)_(40236586235).jpg",
    "license": "CC BY 2.0",
    "terms": "https://creativecommons.org/licenses/by/2.0"
  },
  "8193961": {
    "url": "/assets/place-8193961.jpg",
    "title": "File:Nightview of the Gwanghwamun Square 2024.jpg",
    "author": "서울관광재단",
    "source": "https://commons.wikimedia.org/wiki/File:Nightview_of_the_Gwanghwamun_Square_2024.jpg",
    "license": "KOGL Type 1",
    "terms": "https://www.kogl.or.kr/info/license.do?lCode=1",
    "year": "2024"
  },
  "8214304": {
    "url": "/assets/place-8214304.jpg",
    "title": "File:National Palace Museum of Korea 20240409 004.jpg",
    "author": "Mobius6",
    "source": "https://commons.wikimedia.org/wiki/File:National_Palace_Museum_of_Korea_20240409_004.jpg",
    "license": "CC BY 4.0",
    "terms": "https://creativecommons.org/licenses/by/4.0",
    "year": "2024"
  },
  "8218715": {
    "url": "/assets/place-8218715.jpg",
    "title": "File:국립현대미술관-야외.jpg",
    "author": "쟈본",
    "source": "https://commons.wikimedia.org/wiki/File:%EA%B5%AD%EB%A6%BD%ED%98%84%EB%8C%80%EB%AF%B8%EC%88%A0%EA%B4%80-%EC%95%BC%EC%99%B8.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
    "year": "2006"
  },
  "8226318": {
    "url": "/assets/place-8226318.jpg",
    "title": "File:외행전 (5).jpg",
    "author": "Jocelyndurrey",
    "source": "https://commons.wikimedia.org/wiki/File:%EC%99%B8%ED%96%89%EC%A0%84_(5).jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2015"
  },
  "8253524": {
    "url": "/assets/place-8253524.jpg",
    "title": "File:View of Jongno-gu from Naksan.JPG",
    "author": "오모군",
    "source": "https://commons.wikimedia.org/wiki/File:View_of_Jongno-gu_from_Naksan.JPG",
    "license": "CC BY 3.0",
    "terms": "https://creativecommons.org/licenses/by/3.0",
    "year": "2015"
  },
  "8373155": {
    "url": "/assets/place-8373155.jpg",
    "title": "File:Korea-Seoul-Bongeunsa-04.jpg",
    "author": "Gaël Chardon",
    "source": "https://commons.wikimedia.org/wiki/File:Korea-Seoul-Bongeunsa-04.jpg",
    "license": "CC BY-SA 2.0",
    "terms": "https://creativecommons.org/licenses/by-sa/2.0",
    "year": "2008"
  },
  "8465462": {
    "url": "/assets/place-8465462.jpg",
    "title": "File:Norak-dang, Unhyeongung - Seoul, Korea.JPG",
    "author": "Daderot.",
    "source": "https://commons.wikimedia.org/wiki/File:Norak-dang,_Unhyeongung_-_Seoul,_Korea.JPG",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0/",
    "year": "2006"
  },
  "8471638": {
    "url": "/assets/place-8471638.jpg",
    "title": "File:Korea Yongsan Family Park 20140421 01 (13939732142).jpg",
    "author": "Korea.net / Korean Culture and Information Service (Jeon Han)",
    "source": "https://commons.wikimedia.org/wiki/File:Korea_Yongsan_Family_Park_20140421_01_(13939732142).jpg",
    "license": "CC BY-SA 2.0",
    "terms": "https://creativecommons.org/licenses/by-sa/2.0",
    "year": "2014"
  },
  "8638884": {
    "url": "/assets/place-8638884.jpg",
    "title": "File:Heunginjimun Gate, Seoul, South Korea.jpg",
    "author": "Mark Froelich",
    "source": "https://commons.wikimedia.org/wiki/File:Heunginjimun_Gate,_Seoul,_South_Korea.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0",
    "year": "2012"
  },
  "8830150": {
    "url": "/assets/place-8830150.jpg",
    "title": "File:2026년 3월 2일에 찍은 국립중앙박물관 전경.jpg",
    "author": "Charcoalchoe25",
    "source": "https://commons.wikimedia.org/wiki/File:2026%EB%85%84_3%EC%9B%94_2%EC%9D%BC%EC%97%90_%EC%B0%8D%EC%9D%80_%EA%B5%AD%EB%A6%BD%EC%A4%91%EC%95%99%EB%B0%95%EB%AC%BC%EA%B4%80_%EC%A0%84%EA%B2%BD.jpg",
    "license": "CC0",
    "terms": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "year": "2026"
  },
  "10159904": {
    "url": "/assets/place-10159904.jpg",
    "title": "File:Aram Art Gallery.JPG",
    "author": "hyolee2",
    "source": "https://commons.wikimedia.org/wiki/File:Aram_Art_Gallery.JPG",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0",
    "year": ""
  },
  "10305191": {
    "url": "/assets/deoksu-real.jpg",
    "author": "Mobius6",
    "year": 2024,
    "title": "File:Deoksugung Palace 20240409 001.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Deoksugung_Palace_20240409_001.jpg",
    "license": "CC BY 4.0",
    "terms": "https://creativecommons.org/licenses/by/4.0/"
  },
  "10353868": {
    "url": "/assets/hyehwa-real.jpg",
    "author": "서울연구원",
    "year": "2020",
    "title": "File:마로니에공원.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%EB%A7%88%EB%A1%9C%EB%8B%88%EC%97%90%EA%B3%B5%EC%9B%90.jpg",
    "license": "CC BY 4.0",
    "terms": "https://creativecommons.org/licenses/by/4.0"
  },
  "10495717": {
    "url": "/assets/place-10495717.jpg",
    "title": "File:서대문독립공원의 모습.jpg",
    "author": "유자차",
    "source": "https://commons.wikimedia.org/wiki/File:%EC%84%9C%EB%8C%80%EB%AC%B8%EB%8F%85%EB%A6%BD%EA%B3%B5%EC%9B%90%EC%9D%98_%EB%AA%A8%EC%8A%B5.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2018"
  },
  "10507051": {
    "url": "/assets/place-10507051.jpg",
    "title": "File:Seoul Museum of Art (2014).jpg",
    "author": "Seoul Institute",
    "source": "https://commons.wikimedia.org/wiki/File:Seoul_Museum_of_Art_(2014).jpg",
    "license": "CC BY 4.0",
    "terms": "https://creativecommons.org/licenses/by/4.0",
    "year": "2014"
  },
  "10771162": {
    "url": "/assets/anguk-real.jpg",
    "author": "Jordan Wooley",
    "year": "2008",
    "title": "File:Changdeokgung-Injeongjeon.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Changdeokgung-Injeongjeon.jpg",
    "license": "CC BY-SA 2.0",
    "terms": "https://creativecommons.org/licenses/by-sa/2.0"
  },
  "11106477": {
    "url": "/assets/place-11106477.jpg",
    "title": "File:안중근의사기념관 사진.jpg",
    "author": "유상혀니",
    "source": "https://commons.wikimedia.org/wiki/File:%EC%95%88%EC%A4%91%EA%B7%BC%EC%9D%98%EC%82%AC%EA%B8%B0%EB%85%90%EA%B4%80_%EC%82%AC%EC%A7%84.jpg",
    "license": "CC BY 2.0 kr",
    "terms": "https://creativecommons.org/licenses/by/2.0/kr/deed.en",
    "year": "2019"
  },
  "11127467": {
    "url": "/assets/place-11127467.jpg",
    "title": "File:Cactus garden ILSan lake - panoramio.jpg",
    "author": "kykoh",
    "source": "https://commons.wikimedia.org/wiki/File:Cactus_garden_ILSan_lake_-_panoramio.jpg",
    "license": "CC BY 3.0",
    "terms": "https://creativecommons.org/licenses/by/3.0",
    "year": "2011"
  },
  "11308262": {
    "url": "/assets/place-11308262.jpg",
    "title": "File:Korea-Namhansanseong-07.jpg",
    "author": "Steve46814 (talk)",
    "source": "https://commons.wikimedia.org/wiki/File:Korea-Namhansanseong-07.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0",
    "year": "2008"
  },
  "11331488": {
    "url": "/assets/seoul-real.jpg",
    "author": "Christian Bolz",
    "year": 2013,
    "title": "File:Seoul Forest 서울숲.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Seoul_Forest_서울숲.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "11356267": {
    "url": "/assets/bucheon-real.jpg",
    "author": "hyolee2",
    "year": "2014",
    "title": "File:Korea Manhwa Museum.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Korea_Manhwa_Museum.JPG",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "11358098": {
    "url": "/assets/yeouido-real.jpg",
    "author": "Wpcpey",
    "year": "2016",
    "title": "File:Yeouido Park Pond 201604.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Yeouido_Park_Pond_201604.jpg",
    "license": "CC BY 4.0",
    "terms": "https://creativecommons.org/licenses/by/4.0"
  },
  "11387143": {
    "url": "/assets/place-11387143.jpg",
    "title": "File:2009-01-24 - North Side of Hwahongmun.JPG",
    "author": "Jpbarrass",
    "source": "https://commons.wikimedia.org/wiki/File:2009-01-24_-_North_Side_of_Hwahongmun.JPG",
    "license": "Public domain",
    "terms": "https://commons.wikimedia.org/wiki/File:2009-01-24_-_North_Side_of_Hwahongmun.JPG",
    "year": "2009"
  },
  "11512319": {
    "url": "/assets/place-11512319.jpg",
    "title": "File:Cheonggyecheon Stream in sunset.jpg",
    "author": "서울관광재단",
    "source": "https://commons.wikimedia.org/wiki/File:Cheonggyecheon_Stream_in_sunset.jpg",
    "license": "KOGL Type 1",
    "terms": "https://www.kogl.or.kr/info/license.do?lCode=1",
    "year": "2022"
  },
  "12678223": {
    "url": "/assets/gwacheon-real.jpg",
    "author": "Isaac Crumm",
    "year": "2006",
    "title": "File:SeoulGrandParkRoseGardenPainter.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:SeoulGrandParkRoseGardenPainter.jpg",
    "license": "Public domain",
    "terms": "https://commons.wikimedia.org/wiki/File:SeoulGrandParkRoseGardenPainter.jpg"
  },
  "12706268": {
    "url": "/assets/incheon-real.jpg",
    "author": "Mobius6",
    "year": "2023",
    "title": "File:Chinatown, incheon 20230430 002.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Chinatown,_incheon_20230430_002.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "12860036": {
    "url": "/assets/place-12860036.jpg",
    "title": "File:COEX Aqurium 2016.jpg",
    "author": "Wpcpey",
    "source": "https://commons.wikimedia.org/wiki/File:COEX_Aqurium_2016.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2016"
  },
  "12960848": {
    "url": "/assets/place-12960848.jpg",
    "title": "File:구인천일본제일은행지점2026.jpg",
    "author": "皓月旗",
    "source": "https://commons.wikimedia.org/wiki/File:%EA%B5%AC%EC%9D%B8%EC%B2%9C%EC%9D%BC%EB%B3%B8%EC%A0%9C%EC%9D%BC%EC%9D%80%ED%96%89%EC%A7%80%EC%A0%902026.jpg",
    "license": "CC BY 4.0",
    "terms": "https://creativecommons.org/licenses/by/4.0",
    "year": "2026"
  },
  "13577707": {
    "url": "/assets/songdo-real.jpg",
    "author": "José Carioca",
    "year": "2021",
    "title": "File:Songdo Central Park in 2021.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Songdo_Central_Park_in_2021.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "14876832": {
    "url": "/assets/jongno-real.jpg",
    "author": "Francisco Anzola",
    "year": "2007",
    "title": "File:Jogyesa Temple (1509839597).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Jogyesa_Temple_(1509839597).jpg",
    "license": "CC BY 2.0",
    "terms": "https://creativecommons.org/licenses/by/2.0"
  },
  "15163099": {
    "url": "/assets/place-15163099.jpg",
    "title": "File:광통교 (2015).jpg",
    "author": "문화재청",
    "source": "https://commons.wikimedia.org/wiki/File:%EA%B4%91%ED%86%B5%EA%B5%90_(2015).jpg",
    "license": "KOGL Type 1",
    "terms": "https://www.kogl.or.kr/info/license.do?lCode=1",
    "year": "2015"
  },
  "17163566": {
    "url": "/assets/place-17163566.jpg",
    "title": "File:Seonyudo Park.jpg",
    "author": "traveloriented",
    "source": "https://commons.wikimedia.org/wiki/File:Seonyudo_Park.jpg",
    "license": "CC BY-SA 2.0",
    "terms": "https://creativecommons.org/licenses/by-sa/2.0",
    "year": "2014"
  },
  "17556470": {
    "url": "/assets/place-17556470.jpg",
    "title": "File:Grant's zebra in Seoul Children's Park.jpg",
    "author": "Handan99",
    "source": "https://commons.wikimedia.org/wiki/File:Grant%27s_zebra_in_Seoul_Children%27s_Park.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2015"
  },
  "17580554": {
    "url": "/assets/place-17580554.jpg",
    "title": "File:Local Government Office.jpg",
    "author": "AnbyG",
    "source": "https://commons.wikimedia.org/wiki/File:Local_Government_Office.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2019"
  },
  "17806970": {
    "url": "/assets/namsan-real.jpg",
    "author": "Pectus Solentis",
    "year": "2009",
    "title": "File:남산도서관 전경.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%EB%82%A8%EC%82%B0%EB%8F%84%EC%84%9C%EA%B4%80_%EC%A0%84%EA%B2%BD.jpg",
    "license": "CC BY-SA 2.0 kr",
    "terms": "https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en"
  },
  "17924712": {
    "url": "/assets/place-17924712.jpg",
    "title": "File:Hanriver in Seoul.jpg",
    "author": "Jeong seolah",
    "source": "https://commons.wikimedia.org/wiki/File:Hanriver_in_Seoul.jpg",
    "license": "CC0",
    "terms": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "year": "2024"
  },
  "18164729": {
    "url": "/assets/children-real.jpg",
    "author": "Integral",
    "year": "2011",
    "title": "File:Seoul Childrens Grand Park Main Gate.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Seoul_Childrens_Grand_Park_Main_Gate.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "18619553": {
    "url": "/assets/palace-real.jpg",
    "author": "kallerna",
    "year": "2022",
    "title": "File:Gwanghwamun from National Museum of Korean Contemporary History.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Gwanghwamun_from_National_Museum_of_Korean_Contemporary_History.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "19529404": {
    "url": "/assets/place-19529404.jpg",
    "title": "File:Jjajangmyeon Museum, 2013.jpg",
    "author": "PuzzletChung",
    "source": "https://commons.wikimedia.org/wiki/File:Jjajangmyeon_Museum,_2013.jpg",
    "license": "CC0",
    "terms": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "year": "2013"
  },
  "20560529": {
    "url": "/assets/olympic-real.jpg",
    "author": "Asfreeas",
    "year": "2013",
    "title": "File:Seoul Baekje Museum front side2.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Seoul_Baekje_Museum_front_side2.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0"
  },
  "21385097": {
    "url": "/assets/bundang-real.jpg",
    "author": "Jfranklee",
    "year": "2007",
    "title": "File:Bundang Central Park.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Bundang_Central_Park.JPG",
    "license": "Public domain",
    "terms": "https://commons.wikimedia.org/wiki/File:Bundang_Central_Park.JPG"
  },
  "21631695": {
    "url": "/assets/place-21631695.jpg",
    "title": "File:Park No-su Art Museum.jpg",
    "author": "Jjw",
    "source": "https://commons.wikimedia.org/wiki/File:Park_No-su_Art_Museum.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2016"
  },
  "23209304": {
    "url": "/assets/place-23209304.jpg",
    "title": "File:Jeongdong-gil (정동길), One of the most popular pedestrian alleys in Seoul by the lovers.jpg",
    "author": "Joongwon Lee - SKKU DOA",
    "source": "https://commons.wikimedia.org/wiki/File:Jeongdong-gil_(%EC%A0%95%EB%8F%99%EA%B8%B8),_One_of_the_most_popular_pedestrian_alleys_in_Seoul_by_the_lovers.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2019"
  },
  "24725293": {
    "url": "/assets/place-24725293.jpg",
    "title": "File:Imun Seolnongtang 01.jpg",
    "author": "Seefooddiet",
    "source": "https://commons.wikimedia.org/wiki/File:Imun_Seolnongtang_01.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2024"
  },
  "25049860": {
    "url": "/assets/place-25049860.jpg",
    "title": "File:아름다운 방화수류정.jpg",
    "author": "Seungh",
    "source": "https://commons.wikimedia.org/wiki/File:%EC%95%84%EB%A6%84%EB%8B%A4%EC%9A%B4_%EB%B0%A9%ED%99%94%EC%88%98%EB%A5%98%EC%A0%95.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2017"
  },
  "26298671": {
    "url": "/assets/ilsan-real.jpg",
    "author": "travel oriented",
    "year": "2013",
    "title": "File:Goyang Lake Park.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Goyang_Lake_Park.jpg",
    "license": "CC BY-SA 2.0",
    "terms": "https://creativecommons.org/licenses/by-sa/2.0"
  },
  "26545925": {
    "url": "/assets/place-26545925.jpg",
    "title": "File:Malbok Tosokchon Samgyetang 03.jpg",
    "author": "Korea.net / Jeon Han",
    "source": "https://commons.wikimedia.org/wiki/File:Malbok_Tosokchon_Samgyetang_03.jpg",
    "license": "CC BY-SA 2.0",
    "terms": "https://creativecommons.org/licenses/by-sa/2.0",
    "year": "2016"
  },
  "26934379": {
    "url": "/assets/place-26934379.jpg",
    "title": "File:Autumn Seoul Olympic Park.jpg",
    "author": "Ziggymaster",
    "source": "https://commons.wikimedia.org/wiki/File:Autumn_Seoul_Olympic_Park.jpg",
    "license": "CC BY-SA 3.0",
    "terms": "https://creativecommons.org/licenses/by-sa/3.0",
    "year": "2003"
  },
  "27179264": {
    "url": "/assets/place-27179264.jpg",
    "title": "File:Imjingak pyunghwanuri.jpg",
    "author": "한국문화관광연구원",
    "source": "https://commons.wikimedia.org/wiki/File:Imjingak_pyunghwanuri.jpg",
    "license": "CC0",
    "terms": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "year": "2015"
  },
  "27212955": {
    "url": "/assets/place-27212955.jpg",
    "title": "File:Seokchon Lake.jpg",
    "author": "Christophe95",
    "source": "https://commons.wikimedia.org/wiki/File:Seokchon_Lake.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2018"
  },
  "27383851": {
    "url": "/assets/place-27383851.jpg",
    "title": "File:Gwangjangmarket mainentrance.jpg",
    "author": "Jocelyndurrey",
    "source": "https://commons.wikimedia.org/wiki/File:Gwangjangmarket_mainentrance.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2015"
  },
  "27459153": {
    "url": "/assets/place-27459153.jpg",
    "title": "File:문화비축기지 T1.jpg",
    "author": "베르니사주",
    "source": "https://commons.wikimedia.org/wiki/File:%EB%AC%B8%ED%99%94%EB%B9%84%EC%B6%95%EA%B8%B0%EC%A7%80_T1.jpg",
    "license": "CC BY 4.0",
    "terms": "https://creativecommons.org/licenses/by/4.0",
    "year": "2026"
  },
  "551924482": {
    "url": "/assets/place-551924482.jpg",
    "title": "File:Igansumun Gate.JPG",
    "author": "오모군",
    "source": "https://commons.wikimedia.org/wiki/File:Igansumun_Gate.JPG",
    "license": "CC BY 3.0",
    "terms": "https://creativecommons.org/licenses/by/3.0",
    "year": "2015"
  },
  "1128989913": {
    "url": "/assets/place-1128989913.jpg",
    "title": "File:성수동 260523 06.jpg",
    "author": "Aspere",
    "source": "https://commons.wikimedia.org/wiki/File:%EC%84%B1%EC%88%98%EB%8F%99_260523_06.jpg",
    "license": "CC0",
    "terms": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "year": "2026"
  },
  "1326171540": {
    "url": "/assets/place-1326171540.jpg",
    "title": "File:수내동 가옥 (1).jpg",
    "author": "Jocelyndurrey",
    "source": "https://commons.wikimedia.org/wiki/File:%EC%88%98%EB%82%B4%EB%8F%99_%EA%B0%80%EC%98%A5_(1).jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2015"
  },
  "1811870430": {
    "url": "/assets/place-1811870430.jpg",
    "title": "File:Seoul Museum of Korean Folk Music.jpg",
    "author": "오모군",
    "source": "https://commons.wikimedia.org/wiki/File:Seoul_Museum_of_Korean_Folk_Music.jpg",
    "license": "CC BY 3.0",
    "terms": "https://creativecommons.org/licenses/by/3.0",
    "year": "2019"
  },
  "2034985788": {
    "url": "/assets/magok-real.jpg",
    "author": "Saewon108",
    "year": "2019",
    "title": "File:서울식물원.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:%EC%84%9C%EC%9A%B8%EC%8B%9D%EB%AC%BC%EC%9B%90.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0"
  },
  "2104663194": {
    "url": "/assets/place-2104663194.jpg",
    "title": "File:별마당도서관.jpg",
    "author": "Hyerimwon",
    "source": "https://commons.wikimedia.org/wiki/File:%EB%B3%84%EB%A7%88%EB%8B%B9%EB%8F%84%EC%84%9C%EA%B4%80.jpg",
    "license": "CC BY-SA 4.0",
    "terms": "https://creativecommons.org/licenses/by-sa/4.0",
    "year": "2018"
  }
};
const samples=[...recommended,
{id:'seongsu-slow',title:'서두르지 않는 성수의 오후',region:'성수',tag:'감성 카페',duration:'4시간',desc:'커피 한 잔에서 시작해, 초록빛 산책으로 끝나는 하루.',image:'cafe',stops:[{name:'성수동 카페 거리',kind:'카페',note:'마음에 드는 카페에 들어가 오늘의 첫 커피를 골라요. 창가 자리에 앉아 잠시 쉬어도 좋아요.'},{name:'서울숲',kind:'산책',note:'정해진 길 없이 나무 그늘을 따라 걸어요. 함께 찍고 싶은 순간을 한 장 남겨보세요.'},{name:'뚝섬 한강공원',kind:'노을',note:'해 질 무렵 강변에 앉아 하루를 마무리해요. 돗자리와 가벼운 겉옷을 챙기면 좋아요.'}]},
{id:'yeonnam-walk',title:'골목마다, 연남의 작은 취향',region:'연남',tag:'가볍게 산책',duration:'3시간',desc:'작은 가게와 커피 향을 따라 걷는 느긋한 골목 여행.',image:'coffee',stops:[{name:'경의선숲길',kind:'산책',note:'숲길 벤치에서 만나 가볍게 산책을 시작해요.'},{name:'연남동 골목',kind:'구경',note:'눈길이 가는 작은 가게들을 천천히 둘러보세요.'},{name:'연남동 카페',kind:'카페',note:'오늘 발견한 것들을 이야기하며 쉬어가요.'}]},
{id:'seoul-forest',title:'초록 사이로 잠깐, 서울숲',region:'성수',tag:'자연 속으로',duration:'2시간',desc:'멀리 떠나지 않아도 괜찮은, 우리만의 작은 쉼표.',image:'forest',stops:[{name:'서울숲 입구',kind:'만남',note:'편한 신발을 신고 가볍게 만나요.'},{name:'서울숲 산책로',kind:'산책',note:'나무와 계절을 바라보며 천천히 걸어요.'},{name:'서울숲 주변 카페',kind:'카페',note:'산책 후 따뜻한 음료로 쉬어가요.'}]},
{id:'bukchon-art',title:'오래된 풍경, 새로운 이야기',region:'안국',tag:'문화 한 조각',duration:'4시간',desc:'전시와 오래된 골목 사이, 나란히 쌓이는 대화.',image:'coffee',stops:[{name:'국립현대미술관 서울',kind:'전시',note:'방문 전 공식 홈페이지에서 전시와 휴관일을 확인해요.'},{name:'삼청동 거리',kind:'산책',note:'마음에 드는 공간을 발견하며 천천히 걸어요.'},{name:'안국역 주변 카페',kind:'카페',note:'오늘 가장 기억에 남는 작품을 이야기해요.'}]},
{id:'hangang-evening',title:'노을을 기다리는 우리의 방식',region:'여의도',tag:'자연 속으로',duration:'3시간',desc:'강바람, 작은 피크닉, 그리고 길게 남는 저녁.',image:'water',stops:[{name:'여의도 한강공원',kind:'피크닉',note:'편히 앉을 자리와 가벼운 간식을 준비해요.'},{name:'한강 산책로',kind:'산책',note:'강을 따라 걸으며 물빛이 달라지는 순간을 기다려요.'},{name:'여의나루역',kind:'마무리',note:'한 정거장 더 걷고 싶다면 함께 다음 길을 정해보세요.'}]},
{id:'seochon-coffee',title:'비 오는 날엔, 서촌의 창가',region:'서촌',tag:'감성 카페',duration:'3시간',desc:'따뜻한 커피와 책 한 권이면 충분한 하루.',image:'cafe',stops:[{name:'서촌 책방',kind:'책방',note:'서로에게 읽어주고 싶은 문장 하나를 골라요.'},{name:'서촌 카페',kind:'카페',note:'창밖을 바라보며 여유롭게 쉬어가요.'},{name:'통인시장',kind:'먹거리',note:'방문 전 운영 여부를 확인하고 가벼운 먹거리를 함께 골라요.'}]}
];
// Device records remain independent of the signed-in library.
let member=null,libraryUnavailable=false,libraryBusy=false,shareView=null,routeNumber=0;
const online=/^https?:$/.test(location.protocol);
const previewHost=()=>location.hostname==='127.0.0.1'||location.hostname==='localhost';
const accountIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/></svg>';
const cloudIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18a5 5 0 0 1-.5-10A7 7 0 0 1 19 9a4.5 4.5 0 1 1 0 9Z"/><path d="m9 12 2 2 4-4"/></svg>';
const authPath=(logout=false)=>'/' +(logout?'signout':'signin')+'-with-chatgpt?return_to='+encodeURIComponent('/'+(logout?'#mine':location.hash));
const draftPrefix=()=>member?'datetrip-draft:'+member.key+':':'datetrip-draft:';
const cloudPhoto=p=>typeof p==='string'&&/^\/api\/library\/(?:courses\/custom-[a-f0-9-]{36}|shared\/[a-f0-9]{32})\/photo\/(?:cover|[0-7])\?v=\d+$/.test(p);
async function libraryRequest(path='',method='GET',body){
  const headers={'Accept':'application/json'};
  if(method!=='GET'){
    if(!member)throw Error('로그인한 계정을 확인해 주세요.');
    headers['X-Datetrip-Account']=member.key;
    if(body)headers['Content-Type']='application/json';
  }
  let res,data;
  try{
    res=await fetch('/api/library'+path,{method,headers,body:body?JSON.stringify(body):undefined,
      cache:'no-store',signal:AbortSignal.timeout(!path&&method==='GET'?8000:25000)});
    data=await res.json();
  }catch{throw Error('연결을 확인한 뒤 다시 시도해 주세요.')}
  if(!res.ok)throw Object.assign(Error(data.error||'저장소에 연결할 수 없어요.'),{status:res.status});
  return data;
}
function showAccountButton(){
  const slot=document.querySelector('#account-access');
  if(!online||!slot)return;
  slot.innerHTML=member?`<button id="account-button" aria-label="내 계정">${accountIcon}<span>내 계정</span></button>`:
    libraryUnavailable?'<button data-reload>다시 연결</button>':`<a href="${esc(authPath())}" target="_top">${accountIcon}로그인</a>`;
  slot.querySelector('#account-button')?.addEventListener('click',showAccount);
  slot.querySelector('[data-reload]')?.addEventListener('click',()=>location.reload());
}
function localCandidates(){
  const data=readStore(courseKey,[]);
  const marks=readStore(bookmarkKey,[]);
  const local=Array.isArray(data)?data.filter(validCourse):[];
  const picks=samples.filter(c=>Array.isArray(marks)&&marks.includes(c.id)&&!saved.includes(c.id));
  return [...local,...picks];
}
function showAccount(){
  const dialog=document.querySelector('#account-dialog');
  dialog.innerHTML=`<button class="icon close" aria-label="닫기">${icon('close')}</button>
    <h2>${previewHost()?'미리보기 계정':'내 계정'}</h2>
    <p class="account-email">${esc(window.DateTripBeta?.profile.nickname||member.email)}</p>
    <div class="account-tally"><div>나의 코스<strong>${mine.length}개</strong></div><div>저장한 코스<strong>${saved.length}개</strong></div><div>공유 중<strong>${mine.filter(c=>c._share).length}개</strong></div></div>
    <p>${previewHost()?'로컬 테스트 계정입니다. 이 서버에서만 보관돼요.':'같은 ChatGPT 계정으로 로그인하면 다른 기기에서도 코스와 사진을 열 수 있어요.'}</p>
    <a class="button primary" href="#mine">나의 코스 보기</a>
    ${localCandidates().length?'<button class="button outline" data-bring>이 브라우저의 기록 가져오기</button>':''}
    <div class="support-links"><a href="#settings">계정 설정</a><a href="#places">저장한 장소</a><a href="#help">문의함</a>${window.DateTripBeta?.admin?'<a href="#manage">운영 관리</a>':''}</div>
    <a class="signout" href="${esc(authPath(true))}" target="_top">로그아웃</a>`;
  dialog.querySelector('.close').onclick=()=>dialog.close();
  dialog.querySelector('a.button').onclick=()=>dialog.close();
  const bring=dialog.querySelector('[data-bring]');
  if(bring)bring.onclick=()=>{dialog.close();showImports()};
  if(!dialog.open)dialog.showModal();
}
function accountPanel(){
  if(!online)return '';
  if(libraryUnavailable)return '<div class="library-panel"><p>계정에 연결할 수 없어 이 브라우저의 기록만 표시해요.</p><button class="button outline" data-connect>다시 연결</button></div>';
  if(!member)return `<div class="library-panel"><div><strong>이 브라우저에 보관 중</strong><p>로그인 없이도 사진을 선택해 공유할 수 있어요. 로그인하면 계정에 코스를 복사할 수 있어요.</p></div>
    <a class="button outline" href="${esc(authPath())}" target="_top">${previewHost()?'테스트 계정 로그인':'ChatGPT로 로그인'}</a></div>`;
  const local=localCandidates().length,live=mine.filter(c=>c._share).length;
  return `<div class="library-panel"><div><strong>${cloudIcon}${previewHost()?'미리보기 계정':'내 계정에 보관 중'}</strong>
    <p>나의 코스 ${mine.length}개 · 공유 중 ${live}개 · 저장한 코스 ${saved.length}개</p></div>
    ${local?`<button class="button outline" data-import-local>이 브라우저의 기록 ${local}개 살펴보기</button>`:'<button class="button outline" data-account>계정 관리</button>'}</div>`;
}
async function startLibrary(){
  if(!online){route();return}
  libraryBusy=true;
  // A fresh home visit can show public recommendations before we know whose library to use.
  const browseFirst=!location.hash&&!window.history?.state?.listing;
  if(browseFirst){
    home();
    updateNavigation();
  }else showLibraryLoading();
  try{
    const result=await libraryRequest();
    if(result.account){
      member=result.account;mine=result.courses;saved=result.saved;
    }
  }catch{libraryUnavailable=true}
  await window.DateTripBeta?.init();
  libraryBusy=false;
  if(browseFirst&&!location.hash&&document.querySelector('#search')){
    refreshLibrary();
    if(window.DateTripBeta?.featured&&document.querySelector('.quick-find')){
      document.querySelector('.quick-find').innerHTML='<span>추천 지역</span>'+window.DateTripBeta.featured.slice(0,3).map(c=>`<button data-near="${esc(c.region)}">${esc(c.region)}</button>`).join('');
    }
    showAccountButton();
    updateCount();
    updateFilters();
    renderCards();
  }else route();
  window.DateTripBeta?.resume();
  if(storageIssue)toast('브라우저 저장 내용을 읽을 수 없어요. 저장 설정을 확인해주세요.');
  else if(libraryUnavailable)toast('계정 연결을 확인할 수 없어 이 브라우저의 기록을 열었어요.');
}
function showLibraryLoading(){
  main.innerHTML='<div class="shell loading" role="status">코스를 불러오고 있어요…</div>';
}
let refreshSeq=0;
async function refreshMember(){
  if(libraryBusy||saving)return;
  const seq=++refreshSeq;
  try{
    const data=await libraryRequest();
    if(seq!==refreshSeq||saving)return;
    if(data.account?.key!==member?.key){keepDraft();location.reload();return}
    if(shareView&&mode==='detail'){
      const token=shareView,turn=routeNumber;
      try{await libraryRequest('/shared/'+token)}
      catch(error){
        if(seq===refreshSeq&&turn===routeNumber&&shareView===token&&error.status===404){
          document.querySelector('#share-dialog').close();
          route();
        }
      }
      return;
    }
    if(!member||mode==='create')return;
    mine=data.courses;saved=data.saved;syncBookmarks();
    if(Object.hasOwn(listingNames,mode)){
      renderCards();
      const panel=document.querySelector('.library-panel');
      if(panel)panel.outerHTML=accountPanel();
    }
    if(mode==='detail'&&!shared&&activeCourse?._revision){
      const current=mine.find(c=>c.id===activeCourse.id);
      if(current?._revision!==activeCourse._revision||current?._share!==activeCourse._share){
        document.querySelector('#share-dialog').close();route();
      }
    }
  }catch{if(member)toast('최신 내용을 확인하지 못했어요. 연결을 확인해 주세요.')}
}
function syncOtherTabs(){
  refreshSeq++;
  try{localStorage.setItem('datetrip-refresh',crypto.randomUUID())}catch{}
}
// Only retain photos for the draft currently being edited in this tab.
const editorPhotos=new WeakMap();
async function readCoursePhoto(path){
  const result=await fetch(path,{cache:'no-store',signal:AbortSignal.timeout(18000)});
  if(!result.ok)throw Object.assign(Error('사진을 불러오지 못했어요. 공유 상태를 확인하거나 코스를 다시 열어 주세요.'),{status:result.status});
  if(result.headers.get('content-type')!=='image/jpeg')throw Error('사진을 확인해 주세요.');
  const bytes=new Uint8Array(await result.arrayBuffer());
  const value='data:image/jpeg;base64,'+btoa(Array.from(bytes,b=>String.fromCharCode(b)).join(''));
  if(!validPhoto(value))throw Error('사진을 확인해 주세요.');
  return value;
}
function cacheEditorPhotos(owner){
  const paths=[owner,...owner.stops].map(s=>s.photo).filter(cloudPhoto);
  if(!paths.length)return;
  const cache=new Map(); // Key by original URL so photos follow reordered stops.
  editorPhotos.set(owner,cache);
  for(const path of new Set(paths)){
    readCoursePhoto(path).then(photo=>{
      if(draft!==owner)return;
      cache.set(path,photo);
      if(JSON.stringify(owner)!==draftStart)scheduleDraft();
    }).catch(()=>{if(draft===owner)cache.set(path,null)}).finally(()=>{
      if(draft!==owner)return;
      [owner,...owner.stops].forEach((s,i)=>{
        if(s.photo!==path)return;
        const key=i?'stop-'+(i-1):'cover';
        const slot=document.querySelector('#preview-'+key);
        if(slot)slot.innerHTML=photoPreview(s,key);
      });
    });
  }
}
function draftSnapshot(owner){
  const snapshot=structuredClone(owner), cache=editorPhotos.get(owner);
  if(cache)for(const target of [snapshot,...snapshot.stops]){
    if(cache.get(target.photo))target.photo=cache.get(target.photo);
  }
  return snapshot;
}

async function resolvePhotos(source,{copyDraft=false}={}){
  const course=structuredClone(source);
  delete course._share;delete course._revision;delete course._policy;
  const missing=[];
  await Promise.all([course,...course.stops].map(async (target,i)=>{
    if(!cloudPhoto(target.photo))return;
    try{target.photo=await readCoursePhoto(target.photo)}
    catch(error){
      if(error.status!==404||!copyDraft)throw error;
      missing[i]=i?i+'번째 장소 '+target.name:'대표 사진';
      delete target.photo;
    }
  }));
  if(missing.length){
    const labels=missing.filter(Boolean).join(', ');
    if(!confirm('이전 사진을 찾을 수 없어요.\n'+labels+'\n\n이 사진을 제외하고 새 사본을 저장할까요? 취소하면 사진을 다시 선택할 수 있어요.')){
      throw Error('초안을 유지했어요. 다음 사진을 다시 선택해 주세요. '+labels);
    }
  }
  return course;
}
async function putMemberCourse(course,revision=0,{expectedShare=null,copyDraft=false}={}){
  const ready=await resolvePhotos(course,{copyDraft});
  const result=await libraryRequest('/courses/'+encodeURIComponent(course.id),'PUT',{course:ready,revision,expectedShare});
  mine=[result.course,...mine.filter(c=>c.id!==course.id)];
  syncOtherTabs();
  return result.course;
}
async function changeBookmark(id,add){
  await libraryRequest('/bookmarks/'+encodeURIComponent(id),add?'PUT':'DELETE');
  saved=add?[...new Set([id,...saved])]:saved.filter(s=>s!==id);
  syncBookmarks();syncOtherTabs();
  if(mode==='saved')renderCards();
  const panel=document.querySelector('.library-panel');
  if(panel)panel.outerHTML=accountPanel();
}
async function copyToLibrary(source,bookmark=false){
  const copy=await resolvePhotos(source);
  copy.id='custom-'+crypto.randomUUID();
  if(member){
    await putMemberCourse(copy);
    if(bookmark){
      try{await changeBookmark(copy.id,true)}catch{return {id:copy.id,partial:true}}
    }
  }else{
    const ok=await updateLibrary(()=>{
      if(!storeCourse(copy))return false;
      if(bookmark&&!storeBookmarks([...saved,copy.id]))return 'copy-only';
      return true;
    });
    if(!ok)return null;
    syncBookmarks();return {id:copy.id,partial:ok==='copy-only'};
  }
  return {id:copy.id};
}
async function duplicateCourse(source,bookmark=false){
  const page=location.hash;
  try{
    const copy=await copyToLibrary(source,bookmark);
    if(!copy)return;
    if(location.hash===page){originList='mine';location.hash='trip/'+copy.id}
    toast(copy.partial?'사본은 저장했지만 북마크하지 못했어요.':'나의 코스에 새 사본을 저장했어요.');
  }catch(e){toast(e.message)}
}
function showImports(){
  if(!member)return;
  const dialog=document.querySelector('#account-dialog'),local=localCandidates();
  const marks=readStore(bookmarkKey,[]);
  dialog.innerHTML=`<button class="icon close" aria-label="닫기">${icon('close')}</button><h2>가져올 기록 선택</h2>
    <p>${esc(member.email)} 계정에 내 코스와 사진은 사본으로, 기본 코스는 북마크로 저장해요. 이 브라우저의 원본은 유지돼요.</p>
    <div class="device-list">${local.map((c,i)=>`<label><input type="checkbox" value="${i}"><img src="${esc(coursePhoto(c))}" alt=""><span>${esc(c.title)}<small>${esc(c.region)} · ${samples.includes(c)?'북마크':'코스 사본'}</small></span></label>`).join('')}</div>
    <p role="status"></p><button class="button primary" data-copy-local disabled>선택한 기록 가져오기</button>`;
  const submit=dialog.querySelector('[data-copy-local]'),close=dialog.querySelector('.close'),status=dialog.querySelector('[role=status]');
  const checks=[...dialog.querySelectorAll('input')];
  const count=()=>{submit.disabled=!checks.some(x=>x.checked&&!x.disabled)};
  close.onclick=()=>dialog.close();
  checks.forEach(x=>x.onchange=count);
  submit.onclick=async()=>{
    const selection=checks.filter(x=>x.checked&&!x.disabled);
    submit.disabled=close.disabled=true;
    const available=checks.filter(x=>!x.disabled);
    checks.forEach(x=>x.disabled=true);
    dialog.oncancel=e=>e.preventDefault();
    let done=0;
    for(const x of selection){
      const c=local[Number(x.value)];status.textContent=`${done+1}/${selection.length}개 가져오는 중…`;
      try{
        let result;
        if(samples.includes(c)){await changeBookmark(c.id,true);result={id:c.id}}
        else result=await copyToLibrary(c,Array.isArray(marks)&&marks.includes(c.id));
        if(!result)break;
        x.disabled=true;x.checked=false;done++;
        x.closest('label').querySelector('small').textContent=result.partial?'가져옴 · 북마크 실패':'가져옴';
      }catch(e){status.textContent=e.message;break}
    }
    if(done===selection.length)status.textContent=`${done}개를 계정에 저장했어요.`;
    available.forEach(x=>x.disabled=selection.slice(0,done).includes(x));
    dialog.oncancel=null;close.disabled=false;count();
    if(mode==='mine'||mode==='saved')home();
  };
  dialog.showModal();
}
async function openShared(token,turn){
  mode='detail';originList='explore';
  updateNavigation();
  document.title='공유 코스 — 데이트립';
  main.innerHTML='<div class="shell loading" role="status">공유 코스를 불러오고 있어요…</div>';
  try{
    if(!/^[a-f0-9]{32}$/.test(token)||!online)throw Error('이 사이트에서 열 수 없는 링크예요.');
    const result=await libraryRequest('/shared/'+token);
    if(turn!==routeNumber)return;
    shareView=token;shared=result.course;detail(shared);
    document.title=shared.title+' — 데이트립';
    main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }catch(e){
    if(turn!==routeNumber)return;
    document.title='공유 코스를 열 수 없어요 — 데이트립';
    const guest=!member&&e.status===404;
    const login=guest?`<p>로그인이 필요한 링크일 수 있어요. 로그인 후에도 열리지 않으면 보낸 사람에게 새 링크를 요청해 주세요.</p><a class="button outline" href="${esc(authPath())}" target="_top">로그인 후 다시 열기</a>`:'';
    main.innerHTML=`<div class="shell subpage"><div class="empty"><h1>공유 코스를 열 수 없어요</h1><p>${esc(e.message)}</p>${login}<a href="#" class="button primary">코스 둘러보기</a></div></div>`;
    main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }
}
function prepareDeviceShare(title,url){
  const send=document.querySelector('#device-share');
  const message=document.querySelector('#share-feedback');
  message.textContent=url&&previewHost()?'미리보기 링크는 이 기기에서만 열려요. 다른 기기로 보낼 때는 코스 파일을 이용해 주세요.':'';
  const data={title,url};
  let canSend=!!url&&!previewHost()&&typeof navigator!=='undefined'&&typeof navigator.share==='function';
  if(canSend&&navigator.canShare){
    try{canSend=navigator.canShare(data)}catch{canSend=false}
  }
  send.hidden=!canSend;
  send.onclick=canSend?async()=>{
    message.textContent='';
    send.disabled=true;
    try{
      await navigator.share(data);
    }catch(error){
      if(error.name!=='AbortError')message.textContent='공유 창을 열지 못했어요. 링크를 복사해 전달해 주세요.';
    }finally{send.disabled=false}
  }:null;
}
function showLinkOptions(c,token,canControl){
  const dialog=document.querySelector('#share-dialog'),field=document.querySelector('#share-url');
  const intro=document.querySelector('#share-intro'),note=document.querySelector('#share-photo-note');
  const copy=document.querySelector('#copy-link'),actions=document.querySelector('#link-actions');
  dialog.querySelector('h2').textContent=token?'코스 링크 공유':'공유 링크 만들기';

  note.textContent=canControl?'코스를 수정하거나 공유를 중지하면 기존 링크는 닫혀요. 이미 저장한 사본은 유지됩니다.':'받은 코스를 바꾸려면 먼저 사본으로 저장해 주세요.';
  field.value=token?location.origin+location.pathname+'#s/'+token:'';
  prepareDeviceShare(c.title,field.value);
  copy.hidden=field.hidden=document.querySelector('label[for="share-url"]').hidden=!token;
  document.querySelector('#export-course').onclick=()=>exportCourse(c);
  actions.innerHTML=canControl?`<button class="button ${token?'outline danger':'primary'}">${token?'공유 중지':'공유 링크 만들기'}</button>`:'';
  const policy=c._policy;
  intro.textContent=!canControl?'보낸 사람이 허용한 내용만 보여요. 링크를 전달하기 전에 보낸 사람에게 확인해 주세요.':token?(policy?`${policy.signed?'로그인 필요':'링크 보유자'} · 사진 ${policy.photos?'포함':'제외'} · 장소 메모 ${policy.notes?'포함':'제외'} · ${new Date(policy.expires).toLocaleString('ko-KR')} 만료`:'기존 링크 · 로그인 필요 · 사진과 메모 포함'):'장소, 주소, 할 일, 코스 소개와 경로를 공유해요. 사이트 접근 권한이 필요하며 상대방은 사본을 저장할 수 있어요.';
  if(canControl&&!token&&actions.insertAdjacentHTML){
    actions.insertAdjacentHTML('afterbegin','<fieldset class="sharing"><legend>공유 범위</legend><label><input type="checkbox" name="pics"> 사진 포함</label><label><input type="checkbox" name="notes"> 장소 메모 포함</label><label><input type="checkbox" name="login" checked> 로그인한 사람만</label><label>유효 기간 <select name="days"><option value="1">하루</option><option value="7" selected>7일</option><option value="30">30일</option></select></label></fieldset>');
    actions.querySelector('[name=login]').addEventListener('change',event=>{
      note.textContent=event.target.checked?'로그인한 링크 수신자가 사본을 보관할 수 있어요.':'사이트 방문 권한이 있는 누구나 링크로 볼 수 있어요. 공개 사이트에서는 로그인 없이도 열립니다. 이미 저장한 사본은 회수할 수 없어요.';
    });
  }
  const control=actions.querySelector('button');
  if(control)control.onclick=async()=>{
    if(!token&&actions.querySelector('[name=login]')?.checked===false&&!confirm('로그인 제한을 해제할까요? 링크를 전달받은 사람도 선택한 내용과 위치를 보관할 수 있어요.'))return;
    if(token&&!confirm('공유를 중지할까요? 이 링크로는 코스와 사진을 다시 열 수 없어요.'))return;
    control.disabled=true;
    try{
      const data=await libraryRequest('/courses/'+c.id+'/share',token?'DELETE':'POST',{revision:c._revision,token,photos:!!actions.querySelector('[name=pics]')?.checked,notes:!!actions.querySelector('[name=notes]')?.checked,signed:actions.querySelector('[name=login]')?.checked!==false,days:Number(actions.querySelector('[name=days]')?.value)});
      if(!token)window.DateTripBeta?.track('share');
      mine=mine.map(x=>x.id===c.id?data.course:x);
      syncOtherTabs();
      if(activeCourse?.id===c.id&&!shared){
        activeCourse=data.course;
        const action=main.querySelector('[data-share]');
        if(action)action.innerHTML=icon('share')+(data.course._share?'공유 관리':'링크 공유');
      }
      if(dialog.open&&actions.contains(control)){
        if(token){dialog.close();toast('공유를 중지했어요.')}
        else showLinkOptions(data.course,data.course._share,true);
      }
    }catch(e){note.textContent=e.message;control.disabled=false}
  };
  if(!dialog.open)dialog.showModal();
}
async function saveMemberForm(course,base,copy){
  const editing=draft;
  const original=base&&!copy?JSON.parse(base):null;
  const revision=original?original._revision:0;
  try{
    let expectedShare=null;
    if(original){
      const {course:latest}=await libraryRequest('/courses/'+encodeURIComponent(course.id));
      if(draft!==editing)return false;
      if(latest._revision!==revision)throw Object.assign(Error('원본이 변경됐어요.'),{status:409});
      expectedShare=latest._share;
      if(expectedShare){
        const message=expectedShare===original._share?'변경 사항을 저장하면 이전 공유 링크가 닫혀요.':'편집 중에 새 공유 링크가 만들어졌어요. 저장하면 이 링크가 닫혀요.';
        if(!confirm(message+' 원본을 수정할까요?')){
          keepDraft();
          document.querySelector('#course-form').inert=false;
          showSaveChoice('공유 링크를 유지했어요. 변경 사항은 새 사본으로 보관할 수 있어요.','copy');
          return false;
        }
      }
    }
    await putMemberCourse(course,revision,{expectedShare,copyDraft:copy});
    return true;
  }catch(e){
    if(draft!==editing){toast(e.message);return false}
    document.querySelector('#course-form').inert=false;
    keepDraft();
    if(original&&(e.status===409||e.status===404)){
      showSaveChoice('다른 탭이나 기기에서 코스 또는 공유 상태가 바뀌었어요. 원본을 유지하고 작성한 내용을 사본으로 남길 수 있어요.','copy');
    }else showSaveChoice(e.message,copy&&!copyOnly?'copy':undefined);
    return false;
  }
}
async function removeMemberCourse(course){
  if(!confirm('“'+course.title+'” 코스와 사진을 계정에서 삭제할까요? 공유 링크도 닫히며 삭제한 내용은 복구할 수 없어요.'))return;
  try{
    await libraryRequest('/courses/'+course.id,'DELETE',{revision:course._revision});
    mine=mine.filter(x=>x.id!==course.id);saved=saved.filter(x=>x!==course.id);
    try{sessionStorage.removeItem(draftPrefix()+'edit:'+course.id)}catch{}
    syncOtherTabs();syncBookmarks();
    if(activeCourse===course)location.hash='mine';
    toast('계정에서 코스를 삭제했어요.');
  }catch(e){toast(e.message)}
}

let storageIssue=false;
function readStore(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{storageIssue=true;return fallback}}
const transportModes=['미정','도보','자전거','자동차','대중교통','택시'];
const validPhoto=p=>p==null||(typeof p==='string'&&p.length<=160000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(p));
const coursePhoto=c=>coverCredits.get(c)?.url||c.photo||`/assets/${c.image}.jpg`;
function validCourse(c){return c&&validPhoto(c.photo)&&(c.legs===undefined||(Array.isArray(c.legs)&&c.legs.length===c.stops?.length-1&&c.legs.every(l=>l&&transportModes.includes(l.mode)&&typeof l.minutes==='string'&&/^(|[1-9][0-9]{0,3})$/.test(l.minutes)&&Number(l.minutes)<=1440)))&&typeof c.id==='string'&&c.id.length<100&&typeof c.title==='string'&&c.title.length>0&&c.title.length<=70&&typeof c.region==='string'&&c.region.length<=30&&typeof c.desc==='string'&&c.desc.length<=250&&typeof c.tag==='string'&&c.tag.length<=30&&typeof c.duration==='string'&&c.duration.length<=30&&['cafe','coffee','forest','water'].includes(c.image)&&Array.isArray(c.stops)&&c.stops.length>=2&&c.stops.length<=8&&c.stops.every(s=>s&&validPhoto(s.photo)&&(s.location===undefined||(s.location&&typeof s.location.name==='string'&&s.location.name.length<=100&&typeof s.location.address==='string'&&s.location.address.length<=200&&Number.isFinite(s.location.x)&&Math.abs(s.location.x)<=180&&Number.isFinite(s.location.y)&&Math.abs(s.location.y)<=90))&&typeof s.name==='string'&&s.name.length>0&&s.name.length<=70&&typeof s.note==='string'&&s.note.length<=300&&typeof s.kind==='string'&&s.kind.length<=30)}
const courseKey='datetrip-courses', bookmarkKey='datetrip-saved';
let mine=[], saved=[], shared=null, mode='explore', category='전체', query='', region='전체 지역';
let draft=null, editBase=null, toastTimer;
const main=document.querySelector('main');
const allCourses=()=>[...mine,...samples].filter((c,i,a)=>a.findIndex(x=>x.id===c.id)===i);
function refreshLibrary(){
  if(member)return;
  storageIssue=false;
  const courses=readStore(courseKey,[]), bookmarks=readStore(bookmarkKey,[]);
  if(!Array.isArray(courses)||!courses.every(validCourse)||!Array.isArray(bookmarks)||!bookmarks.every(x=>typeof x==='string'))storageIssue=true;
  mine=Array.isArray(courses)?courses.filter(validCourse):[];
  saved=Array.isArray(bookmarks)?bookmarks.filter(x=>typeof x==='string'):[];
}
function persist(key,value){
  try{localStorage.setItem(key,JSON.stringify(value));return true}
  catch{toast('저장 공간을 확인해 주세요. 나의 코스에서 파일로 백업한 뒤 오래된 코스를 삭제할 수 있어요.');return false}
}
// Read and update under one origin-wide lock, including file imports and bookmarks.
async function updateLibrary(change){
  const write=()=>{
    refreshLibrary();
    if(storageIssue){toast('기존 기록을 읽지 못해 저장을 중단했어요. 브라우저 저장 설정을 확인해주세요.');return false}
    return change();
  };
  try{
    if(typeof navigator!=='undefined' && navigator.locks)return await navigator.locks.request('datetrip-library',write);
    return write();
  }catch{toast('저장소를 열 수 없어요. 잠시 후 다시 시도해주세요.');return false}
}
function storeCourse(course){
  const next=[course,...mine.filter(x=>x.id!==course.id)];
  if(!persist(courseKey,next))return false;
  mine=next;
  return true;
}
function storeBookmarks(next){
  if(!persist(bookmarkKey,next))return false;
  saved=next;
  return true;
}
function toast(msg){const el=document.querySelector('#toast');el.textContent=msg;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),3500)}
function updateCount(){document.querySelector('#saved-count').textContent=saved.length}
function syncBookmarks(){
  updateCount();
  document.querySelectorAll('[data-save]').forEach(b=>{
    if(b.hasAttribute('data-copy'))return;
    const on=saved.includes(b.dataset.save);
    b.setAttribute('aria-pressed',String(on));
    b.setAttribute('aria-label',b.dataset.title+' '+(on?'저장 취소':'저장'));
    if(b.classList.contains('detail-save'))b.innerHTML=icon('bookmark')+(on?'저장됨':'코스 저장');
  });
}
async function saveCourse(id){
  const incoming=shared?.id===id ? shared : null;
  const add=!saved.includes(id);
  const page=location.hash;
  if(incoming&&(shareView||member))return duplicateCourse(incoming,true);
  if(member){
    try{await changeBookmark(id,add);if(add)window.DateTripBeta?.track('save_course');toast(add?'계정에 저장했어요.':'저장을 취소했어요.')}
    catch(e){toast(e.message)}
    return;
  }
  let copy;
  const ok=await updateLibrary(()=>{
    if(incoming){
      copy={...incoming,id:'custom-'+crypto.randomUUID()};
      if(!storeCourse(copy))return false;
      if(!storeBookmarks([...saved,copy.id]))return 'copy-only';
      return true;
    }
    if(!allCourses().some(c=>c.id===id))return false;
    return storeBookmarks(add?[...new Set([...saved,id])]:saved.filter(x=>x!==id));
  });
  if(!ok)return;
  syncBookmarks();
  if(copy){
    if(location.hash===page)location.hash='trip/'+copy.id;
    toast(ok==='copy-only'?'사본은 나의 코스에 저장했지만 북마크하지 못했어요.':'나의 코스에 새 사본을 저장했어요.');
  }else{
    if(mode==='saved')renderCards();
    toast(add?'저장한 코스에 담았어요.':'저장을 취소했어요.');
  }
}
window.addEventListener('storage',e=>{
  if(online&&e.key==='datetrip-refresh'){refreshMember();return}
  if(member||libraryBusy)return;
  if(e.key!==null&&e.key!==courseKey&&e.key!==bookmarkKey)return;
  refreshLibrary();
  syncBookmarks();
  if(['explore','saved','mine'].includes(mode))renderCards();
});
const shortTags={'전체':'전체','가볍게 산책':'산책','감성 카페':'카페','자연 속으로':'자연','문화 한 조각':'문화'};
const listingNames={explore:'코스 발견',saved:'저장한 코스',mine:'나의 코스'};
const listState={};
let durationFilter='',showExamples=false,originList='explore',activeCourse=null;
const listHash=name=>name==='explore'?'#':'#'+name;
const isExample=c=>samples.includes(c)&&!recommended.includes(c);
function stopNames(c,limit=c.stops.length){
  const stops=c.stops.slice(0,limit).map(s=>`<span>${esc(s.name)}</span>`);
  if(c.stops.length>limit)stops.push(`<span>외 ${c.stops.length-limit}곳</span>`);
  return stops.join(icon('arrow'));
}
function card(c){
  const link='#trip/'+encodeURIComponent(c.id),on=saved.includes(c.id);
  const badge=isExample(c)?'예시 코스':mine.includes(c)?(c._share?'링크 공유 중':member?'나만 보기':'나의 코스'):'추천 코스';
  const modes=[...new Set((c.legs||[]).map(l=>l.mode))];
  const transport=c.stops.every(s=>s.location)&&modes.length&&!modes.includes('미정')?modes.join(' · '):'지도 미완성';
  return `<article class="card">
    <div class="card-cover">
      <a href="${link}" tabindex="-1" aria-hidden="true"><img src="${esc(coursePhoto(c))}" alt="" loading="lazy"></a>
      <button class="save" ${libraryBusy?'disabled':''} data-title="${esc(c.title)}" data-save="${esc(c.id)}" aria-label="${esc(c.title)} ${on?'저장 취소':'저장'}" aria-pressed="${on}">${icon('bookmark')}</button>
      <span class="location-label">${icon('pin')}${esc(c.region)}</span>
    </div>
    <div class="card-info"><span>${badge}</span> · ${esc(c.tag)}</div>
    <h3><a href="${link}">${esc(c.title)}</a></h3>
    <div class="route-line">${stopNames(c,3)}</div>
    <div class="card-bottom">${icon('clock')}${esc(c.duration)}<span>장소 ${c.stops.length}곳</span><span>${esc(transport)}</span></div>
  </article>`;
}
function matchesCourse(c){
  const haystack=[c.title,c.desc,c.tag,c.region,...c.stops.flatMap(s=>[s.name,s.kind,s.location?.address,s.kind.startsWith("식사")?"맛집 식당":""])].join(' ').toLowerCase().replace(/\s/g,'');
  return (category==='전체'||c.tag===category)&&(region==='전체 지역'||c.region===region)&&
    (!durationFilter||c.duration===durationFilter)&&query.toLowerCase().trim().split(/\s+/).every(word=>haystack.includes(word));
}
function emptyState(filtered){
  const title=filtered?'조건에 맞는 코스가 없어요':mode==='mine'?'아직 만든 코스가 없어요':'저장한 코스가 없어요';
  const hint=filtered?'검색어를 줄이거나 다른 조건으로 찾아보세요.':mode==='mine'?'좋아하는 장소를 두 곳 이상 골라 코스를 만들어 보세요.':'코스 사진의 북마크를 누르면 여기에 모여요.';
  return `<div class="empty"><h3>${title}</h3><p>${hint}</p>${filtered?'<button class="button outline" data-reset>검색 조건 초기화</button>':mode==='mine'?'<a class="button primary" href="#create">첫 코스 만들기</a>':'<a class="button outline" href="#">코스 둘러보기</a>'}</div>`;
}
function renderCards(){
  const pool=mode==='mine'?mine:mode==='saved'?allCourses().filter(c=>saved.includes(c.id)):[...(window.DateTripBeta?.featured||recommended),...mine,...samples.filter(isExample)];
  const filtered=!!(query.trim()||category!=='전체'||region!=='전체 지역'||durationFilter);
  const results=pool.filter(matchesCourse);
  const examples=mode==='explore'?results.filter(isExample):[];
  const primary=mode==='explore'?results.filter(c=>!isExample(c)):results;
  const expanded=filtered||showExamples;
  const count=primary.length+(expanded?examples.length:0);
  const extra=examples.length?`<div class="examples">
    ${filtered?'<h3>예시 코스</h3>':`<button class="button outline" data-examples aria-expanded="${expanded}" aria-controls="example-list">예시 코스 ${examples.length}개 ${expanded?'접기':'더 보기'} ${icon(expanded?'up':'down')}</button>`}
    <div id="example-list" ${expanded?'':'hidden'}><p class="note">코스 만들기를 위한 예시예요. 사진은 분위기 참고용이며 경로 지도는 제공되지 않아요.</p>
    <div class="cards">${expanded?examples.map(card).join(''):''}</div></div>
  </div>`:'';
  document.querySelector('#results').innerHTML=results.length?`<div class="cards">${primary.map(card).join('')}</div>${extra}`:emptyState(filtered);
  document.querySelector('#result-count').textContent=`${count}개`;
  document.querySelector('#clear-filters').hidden=!filtered;
  document.querySelector('#listing-title').textContent=filtered?'검색 결과':mode==='explore'&&!mine.length&&!expanded?'오늘의 추천 코스':'전체 코스';
  document.querySelector('#search-feedback').textContent=filtered?`검색 결과 ${count}개`:'';
}
function updateFilters(){
  const regionNames=[...new Set(['전체 지역',...allCourses().map(c=>c.region),region])];
  const times=[...new Set(['2시간','3시간','4시간','5시간','하루 종일',...allCourses().map(c=>c.duration),durationFilter])].filter(Boolean);
  document.querySelector('#region').innerHTML=regionNames.map(t=>`<option ${region===t?'selected':''}>${esc(t)}</option>`).join('');
  document.querySelector('#duration-filter').innerHTML='<option value="">모든 시간</option>'+times.map(t=>`<option ${durationFilter===t?'selected':''}>${esc(t)}</option>`).join('');
}
function home(){
  const discover=mode==='explore';
  const search=`<form role="search" class="search" id="find-course">
    ${icon('search')}<input type="search" id="search" aria-label="지역, 장소 또는 코스 검색" placeholder="지역, 장소, 코스 이름 검색" value="${esc(query)}" maxlength="100">
    <button class="button primary">검색</button></form><span id="search-feedback" class="sr-only" role="status"></span>`;
  const hero=discover?`<section class="hero"><div class="shell hero-inner">
    <img class="walk-art" src="/assets/seoul-walk.jpg" alt="" fetchpriority="high">
    <div class="hero-copy"><h1>오늘은 어디를<br>함께 걸을까요?</h1>
    ${search}<div class="quick-find"><span>추천 지역</span>${(window.DateTripBeta?.featured||recommended).slice(0,3).map(c=>`<button data-near="${esc(c.region)}">${esc(c.region)}</button>`).join('')}</div></div>
  </div></section>`:`<div class="shell library"><h1>${listingNames[mode]}</h1>${search}</div>`;
  main.innerHTML=`${hero}<section id="discover" tabindex="-1" class="shell discovery">
    ${discover?'':accountPanel()}${mode==='saved'||mode==='mine'?'<a class="button outline small places-link" href="#places">저장한 장소 보기</a>':''}
    ${mode==='mine'&&online?'<button class="button outline small places-link" data-guest-links>비회원 공유 관리</button>':''}
    <div class="section-heading"><h2><span id="listing-title"></span> <span id="result-count"></span></h2>
    <button id="clear-filters" data-reset hidden>${icon('reset')}초기화</button></div>
    <div class="filters"><div class="chips" role="group" aria-label="코스 분위기">
    ${['전체','가볍게 산책','감성 카페','자연 속으로','문화 한 조각'].map(t=>`<button class="chip" data-category="${t}" aria-label="${t}" aria-pressed="${category===t}"><span>${t}</span><span aria-hidden="true">${shortTags[t]}</span></button>`).join('')}</div>
    <div class="selects"><label>${icon('pin')}<select id="region" aria-label="지역 선택"></select></label>
    <label>${icon('clock')}<select id="duration-filter" aria-label="소요 시간"></select></label></div></div>
    ${mode==='mine'?'<details class="import-course"><summary>코스 파일 가져오기</summary><label for="import-course">데이트립에서 내보낸 JSON 파일을 선택하세요.</label><input id="import-course" type="file" accept=".json,application/json"></details>':''}
    <div id="results"></div>
    ${discover||online?'':'<p class="note">이 브라우저에 보관돼요. 다른 기기로 옮길 때는 코스 상세에서 사진 포함 파일을 내려받으세요.</p>'}
  </section>${discover?`<section class="shell invite"><div><h2>나만의 산책길을 기록해 보세요</h2><p>장소마다 사진과 메모를 더하고 함께 갈 사람에게 공유하세요.</p></div><a class="button outline" href="#create">코스 만들기 ${icon('arrow')}</a></section>`:''}`;
  updateFilters();
  renderCards();
  document.querySelector('#search').addEventListener('input',e=>{query=e.target.value;renderCards()});
  document.querySelector('#find-course').addEventListener('submit',e=>{e.preventDefault();window.DateTripBeta?.track(document.querySelector('#results .card')?'search':'no_results');jumpTo('discover')});
  document.querySelector('#region').addEventListener('change',e=>{region=e.target.value;renderCards()});
  document.querySelector('#duration-filter').addEventListener('change',e=>{durationFilter=e.target.value;renderCards()});
}
function jumpTo(id){
  const target=document.querySelector('#'+id);
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
}
function sourcePanel(c){
  if(!Array.isArray(c.sources))return '';
  const links=c.sources.slice(0,20).filter(x=>x&&typeof x.label==='string'&&typeof x.url==='string'&&/^https:\/\//.test(x.url));
  return `<details class="course-sources"><summary>코스와 사진 출처</summary><p>${esc(typeof c.sourceNote==='string'?c.sourceNote:'')}</p><div>${links.map(x=>`<a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.label)} ${icon('external')}</a>`).join('')}</div></details>`;
}
function stopMedia(c,s){
  if(s.photo&&s.photo!==c.photo)return `<img class="stop-photo" src="${esc(s.photo)}" alt="${esc(s.name)} 사진" loading="lazy">`;
  if(!coverCredits.has(c)||!s.location)return '';
  const p=Object.hasOwn(placePhotos,s.location.id)?placePhotos[s.location.id]:null;
  if(!p){
    const query=encodeURIComponent(s.location.name+' '+s.location.address);
    return `<a class="photo-search" href="https://search.naver.com/search.naver?where=image&amp;query=${query}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.name)} 사진 네이버에서 검색">${icon('camera')} 네이버에서 사진 검색 ${icon('external')}</a>`;
  }
  const label=p.license==='KOGL Type 1'?'공공누리 제1유형':p.license;
  return `<figure class="place-media"><img class="stop-photo" src="${esc(p.url)}" alt="${esc(s.name)}${p.year?' · '+esc(p.year):''}" loading="lazy" decoding="async">
    <figcaption><a href="${esc(p.source)}" target="_blank" rel="noopener noreferrer" title="${esc(p.title)}">${esc(p.author)}${p.year?' · '+esc(p.year):''} ${icon('external')}</a>
    <a href="${esc(p.terms)}" target="_blank" rel="noopener noreferrer">${esc(label)}</a><span>축소·JPEG 압축</span></figcaption></figure>`;
}
function timelineStop(c,s,i){
  const leg=c.legs?.[i],placeId=s.location?.id;
  const storeInfo=coverCredits.has(c)&&c.sources?.find(link=>link.label===s.name+' · 매장 정보'&&link.url.startsWith('https://'));
  const href=typeof placeId==='string'&&/^\d+$/.test(placeId)?'https://place.map.kakao.com/'+placeId:'https://map.kakao.com/?q='+encodeURIComponent(s.location?.name||c.region+' '+s.name);
  return `<article class="stop">
    <span class="stop-number">${i+1}</span><h3>${esc(s.name)}</h3><span class="stop-kind">${esc(s.kind)}</span>
    ${stopMedia(c,s)}
    ${s.note?`<p>${esc(s.note)}</p>`:''}
    <a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${icon('pin')}${esc(s.location?.address||'카카오맵에서 장소 검색')} ${icon('external')}</a>
    ${storeInfo?`<a href="${esc(storeInfo.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(s.name)} 매장 정보">매장 정보 ${icon('external')}</a>`:''}
    <button class="keep-place" data-keep="${i}">＋ 장소 저장</button>
    ${i<c.stops.length-1?`<div class="travel-summary" data-travel-summary="${i}">다음 장소까지 · ${esc(leg?.mode||'미정')}${leg?.minutes?` · 예상 약 ${esc(leg.minutes)}분`:''}</div>`:''}
  </article>`;
}
function detail(c){
  if(!c){notFound();return}
  activeCourse=c;
  window.DateTripBeta?.track('open_course');
  const credit=coverCredits.get(c),editable=!shared&&mine.includes(c),example=isExample(c);
  const hasMap=c.stops.some(s=>s.location)&&window.DateTripMaps;
  const mapReady=c.stops.every(s=>s.location)&&c.legs?.every(l=>l.mode!=='미정');
  const photoShare=!member&&!shareView&&!samples.includes(c)&&hasPhotos(c);
  const label=credit?'추천 코스':example?'예시 코스':shared?'공유받은 코스':'나의 코스';
  const attribution=credit?`${esc(credit?.subject||c.stops[0].name)} · ${esc(credit.author)}, ${esc(credit.year)} · ${esc(credit.license)}`:c.photo?'등록한 대표 사진':'분위기 참고 사진';
  main.innerHTML=`<section class="shell subpage">
    <a class="back" href="${listHash(originList)}">${icon('back')}${listingNames[originList]}${originList==='explore'?'으로':'로'} 돌아가기</a>
    <div class="detail-grid">
      <div class="overview">
        <figure class="detail-photo"><img class="detail-image" src="${esc(coursePhoto(c))}" alt="${credit?esc(credit?.subject||c.stops[0].name):c.photo?esc(c.title)+' 대표 사진':''}"><figcaption>${attribution}</figcaption></figure>
        <div class="detail-region">${icon('pin')}${esc(c.region)} <span>${label}</span></div>
        <h1 class="page-title" tabindex="-1" id="course-title">${esc(c.title)}</h1>
        <div class="route-line">${stopNames(c)}</div>
        <div class="detail-meta"><span>${icon('clock')} 체류 포함 ${esc(c.duration)}</span><span>장소 ${c.stops.length}곳</span><span>${esc(c.tag)}</span></div>
        <div class="detail-actions">
          <button class="button primary" data-add-plan>＋ 내 여행에 담기</button>
          ${hasMap?`<button class="button primary" data-jump="course-map-title">${icon('map')}${mapReady?'전체 지도 보기':'등록 위치 보기'}</button>`:''}
          <button class="button outline detail-save" data-title="${esc(c.title)}" data-save="${esc(c.id)}" ${shared?'data-copy':'aria-pressed="'+saved.includes(c.id)+'"'}>${icon('bookmark')}${shared?'사본으로 저장':saved.includes(c.id)?'저장됨':'코스 저장'}</button>
          <button class="button outline" data-share="${esc(c.id)}">${icon('share')}${photoShare&&(!online||!editable)?'링크 공유 · 사진 제외':c._share?'공유 관리':'링크 공유'}</button>
          ${photoShare?'<button class="button outline" data-export>사진 포함 파일</button>':''}
          ${editable?`<button class="button outline" data-edit="${esc(c.id)}">코스 수정</button>`:''}
        </div>
        <p class="lead">${esc(c.desc)}</p>
        ${!example&&!mapReady?'<p class="note">위치나 이동 수단이 빠져 있어 전체 경로를 표시할 수 없어요.</p>':''}
        ${example?'<p class="note">방문 순서를 보여주는 예시예요. 실제 위치와 이동 경로는 등록되지 않았어요.</p>':''}
        ${sourcePanel(c)}
        ${editable?'<details class="manage-course"><summary>코스 관리</summary><button class="button outline" data-duplicate>사본 만들기</button><button class="button outline" data-export>코스 파일 다운로드</button><button class="button outline danger" data-delete>이 코스 삭제</button></details>':''}
      </div>
      <div class="timeline"><h2 class="timeline-title" tabindex="-1" id="timeline-title">방문 순서</h2>
        ${c.stops.map((s,i)=>timelineStop(c,s,i)).join('')}
        <p class="note">이동 시간은 조회 시점에 따라 달라져요. 방문 전 운영 시간을 확인해 주세요.</p>
      </div>
    </div>
    ${!example&&window.DateTripMaps?window.DateTripMaps.block(c):''}
  </section>`;
  if(!example)window.DateTripMaps?.mount(c,editable);
}
async function deleteCourse(course){
  if(!course||shared||activeCourse!==course||samples.includes(course))return;
  if(member)return removeMemberCourse(course);
  if(!confirm('“'+course.title+'” 코스와 이 브라우저에 저장된 사진, 이 탭의 수정 초안을 삭제할까요? 삭제한 내용은 복구할 수 없어요. 비회원 공유 링크는 나의 코스에서 별도로 중지해 주세요.'))return;
  const ok=await updateLibrary(()=>{
    const current=mine.find(c=>c.id===course.id);
    if(JSON.stringify(current)!==JSON.stringify(course)){toast('코스가 변경됐어요. 다시 열어 확인해 주세요.');return false}
    const next=mine.filter(c=>c.id!==course.id);
    if(!persist(courseKey,next))return false;
    mine=next;
    if(saved.includes(course.id))storeBookmarks(saved.filter(id=>id!==course.id));
    return true;
  });
  if(!ok)return;
  try{sessionStorage.removeItem('datetrip-draft:edit:'+course.id)}catch{}
  if(activeCourse===course)location.hash='mine';
  toast('코스를 삭제했어요.');
}
function notFound(){main.innerHTML='<section class="shell subpage"><div class="empty"><h1>코스를 찾을 수 없어요</h1><p>링크가 올바른지 확인하거나 다른 코스를 발견해보세요.</p><a class="button primary" href="#">코스 둘러보기</a></div></section>'}
function newDraft(){return {id:'custom-'+crypto.randomUUID(),title:'',region:'',tag:'가볍게 산책',duration:'3시간',desc:'',image:'forest',legs:[{mode:'도보',minutes:''}],stops:[{name:'',kind:'산책',note:''},{name:'',kind:'카페',note:''}]}}
let draftKey='', draftTimer, draftStart, saving=false, draftWarning=false, copyOnly=false;
function keepDraft(){
  clearTimeout(draftTimer);
  if(!draft||!draftKey)return;
  if(JSON.stringify(draft)===draftStart){try{sessionStorage.removeItem(draftKey)}catch{}return}
  try{sessionStorage.setItem(draftKey,JSON.stringify({draft:draftSnapshot(draft),editBase}))}
  catch{
    // A photo snapshot may exceed the tab quota. Keep the entered text and photo references if possible.
    try{sessionStorage.setItem(draftKey,JSON.stringify({draft,editBase}))}catch{}
    if(!draftWarning){draftWarning=true;toast('임시 저장 공간이 부족해요. 이 화면을 닫기 전에 코스를 저장해주세요.')}
  }
}
function scheduleDraft(){
  clearTimeout(draftTimer);
  draftTimer=setTimeout(keepDraft,350);
}
window.addEventListener('pagehide',keepDraft);
function leaveEditor(){
  if(draft)keepDraft();
  draft=null;editBase=null;draftKey='';draftWarning=false;copyOnly=false;
}
function restoreDraft(key){
  try{return JSON.parse(sessionStorage.getItem(key))}catch{return null}
}
function editor(id){
  const source=id?mine.find(c=>c.id===id):null;
  const key=draftPrefix()+(id?'edit:'+id:'new');
  const savedDraft=restoreDraft(key);
  const pending=savedDraft?.draft?.stops?.length>=2&&savedDraft.draft.stops.length<=8&&
    (id?savedDraft.draft.id===id:savedDraft.editBase===null&&!allCourses().some(c=>c.id===savedDraft.draft.id))?savedDraft:null;
  if(id&&!source&&!pending){notFound();return}
  draftKey=key;
  editBase=pending?pending.editBase:source?JSON.stringify(source):null;
  draft=pending?pending.draft:source?structuredClone(source):newDraft();
  copyOnly=!!(id&&!source);
  if(member)cacheEditorPhotos(draft);
  draft.legs??=draft.stops.slice(1).map(()=>({mode:"미정",minutes:""}));draftStart=pending?null:JSON.stringify(draft);main.innerHTML=`<section class="shell subpage"><div class="editor"><a class="back" href="#mine">${icon('back')}나의 코스로 돌아가기</a><div class="editor-head"><h1 class="page-title">${copyOnly?'편집 초안 복구':source?'코스 수정 · '+esc(source.title):'코스 만들기'}</h1>${pending?`<p class="draft-notice" role="status">${copyOnly?'원본을 찾을 수 없어 이 탭의 초안을 열었어요. 새 사본으로만 저장할 수 있어요.':'이 탭에서 작성하던 내용을 불러왔어요.'} <button type="button" data-reset-draft>초안 지우기</button></p>`:''}<p class="lead">장소를 순서대로 검색해 선택하면 구간별 이동 경로가 한 지도에 표시돼요.</p></div><form id="course-form"><div class="field"><label for="title">코스 이름</label><input id="title" name="title" maxlength="70" required placeholder="예: 천천히 걷는 연남의 오후" value="${esc(draft.title)}"></div><div class="form-row"><div class="field"><label for="course-region">지역</label><input id="course-region" name="region" maxlength="30" required placeholder="예: 성수, 연남, 안국" value="${esc(draft.region)}"></div><div class="field"><label for="duration">예상 소요 시간</label><select id="duration" name="duration">${['2시간','3시간','4시간','5시간','하루 종일'].map(x=>`<option ${draft.duration===x?'selected':''}>${x}</option>`).join('')}</select></div></div><div class="form-row"><div class="field"><label for="tag">코스의 분위기</label><select id="tag" name="tag">${['가볍게 산책','감성 카페','자연 속으로','문화 한 조각'].map(x=>`<option ${draft.tag===x?'selected':''}>${x}</option>`).join('')}</select></div><div class="field"><label for="image">대표 사진이 없을 때</label><select id="image" name="image">${Object.entries({forest:'초록빛 산책',cafe:'따뜻한 실내',coffee:'골목의 카페',water:'물가의 풍경'}).map(([k,v])=>`<option value="${k}" ${draft.image===k?'selected':''}>${v}</option>`).join('')}</select></div></div><div class="field">${photoField(draft,"cover","코스 대표 사진")}</div><div class="field"><label for="desc">하루를 소개하는 한 문장</label><textarea id="desc" name="desc" maxlength="250" required placeholder="어떤 하루를 보낼 수 있는 코스인가요?">${esc(draft.desc)}</textarea></div><h2>방문할 장소 <span class="sample-tag">2–8곳</span></h2><p class="note">장소 이름을 입력하고 검색 결과에서 주소를 골라 주세요.</p><div class="progress"><span id="location-progress" role="status"></span><button type="button" data-missing>미선택 장소로 이동</button></div><div id="stop-fields"></div><button type="button" class="button outline" id="add-stop">${icon("plus")}장소 추가</button><p class="error" id="form-error" role="alert"></p><div id="save-options" hidden><button type="button" class="button outline" data-save-anyway>지도 미완성으로 저장</button><button type="button" class="button outline" data-save-copy>새 사본으로 저장</button></div><div class="form-footer"><p class="note">${member?'내 계정에 비공개로 저장돼요.<br>공유 링크는 저장한 후 만들 수 있어요.':'이 브라우저에 저장돼요.<br>다른 기기에서도 보려면 저장 후 계정으로 가져오세요.'}</p><button type="submit" class="button primary">${copyOnly?'새 사본으로 저장':source?'변경 저장':'코스 저장하기'}</button></div></form></div></section>`;renderStops();document.querySelector('#course-form').addEventListener('input',captureDraft);document.querySelector('#course-form').addEventListener('change',captureDraft);document.querySelector('#course-form').addEventListener('submit',e=>{e.preventDefault();submitCourse()});document.querySelector('#add-stop').addEventListener('click',()=>{if(photoJobs)return;captureDraft();if(draft.stops.length<8){draft.stops.push({name:'',kind:'산책',note:''});draft.legs.push({mode:'도보',minutes:''});renderStops();scheduleDraft();document.querySelector('#stop-fields .stop-editor:last-child input').focus()}})}
function showSaveChoice(message,action){
  document.querySelector('#form-error').textContent=message;
  const options=document.querySelector('#save-options');
  options.hidden=!action;
  options.querySelector('[data-save-anyway]').hidden=action!=='incomplete';
  options.querySelector('[data-save-copy]').hidden=action!=='copy';
  if(action)options.querySelector('button:not([hidden])').focus();
}
async function submitCourse({incomplete=false,copy=false}={}){
  const form=document.querySelector('#course-form');
  if(saving||!draft||!form.reportValidity())return;
  captureDraft();
  if(photoJobs){toast('사진 처리 후 저장해주세요.');return}
  copy=copy||copyOnly;
  const owner=draft, key=draftKey, base=editBase, course=draftSnapshot(draft);
  for(const name of ['title','region','desc'])course[name]=course[name].trim();
  for(const s of course.stops)s.name=s.name.trim();
  if(!course.region||!course.desc||!validCourse(member?withoutPhotos(course):course)){
    showSaveChoice('코스 이름, 지역, 소개와 각 장소 이름을 입력해주세요.');return
  }
  const missing=course.stops.filter(s=>!s.location).map(s=>s.name);
  const unset=course.legs.flatMap((leg,i)=>leg.mode==='미정'?[String(i+1)+' → '+(i+2)]:[]);
  if(!incomplete&&!copy&&(missing.length||unset.length)){
    showSaveChoice([missing.length?'위치 미선택 · '+missing.join(', '):'',unset.length?'이동 수단 미정 · '+unset.join(', '):'','전체 경로를 보려면 위 내용을 확인해주세요.'].filter(Boolean).join(' / '),'incomplete');return;
  }
  if(copy)course.id='custom-'+crypto.randomUUID();
  saving=true;
  const button=form.querySelector('[type=submit]');
  button.disabled=true;
  let conflict=false;
  const snapshot=JSON.stringify(owner);
  if(member)form.inert=true;
  const ok=member?await saveMemberForm(course,base,copy):await updateLibrary(()=>{
    if(draft!==owner||JSON.stringify(owner)!==snapshot)return false;
    const current=mine.find(c=>c.id===course.id);
    if(!copy&&(base!==null?JSON.stringify(current)!==base:!!current)){conflict=true;return false}
    return storeCourse(course);
  });
  saving=false;
  if(member)form.inert=false;
  if(button.isConnected)button.disabled=false;
  if(owner!==draft)return;
  if(conflict){showSaveChoice('다른 탭에서 이 코스가 변경됐어요. 지금 작성한 내용을 사본으로 저장하면 두 버전이 모두 남아요.','copy');return}
  if(!ok)return;
  if(JSON.stringify(owner)!==snapshot){toast('추가로 입력한 내용이 있어요. 다시 저장해주세요.');return}
  clearTimeout(draftTimer);
  try{sessionStorage.removeItem(key)}catch{}
  draft=null;editBase=null;draftKey='';copyOnly=false;
  location.hash='trip/'+encodeURIComponent(course.id);
  toast(copy?'새 사본을 저장했어요.':base?'변경 사항을 저장했어요.':'새로운 하루를 코스로 남겼어요.');
}
function updateProgress(){
  const count=draft.stops.filter(s=>s.location).length;
  document.querySelector('#location-progress').textContent='위치 '+count+'/'+draft.stops.length+'곳 확인';
  document.querySelector('[data-missing]').hidden=count===draft.stops.length;
}
function captureDraft(){
  const form=document.querySelector('#course-form');
  if(!form||!draft)return;
  for(const name of ['title','region','duration','tag','image','desc'])draft[name]=form.elements[name].value;
  document.querySelectorAll('.stop-editor').forEach((el,i)=>{
    const stop=draft.stops[i],name=el.querySelector('[data-field=name]').value;
    if(stop.name!==name){
      const wasLocated=!!stop.location;
      delete stop.location;
      document.querySelector('#place-current-'+i).textContent=wasLocated?'이름을 바꿨어요. 위치를 다시 선택해 주세요.':'';
      const options=document.querySelector('#place-options-'+i);options.searchToken=null;options.replaceChildren();
    }
    Object.assign(stop,{name,kind:el.querySelector('[data-field=kind]').value,note:el.querySelector('[data-field=note]').value});
  });
  draft.legs=Array.from(document.querySelectorAll('[data-leg]'),el=>({mode:el.querySelector('select').value,minutes:el.querySelector('input').value}));
  updateProgress();showSaveChoice('');scheduleDraft();
}
function renderStops(){
  updateProgress();showSaveChoice('');
  document.querySelector('#stop-fields').innerHTML=draft.stops.map((s,i)=>`
    <div class="stop-editor" data-index="${i}">
      <div class="stop-editor-head"><strong><span>${i+1}</span>${i===0?'출발 장소':i===draft.stops.length-1?'도착 장소':'경유 장소'}</strong>
        <div class="stop-controls">
          <button type="button" class="icon" data-move="-1" data-index="${i}" ${i===0?'disabled':''} aria-label="${i+1}번째 장소 위로">${icon('up')}</button>
          <button type="button" class="icon" data-move="1" data-index="${i}" ${i===draft.stops.length-1?'disabled':''} aria-label="${i+1}번째 장소 아래로">${icon('down')}</button>
          <button type="button" class="icon" data-remove="${i}" ${draft.stops.length<=2?'disabled':''} aria-label="${i+1}번째 장소 삭제">${icon('close')}</button>
        </div>
      </div>
      <div class="field place-field">
        <label for="stop-name-${i}">장소 이름</label>
        <div class="place-search"><input id="stop-name-${i}" data-field="name" value="${esc(s.name)}" required maxlength="70" placeholder="예: 서울숲" enterkeyhint="search" autocomplete="off" aria-describedby="place-current-${i}">
        <button type="button" class="button outline" data-locate-stop="${i}" aria-label="${i+1}번째 장소 검색">${icon('search')}검색</button></div>
        <p class="note current-place" id="place-current-${i}" role="status">${s.location?esc(s.location.name+' · '+s.location.address):''}</p>
        <div id="place-options-${i}" class="place-options" aria-live="polite"></div>
      </div>
      <div class="field"><label for="stop-kind-${i}">이곳에서 할 일</label><input id="stop-kind-${i}" data-field="kind" value="${esc(s.kind)}" maxlength="30" placeholder="산책, 식사, 전시 등"></div>
      <details class="extras" ${s.photo||s.note?'open':''}><summary>${icon('camera')}사진과 메모 <span>(선택)</span></summary>
        <div class="field">${photoField(s,'stop-'+i,'장소 사진')}</div>
        <div class="field"><label for="stop-note-${i}">우리만의 메모</label><textarea id="stop-note-${i}" data-field="note" maxlength="300" placeholder="추천 메뉴, 머물고 싶은 자리, 함께 하고 싶은 일">${esc(s.note)}</textarea></div>
      </details>
      ${i<draft.stops.length-1?`<fieldset class="travel-editor" data-leg="${i}"><legend>${i+1} → ${i+2}번째 장소 이동</legend><div class="form-row">
        <div><label for="travel-${i}">이동 수단</label><select id="travel-${i}">${transportModes.map(m=>`<option ${draft.legs[i]?.mode===m?'selected':''}>${m}</option>`).join('')}</select></div>
        <div><label for="minutes-${i}">예상 시간 (분, 선택)</label><input id="minutes-${i}" type="number" min="1" max="1440" step="1" value="${esc(draft.legs[i]?.minutes||'')}" placeholder="예: 15"></div>
      </div></fieldset>`:''}
    </div>`).join('');
  document.querySelector('#add-stop').disabled=draft.stops.length>=8;
}
// Legacy links remain readable for visitors with browser-only courses.
function encodeCourse(c){return btoa(Array.from(new TextEncoder().encode(JSON.stringify(c)),b=>String.fromCharCode(b)).join('')).replaceAll('+','-').replaceAll('/','_').replaceAll('=','')}
const MAX_SHARE_LENGTH=18000;
function decodeCourse(data){if(data.length>MAX_SHARE_LENGTH)throw Error('Oversize course');const c=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(data.replaceAll('-','+').replaceAll('_','/')),x=>x.charCodeAt(0))));if(!validCourse(c))throw Error('Invalid course');return c}
function shareCourse(id){
  const c=shared?.id===id?shared:allCourses().find(x=>x.id===id);
  if(!c)return;
  if(online&&!member&&!shared&&mine.includes(c))return guestDialog(c);
  if(shareView)return showLinkOptions(c,shareView,false);
  if(member&&!shared&&c._revision)return showLinkOptions(c,c._share,true);
  if(online){
    document.querySelector('#link-actions').replaceChildren();
    document.querySelector('#share-dialog h2').textContent='좋은 하루를 나눠요';
  }
  const fixed=!shared&&samples.includes(c);
  const url=new URL(location.href);
  url.search='';
  if(online&&!fixed&&!confirm('기기에서 만든 링크는 주소에 장소와 메모가 포함되며 만료나 철회가 불가능해요. 민감한 내용을 제거했나요? 취소 후 로그인하면 제한된 링크를 만들 수 있어요.'))return;
  const encoded=fixed?'':encodeCourse(withoutPhotos(c));
  const unavailable=encoded.length>MAX_SHARE_LENGTH||url.protocol==='file:';
  url.hash=fixed?'trip/'+encodeURIComponent(id):'shared/'+encoded;
  const field=document.querySelector('#share-url');
  const note=document.querySelector('#share-photo-note');
  document.querySelector('#export-course').onclick=()=>exportCourse(c);
  field.value=unavailable?'':url.href;
  prepareDeviceShare(c.title,field.value);
  field.hidden=document.querySelector('label[for="share-url"]').hidden=document.querySelector('#copy-link').hidden=unavailable;
  document.querySelector('#share-intro').textContent=unavailable?'코스 파일로 공유해주세요.':'장소 순서와 메모가 담긴 코스 링크예요.';
  note.textContent=unavailable?(url.protocol==='file:'?'이 파일의 주소는 다른 기기에서 열 수 없어요.':'내용이 길어 링크로 전달할 수 없어요.')+' 사진 포함 파일을 보내면 받는 사람이 나의 코스에서 가져올 수 있어요.':fixed?'이 코스의 고정 링크입니다. 같은 데이트립 사이트에서 사진과 함께 볼 수 있어요.':hasPhotos(c)?'링크에는 사진이 포함되지 않아요. 사진까지 전달하려면 코스 파일을 내려받아 공유해주세요.':'링크에는 장소 순서, 메모와 이동 정보가 포함됩니다.';
  document.querySelector('#share-dialog').showModal();
}
if(window.history)window.history.scrollRestoration='manual';
function rememberListing(cardId){
  if(!Object.hasOwn(listingNames,mode))return;
  const state={category,query,region,durationFilter,showExamples,top:window.scrollY||0,cardId};
  listState[mode]=state;
  window.history?.replaceState({listing:state},'');
}
function restoreListing(state={}){
  category=state.category||'전체'; query=state.query||''; region=state.region||'전체 지역';
  durationFilter=state.durationFilter||'';showExamples=!!state.showExamples;
}
main.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#trip/"]');
  if(link&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey)rememberListing(decodeURIComponent(link.hash.slice(6)));
});
function updateNavigation(){
  const current=mode==='detail'?originList:mode;
  document.querySelectorAll('[data-nav]').forEach(a=>{
    const active=a.dataset.nav===current;
    a.classList.toggle('active',active);
    if(active)a.setAttribute('aria-current',mode==='detail'?'location':'page');
    else a.removeAttribute('aria-current');
  });
}
function route(){
  if(libraryBusy){showLibraryLoading();return}
  const turn=++routeNumber;
  shareView=null;showAccountButton();
  const previous=mode,hash=location.hash.slice(1),historyState=window.history?.state;
  const listing=Object.hasOwn(listingNames,previous);
  if(listing&&hash.startsWith('trip/')){
    originList=previous;
    if(!listState[previous]?.cardId)listState[previous]={category,region,query,durationFilter,showExamples,top:window.scrollY||0};
  }else if(previous==='create')originList='mine';
  leaveEditor();refreshLibrary();updateCount();
  shared=null;activeCourse=null;
  let restore;
  document.querySelector('#plan-dialog')?.close?.();
  if(window.DateTripBeta?.route(hash))return;
  if(hash==='plans'||hash.startsWith('plans/')){
    mode='plans';updateNavigation();document.title='내 여행 — 데이트립';
    showPlans(hash.split('/')[1],turn);window.scrollTo(0,0);return;
  }
  if(hash.startsWith('s/')){openShared(hash.slice(2),turn);return}
  if(hash==='create'||hash.startsWith('edit/')){
    mode='create';
    try{editor(hash==='create'?null:decodeURIComponent(hash.slice(5)))}catch{notFound()}
  }else if(hash.startsWith('trip/')||hash.startsWith('shared/')){
    mode='detail';
    if(historyState?.origin&&Object.hasOwn(listingNames,historyState.origin))originList=historyState.origin;
    if(hash.startsWith('shared/'))originList='explore';
    const from=historyState?.from||listState[originList];
    if(from)listState[originList]=from;
    window.history?.replaceState({origin:originList,from},'');
    try{
      if(hash.startsWith('shared/')){shared=decodeCourse(hash.slice(7));detail(shared)}
      else detail(allCourses().find(c=>c.id===decodeURIComponent(hash.slice(5))));
    }catch{notFound()}
  }else{
    mode=hash==='saved'?'saved':hash==='mine'?'mine':'explore';
    restore=historyState?.listing||(previous==='detail'&&mode===originList?listState[mode]:undefined);
    restoreListing(restore);
    home();
  }
  updateNavigation();
  document.title=(activeCourse?.title||(mode==='create'?(editBase?'코스 수정':'코스 만들기'):mode==='saved'?'저장한 코스':mode==='mine'?'나의 코스':'함께 걷고 싶은 하루'))+' — 데이트립';
  if(hash==='discover')jumpTo('discover');
  else{
    const focus=restore?.cardId?document.querySelector(`.card h3 a[href="#trip/${encodeURIComponent(restore.cardId)}"]`):null;
    (focus||main).focus?.({preventScroll:true});
    window.scrollTo({top:restore?.top||0,behavior:'instant'});
  }
}
function handleBrowseClick(b){
  if(b.hasAttribute('data-connect'))location.reload();
  if(b.hasAttribute('data-account'))showAccount();
  if(b.hasAttribute('data-import-local'))showImports();
  if(b.hasAttribute('data-duplicate')&&activeCourse){
    b.disabled=true;duplicateCourse(activeCourse).finally(()=>{b.disabled=false});
  }
  if(b.dataset.jump)jumpTo(b.dataset.jump);
  if(b.hasAttribute('data-export')&&activeCourse)exportCourse(activeCourse);
  if(b.hasAttribute('data-delete'))deleteCourse(activeCourse);
  if(b.hasAttribute('data-examples')){
    showExamples=!showExamples;
    renderCards();
    document.querySelector('[data-examples]').focus({preventScroll:true});
  }
  if(b.dataset.category){
    category=b.dataset.category;
    document.querySelectorAll('[data-category]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    renderCards();
  }
  if(b.hasAttribute('data-reset')||b.dataset.near){
    restoreListing({region:b.dataset.near});
    home();jumpTo('discover');
  }
  if(b.hasAttribute('data-missing')&&draft){
    const i=draft.stops.findIndex(s=>!s.location);
    if(i!==-1)jumpTo('stop-name-'+i);
  }
}
main.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.save&&!b.disabled){b.disabled=true;saveCourse(b.dataset.save).finally(()=>{b.disabled=false})}if(b.dataset.share)shareCourse(b.dataset.share);if(b.dataset.edit)location.hash='edit/'+encodeURIComponent(b.dataset.edit);
if(b.hasAttribute('data-save-anyway'))submitCourse({incomplete:true});
if(b.hasAttribute('data-save-copy'))submitCourse({copy:true});
if(b.hasAttribute('data-reset-draft')&&confirm('저장하지 않은 초안을 지울까요?')){
  clearTimeout(draftTimer);try{sessionStorage.removeItem(draftKey)}catch{}
  draft=null;route();
}
handleBrowseClick(b);
if(b.dataset.move){if(photoJobs)return;captureDraft();const i=Number(b.dataset.index),j=i+Number(b.dataset.move);if(j>=0&&j<draft.stops.length){const before=[...draft.stops];[draft.stops[i],draft.stops[j]]=[draft.stops[j],draft.stops[i]];remapLegs(draft,before);renderStops();scheduleDraft();document.querySelector(`#stop-name-${j}`).focus()}}if(b.hasAttribute('data-remove')){if(photoJobs)return;captureDraft();if(draft.stops.length>2){const before=[...draft.stops];draft.stops.splice(Number(b.dataset.remove),1);remapLegs(draft,before);renderStops();scheduleDraft()}}});
let photoJobs=0;
function photoField(owner,key,label){
  return `<div class="upload">
    <label for="photo-${key}">${icon('camera')}${label} 선택<input id="photo-${key}" class="sr-only" type="file" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" data-photo="${key}" aria-describedby="photo-help-${key}"></label>
    <span class="note" id="photo-help-${key}">최대 10MB · JPG, PNG, WebP 또는 기기에서 열리는 HEIC·HEIF</span>
  </div><p class="photo-status" id="photo-status-${key}" role="status"></p><div id="preview-${key}">${photoPreview(owner,key)}</div>`;
}
function photoPreview(owner,key){
  if(!owner.photo)return '';
  const cache=editorPhotos.get(draft);
  const pending=cloudPhoto(owner.photo)&&cache&&!cache.has(owner.photo);
  const src=cache?.has(owner.photo)?cache.get(owner.photo):owner.photo;
  const preview=pending?'<span class="note">사진을 불러오고 있어요…</span>':src?
    `<img src="${esc(src)}" alt="등록한 사진 미리보기">`:
    '<span class="note">사진을 불러오지 못했어요. 사진을 다시 선택할 수 있어요.</span>';
  return `<div class="photo-preview">${preview}<button type="button" class="button outline small" data-clear-photo="${key}">사진 삭제</button></div>`;
}
async function compressPhoto(file){
  const heif=/^image\/hei[cf]$/i.test(file.type)||(!file.type&&/\.hei[cf]$/i.test(file.name||''));
  if(!heif&&!['image/jpeg','image/png','image/webp'].includes(file.type))throw Error('JPG, PNG 또는 WebP 사진을 선택해 주세요.');
  if(file.size>10*1024*1024)throw Error('10MB 이하의 사진을 선택해 주세요.');
  if(!file.size)throw Error('내용이 없는 파일이에요. 다른 사진을 선택해 주세요.');
  const url=URL.createObjectURL(file),image=new Image();
  let canvas;
  try{
    image.src=url;
    try{await image.decode()}catch{throw Error(heif?'이 브라우저에서 HEIC·HEIF를 열 수 없어요. 기기에서 JPG로 변환한 뒤 다시 선택해 주세요.':'사진을 읽지 못했어요. 다른 JPG, PNG 또는 WebP 사진을 선택해 주세요.')}
    const width=image.naturalWidth,height=image.naturalHeight;
    if(!width||!height||width*height>40000000)throw Error('사진 해상도를 4천만 화소 이하로 줄여 주세요.');
    canvas=document.createElement('canvas');
    const context=canvas.getContext('2d');
    if(!context)throw Error('사진을 처리할 공간이 부족해요. 더 작은 사진을 선택해 주세요.');
    // Resize again before resorting to very low JPEG quality on detailed photos.
    for(const edge of [1000,760,540]){
      const scale=Math.min(1,edge/Math.max(width,height));
      canvas.width=Math.max(1,Math.round(width*scale));
      canvas.height=Math.max(1,Math.round(height*scale));
      context.fillStyle='#fff';
      context.fillRect(0,0,canvas.width,canvas.height);
      context.drawImage(image,0,0,canvas.width,canvas.height);
      for(const quality of [.82,.68,.5,.36]){
        const result=canvas.toDataURL('image/jpeg',quality);
        if(result&&validPhoto(result))return result;
      }
    }
    throw Error('사진을 압축하기 어려워요. 더 작은 사진을 선택해 주세요.');
  }finally{
    URL.revokeObjectURL(url);
    if(canvas)canvas.width=canvas.height=0;
  }
}
function remapLegs(c,before){const old=c.legs||[];c.legs=c.stops.slice(0,-1).map((stop,i)=>{const previous=before.findIndex((x,j)=>x===stop&&before[j+1]===c.stops[i+1]);return previous>=0?old[previous]||{mode:'미정',minutes:''}:{mode:'미정',minutes:''}});toast('연결이 바뀐 구간의 이동 수단을 다시 확인해주세요.')}
function hasPhotos(c){return !!c.photo||c.stops.some(s=>s.photo)}
function withoutPhotos(c){const clean=structuredClone(c);if(hasPhotos(c))clean.photosOmitted=true;delete clean.photo;clean.stops.forEach(s=>delete s.photo);return clean}
async function exportCourse(c){
  if(c._revision||shareView){
    try{c=await resolvePhotos(c)}catch(e){toast(e.message);return}
  }
  const credit=coverCredits.get(c);
  if(credit){
    try{
      const response=await fetch(credit.url);
      if(!response.ok)throw Error();
      const data=await response.arrayBuffer();
      const photo='data:image/jpeg;base64,'+btoa(Array.from(new Uint8Array(data),byte=>String.fromCharCode(byte)).join(''));
      if(!validPhoto(photo))throw Error();
      c=structuredClone(c);c.photo=photo;c.stops[credit.index??0].photo=photo;
    }catch{toast('대표 사진을 불러오지 못했어요. 잠시 후 다시 내려받아 주세요.');return}
  }
  const url=URL.createObjectURL(new Blob([JSON.stringify({format:'datetrip-course-v1',course:c})],{type:'application/json'}));const link=document.createElement('a');link.href=url;link.download='datetrip-course.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
main.addEventListener('change',async e=>{
 const input=e.target;
 if(input.id==='import-course'){
  const file=input.files?.[0];if(!file)return;
  try{if(file.size>2000000)throw Error('2MB 이하의 데이트립 코스 파일을 선택해주세요.');const data=JSON.parse(await file.text());if(data.format!=='datetrip-course-v1'||!validCourse(data.course))throw Error('올바른 데이트립 코스 파일이 아닙니다.');const result=await copyToLibrary(data.course);if(!result)return;location.hash='trip/'+result.id;toast('사진과 이동 정보까지 가져왔어요.');}catch(error){toast(error instanceof SyntaxError?'코스 파일을 읽을 수 없어요. JSON 파일을 확인해주세요.':error.message)}return;
 }
 if(!input.dataset.photo||!input.files?.[0]||!draft)return;
 const key=input.dataset.photo,owner=draft,target=key==='cover'?draft:draft.stops[Number(key.slice(5))],file=input.files[0];
 if(photoJobs||!target){input.value='';return}
 const form=document.querySelector('#course-form');
 const status=document.querySelector('#photo-status-'+key);
 const controls=Array.from(form.querySelectorAll('input[data-photo],[data-clear-photo],[data-move],[data-remove],#add-stop,button[type=submit]')).filter(el=>!el.disabled);
 photoJobs++;
 controls.forEach(el=>el.disabled=true);
 status.textContent='사진을 준비하고 있어요…';
 status.classList.remove('error');
 try{
   const photo=await compressPhoto(file);
   if(draft!==owner||!form.isConnected)return;
   target.photo=photo;
   keepDraft();
   document.querySelector('#preview-'+key).innerHTML=photoPreview(target,key);
   status.textContent='사진을 등록했어요. 코스를 저장하면 보관됩니다.';
 }catch(error){
   if(draft!==owner)return;
   status.classList.add('error');
   status.textContent=error.message||'다른 사진을 선택해 주세요.';
 }finally{
   photoJobs--;
   input.value='';
   controls.forEach(el=>el.disabled=false);
 }
});
main.addEventListener('click',e=>{const button=e.target.closest('[data-clear-photo]');if(!button||!draft||photoJobs)return;const key=button.dataset.clearPhoto;document.querySelector('#photo-status-'+key).textContent='';const target=key==='cover'?draft:draft.stops[Number(key.slice(5))];delete target.photo;scheduleDraft();document.querySelector('#preview-'+key).innerHTML=''});
document.querySelector('.skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
document.querySelector('#close-share').addEventListener('click',()=>document.querySelector('#share-dialog').close());
document.querySelector('#copy-link').addEventListener('click',async()=>{
  const input=document.querySelector('#share-url');
  if(!input.value)return;
  try{
    await navigator.clipboard.writeText(input.value);
    document.querySelector('#share-dialog').close();
    toast('코스 링크를 복사했어요.');
  }catch{
    input.focus();input.select();
    document.querySelector('#share-feedback').textContent='링크를 선택했어요. 길게 누르거나 복사 단축키로 복사해 주세요.';
  }
});
window.addEventListener('hashchange',route);
if(online){
  window.addEventListener('pageshow',event=>{if(event.persisted)refreshMember()});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshMember()});
}
startLibrary();
if(!online&&storageIssue)toast('브라우저 저장 내용을 읽을 수 없어요. 저장 설정을 확인해주세요.');

main.addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.isComposing||e.keyCode===229||e.target.dataset.field!=='name')return;
  e.preventDefault();
  e.target.closest('.stop-editor').querySelector('[data-locate-stop]').click();
});
main.addEventListener('click',async e=>{
  const b=e.target.closest('[data-locate-stop]');
  if(!b||!draft||!window.DateTripMaps)return;
  captureDraft();
  const i=Number(b.dataset.locateStop),owner=draft,stop=draft.stops[i],name=stop.name;
  if(!name.trim()){toast('먼저 장소 이름을 입력해 주세요.');document.querySelector('#stop-name-'+i).focus();return}
  const options=document.querySelector('#place-options-'+i);
  const area=draft.region.trim();
  const q=area&&!name.includes(area)?area+' '+name.trim():name.trim();
  await window.DateTripMaps.choose(options,q.slice(0,100),p=>{
    if(draft!==owner||draft.stops[i]!==stop||stop.name!==name)return;
    stop.location=p;
    stop.name=p.name.length<=70?p.name:name.trim();
    document.querySelector('#stop-name-'+i).value=stop.name;
    document.querySelector('#place-current-'+i).textContent=p.name+' · '+p.address;
    options.searchToken=null;options.replaceChildren();
    updateProgress();showSaveChoice('');scheduleDraft();
    document.querySelector('#stop-kind-'+i).focus();
  },name.trim());
});
