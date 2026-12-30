# 데이트립 lite

로그인 없이 누구나 데이트 코스를 보고, 올리고, 공유하는 사이트. 상위 폴더의 데이트립과 코드·패키지·DB가 모두 분리된 독립 앱이다.

## 화면

- `/`: 코스 목록, 검색, 지역 필터
- `/new`: 장소 검색 → 순서 정하기 → 이름 붙이기
- `/c/{id}`: 코스 상세, 링크 공유, 내용 복사

## 로컬 실행

```bash
cd lite
npm install
cp .env.example .env   # 값 채우기
npx prisma migrate deploy
npm run dev
```

## Vercel 배포

1. 같은 저장소로 **새 프로젝트**를 만들고 Root Directory를 `lite`로 지정한다.
2. 이 브랜치를 배포하려면 Production Branch도 이 브랜치로 바꾼다.
3. `.env.example`의 환경변수를 등록한다. DB는 새로 만든 것을 쓴다.
4. 카카오 개발자 콘솔의 JavaScript 키 도메인에 새 사이트 주소를 추가한다. 빠뜨리면 지도가 뜨지 않는다.

## 운영

- 삭제 버튼은 코스를 등록한 브라우저에만 보인다. 브라우저 데이터를 지우면 본인도 삭제할 수 없다.
- 부적절한 코스는 운영자가 `npx prisma studio`에서 `Course` 행을 지운다. 장소는 함께 삭제된다.
- 등록은 IP당 10분에 5회, 장소 검색은 1분에 60회로 제한한다. 공개 배포에는 Upstash 설정을 권장한다 (`src/lib/rateLimit.ts`).
