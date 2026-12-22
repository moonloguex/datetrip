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

## 2026-12-22 장소별 사진

[사진 이용 기록](PHOTO-CREDITS.csv)에서 150개 장소의 원본명, 저작자, 이용 조건, 링크 및 적용 파일을 확인할 수 있습니다. Wikimedia Commons의 각 원본 파일 설명과 라이선스 기록을 확인했습니다. 사진별로 크기 조정과 JPEG 압축을 적용했고 동일조건변경허락 대상 사진은 명시된 원본과 같은 라이선스로 제공합니다. 공공누리 제1유형 사진은 서울관광재단의 광화문광장과 청계광장, 문화재청의 광통교입니다. 링크로 표시된 장소에는 외부 검색 결과의 사진을 저장하거나 삽입하지 않습니다.

기존 잠실, 동대문, 삼성동, 청계천 대표 이미지는 원본의 건축물 관련 주의 표시를 고려해 교체했습니다. 이촌, 상암, 남한산성은 사진과 실제 지점을 맞췄습니다. 공개 서비스 전에는 원본 파일의 삭제 요청과 권리 변동, 사진 속 인물과 별도 저작물의 권리도 다시 확인하세요.
