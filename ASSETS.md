# Image provenance
## 홈 일러스트

[seoul-walk.jpg](client/assets/seoul-walk.jpg)는 내장 이미지 생성 도구로 제작한 서울 산책길 일러스트입니다. 특정 장소를 소개하는 실제 사진과 구분해 홈 검색 영역에만 사용합니다.

생성 프롬프트

> A very wide, panoramic 2.8:1 Korean travel magazine editorial illustration to be used alongside real HTML in a Seoul date itinerary website. Artwork ONLY, no layout, absolutely no words, characters, typography, signage, logos, borders or UI. Warm nostalgic hand painted textured gouache and silkscreen on warm ivory off-white #f8f7f2 paper. Clean, artful, airy and refined. In the middle-right, a small stylish adult couple in long trousers, one with a rust red crossbody and off-white top and the other in dark pine, seen from behind walking together away down a gently winding pale peach stone neighborhood lane. Lush deep forest green foliage, sculptural broad gingko trees casting dappled shade from the upper-right, cozy terracotta brick Korean cafe on right with striped dark green awning, a bicycle leaning on the wall, small dark tiled hanok roof, layered leafy hills and distinctive slender Namsan Seoul Tower in the distance above city rooftops, small apricot sun in ivory sky. Graphic tactile loose brushwork, a little irregular screenprint grain, harmonious limited palette of dark pine green, light sage, mint hills, clay brick, peach-orange and ivory. Composition should trail off to empty ivory paper at left edge, left fifth of canvas mostly blank ivory with no important details, but art richly fills and bleeds off right edge. Tower and walkers in middle of scene, visible if a little top and bottom is cropped. No mountains beyond Seoul's rounded hills, no blossoms. South Korean independent travel journal illustrated aesthetic.

## Atmosphere photos for examples and default covers

The following four photographs illustrate the mood of a course. The UI labels these as illustrative.
- cafe.jpg: https://images.unsplash.com/photo-1517248135467-4c7edcad34c4
- coffee.jpg: https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb
- forest.jpg: https://images.unsplash.com/photo-1441974231531-c6227db76b6e
- water.jpg: https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1

## 글꼴

[Pretendard v1.3.9](https://github.com/orioncactus/pretendard) 원본은 `fonts/PretendardVariable.woff2`에 있습니다. 화면에 쓰는 글자를 추려 내부 이름을 DateTrip UI로 변경한 가변 글꼴이 [DateTripUI.woff2](client/assets/DateTripUI.woff2)입니다. 원본과 수정본에 [SIL Open Font License 1.1](client/assets/FONT-LICENSE.txt)이 적용됩니다. 화면에 없는 글자는 기기의 대체 글꼴로 표시됩니다.

화면 문구 변경 후에는 fonttools 4.60.2와 brotli 1.2.1이 있는 Python 환경에서 `python3 scripts/subset-font.py`를 실행해 포함 문자를 갱신합니다. 일반 빌드와 검증에는 저장소의 완성된 파일을 사용합니다.

## Researched course photographs (2026-10-12)

서울숲에서 붉은 벽돌 카페까지
자료 확인: 2026.10.12 · 데이트립이 자료를 바탕으로 재구성한 추천 동선입니다. 이동 시간은 도보 계획용 추정치이며 대기 시간은 별도입니다. 대표·첫 장소 사진: Christian Bolz, 2013년 촬영. 크기 축소·JPEG 압축, CC BY-SA 4.0 적용. 촬영 시점과 현재 모습은 다를 수 있습니다.
Visit Seoul · 성수동 이야기: https://korean.visitseoul.net/editorspicks/Seongsu-dong/KONg9y9rs
한국관광공사 · 대림창고: https://access.visitkorea.or.kr/food/detail.do?cotId=db497b75-f1ce-47c1-a48c-20a8385e818b
대림창고 공식 인스타그램: https://www.instagram.com/daelimchanggo_gallery
사진 원본 · Christian Bolz: https://commons.wikimedia.org/wiki/File:Seoul_Forest_서울숲.jpg
사진 이용 조건 · CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

시장 한 입, 서촌의 느린 오르막
자료 확인: 2026.10.12 · 데이트립이 자료를 바탕으로 재구성한 추천 동선입니다. 이동 시간은 도보 계획용 추정치이며 대기 시간은 별도입니다. 대표·첫 장소 사진: Luvepoli, 2015년 촬영. 크기 축소·JPEG 압축, CC BY-SA 4.0 적용. 촬영 시점과 현재 모습은 다를 수 있습니다.
한국관광공사 · 서촌 골목 여행: https://korean.visitkorea.or.kr/detail/rem_detail.do?cotid=80e9ac2b-c4c8-473e-bd6d-6695e4411c23
서울시 · 통인시장에서 수성동계곡까지: https://mediahub.seoul.go.kr/archives/1195576
사진 원본 · Luvepoli: https://commons.wikimedia.org/wiki/File:Lunch_cafe_in_Tongin_Market.jpg
사진 이용 조건 · CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

궁궐과 돌담, 그림이 있는 정동
자료 확인: 2026.10.12 · 데이트립이 자료를 바탕으로 재구성한 추천 동선입니다. 이동 시간은 도보 계획용 추정치이며 대기 시간은 별도입니다. 대표·첫 장소 사진: Mobius6, 2024년 촬영. 크기 축소·JPEG 압축, CC BY 4.0 적용. 촬영 시점과 현재 모습은 다를 수 있습니다.
서울시 · 정동 역사 산책: https://mediahub.seoul.go.kr/archives/1229139
덕수궁 공식 안내: https://royal.khs.go.kr/ROYAL/contents/menuInfo-dsg.do?grpCode=dsg
서울시립미술관 관람 안내: https://sema.seoul.go.kr/kr/visit/seosomun
사진 원본 · Mobius6: https://commons.wikimedia.org/wiki/File:Deoksugung_Palace_20240409_001.jpg
사진 이용 조건 · CC BY 4.0: https://creativecommons.org/licenses/by/4.0/

## 2026-12 추천 코스 사진

Wikimedia Commons 원본을 축소하고 JPEG로 압축했습니다. 각 사진은 아래 원본의 이용 조건을 따릅니다.

- /assets/palace-real.jpg · [경복궁 광화문](https://commons.wikimedia.org/wiki/File:Gwanghwamun_from_National_Museum_of_Korean_Contemporary_History.jpg) · kallerna (2022) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- /assets/songdo-real.jpg · [송도센트럴파크](https://commons.wikimedia.org/wiki/File:Songdo_Central_Park_in_2021.jpg) · José Carioca (2021) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- /assets/jamsil-real.jpg · [석촌호수 일대](https://commons.wikimedia.org/wiki/File:Lotte_World_day_view_10.jpg) · kallerna (2022) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- /assets/suwon-real.jpg · [화성행궁](https://commons.wikimedia.org/wiki/File:%ED%99%94%EC%84%B1%ED%96%89%EA%B6%81_%ED%8C%94%EB%8B%AC%EC%82%B0%EC%97%90%EC%84%9C.jpg) · 잉여빵 (2011) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)
- /assets/anguk-real.jpg · [창덕궁](https://commons.wikimedia.org/wiki/File:Changdeokgung-Injeongjeon.jpg) · Jordan Wooley (2008) · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0)
- /assets/incheon-real.jpg · [인천차이나타운](https://commons.wikimedia.org/wiki/File:Chinatown,_incheon_20230430_002.jpg) · Mobius6 (2023) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- /assets/ddp-real.jpg · [동대문디자인플라자](https://commons.wikimedia.org/wiki/File:Dongdaemun_Design_Plaza_at_night,_Seoul,_Korea.jpg) · Eugene Lim (2014) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0)
- /assets/olympic-real.jpg · [한성백제박물관](https://commons.wikimedia.org/wiki/File:Seoul_Baekje_Museum_front_side2.jpg) · Asfreeas (2013) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)
- /assets/ilsan-real.jpg · [일산호수공원](https://commons.wikimedia.org/wiki/File:Goyang_Lake_Park.jpg) · travel oriented (2013) · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0)
- /assets/ichon-real.jpg · [국립중앙박물관](https://commons.wikimedia.org/wiki/File:National_Museum_of_Korea,_Seoul_(2)_(40236586235).jpg) · Richard Mortel (2018) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0)
- /assets/mapo-real.jpg · [월드컵공원 일대](https://commons.wikimedia.org/wiki/File:World-Cup-Park.jpg) · Vanessaliam (2013) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)
- /assets/gwacheon-real.jpg · [서울대공원 장미원](https://commons.wikimedia.org/wiki/File:SeoulGrandParkRoseGardenPainter.jpg) · Isaac Crumm (2006) · Public domain
- /assets/namsan-real.jpg · [남산도서관](https://commons.wikimedia.org/wiki/File:%EB%82%A8%EC%82%B0%EB%8F%84%EC%84%9C%EA%B4%80_%EC%A0%84%EA%B2%BD.jpg) · Pectus Solentis (2009) · [CC BY-SA 2.0 kr](https://creativecommons.org/licenses/by-sa/2.0/kr/deed.en)
- /assets/yeouido-real.jpg · [여의도공원](https://commons.wikimedia.org/wiki/File:Yeouido_Park_Pond_201604.jpg) · Wpcpey (2016) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0)
- /assets/paju-real.jpg · [임진각관광지](https://commons.wikimedia.org/wiki/File:Imjingak_001.jpg) · Rbtjd0201 (2008) · Public domain
- /assets/hyehwa-real.jpg · [마로니에공원](https://commons.wikimedia.org/wiki/File:%EB%A7%88%EB%A1%9C%EB%8B%88%EC%97%90%EA%B3%B5%EC%9B%90.jpg) · 서울연구원 (2020) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0)
- /assets/coex-real.jpg · [봉은사에서 본 코엑스](https://commons.wikimedia.org/wiki/File:COEX_as_seen_from_Bongeunsa_temple.jpg) · Marcin Białek (2010) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- /assets/bucheon-real.jpg · [한국만화박물관](https://commons.wikimedia.org/wiki/File:Korea_Manhwa_Museum.JPG) · hyolee2 (2014) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)
- /assets/cheonggye-real.jpg · [청계천](https://commons.wikimedia.org/wiki/File:Cheonggyecheon_stream_at_sunrise_with_trees_in_Seoul.jpg) · Basile Morin (2024) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- /assets/magok-real.jpg · [서울식물원 주제원](https://commons.wikimedia.org/wiki/File:%EC%84%9C%EC%9A%B8%EC%8B%9D%EB%AC%BC%EC%9B%90.jpg) · Saewon108 (2019) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- /assets/bundang-real.jpg · [분당중앙공원](https://commons.wikimedia.org/wiki/File:Bundang_Central_Park.JPG) · Jfranklee (2007) · Public domain
- /assets/seonyu-real.jpg · [선유교](https://commons.wikimedia.org/wiki/File:Seonyudo_Park_-_historical_-_2005_June_6_various_-_04.jpg) · Nesnad (2005) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0)
- /assets/jongno-real.jpg · [조계사](https://commons.wikimedia.org/wiki/File:Jogyesa_Temple_(1509839597).jpg) · Francisco Anzola (2007) · [CC BY 2.0](https://creativecommons.org/licenses/by/2.0)
- /assets/namhan-real.jpg · [남한산성 행궁](https://commons.wikimedia.org/wiki/File:Khitai5.jpg) · Khitai (a flickr user) (2002) · [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0)
- /assets/children-real.jpg · [서울어린이대공원 정문](https://commons.wikimedia.org/wiki/File:Seoul_Childrens_Grand_Park_Main_Gate.jpg) · Integral (2011) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0)
- /assets/seodaemun-real.jpg · [독립문](https://commons.wikimedia.org/wiki/File:Seodaemun_Monument,_Seoul.jpg) · Rtflakfizer (2016) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0)
- /assets/koreanfolk-real.jpg · [한국민속촌](https://commons.wikimedia.org/wiki/File:TightropewalkerKoreanFolkVillage.jpg) · Isaac Crumm at English Wikipedia (2006) · Public domain
