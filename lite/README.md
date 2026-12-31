# 데이트립 lite

로그인 없이 누구나 데이트 코스를 보고, 올리고, 공유하는 사이트. 상위 폴더의 데이트립과 코드·패키지·DB가 모두 분리된 독립 앱이다.

## 화면

- `/`: 코스 지도와 목록, 검색, 지역 필터. 지도에 보이는 코스만 목록에 나온다
- `/new`: 장소마다 지도에 핀 찍기 → 이름 입력 → 코스 이름과 동네 입력
- `/c/{id}`: 코스 상세, 링크 공유, 내용 복사, 신고
- `/c/{id}/edit`: 수정과 삭제
- `/terms`, `/privacy`: 이용약관, 개인정보처리방침

## 로컬 실행

```bash
cd lite
npm install
cp .env.example .env   # 값 채우기
npm run db:migrate
npm run db:seed        # 선택. 전국 추천 코스 100개 넣기
npm run dev
```

## Vercel 배포

1. 같은 저장소로 **새 프로젝트**를 만들고 Root Directory를 `lite`로 지정한다.
2. 이 브랜치를 배포하려면 Production Branch도 이 브랜치로 바꾼다.
3. `.env.example`의 환경변수를 등록한다. DB는 새로 만든 것을 쓴다.
4. 로컬 `.env`에 같은 DB 주소를 넣고 `npm run db:migrate`를 실행한다. **빌드는 DB를 바꾸지 않으므로** 처음 배포할 때와 `prisma/migrations`가 늘어날 때마다, 배포 전에 직접 실행해야 한다.
5. 카카오 개발자 콘솔의 JavaScript 키 도메인에 새 사이트 주소를 추가한다. 빠뜨리면 지도가 뜨지 않는다.

## 운영

- 수정과 삭제는 등록한 브라우저에서는 바로, 다른 기기에서는 4자리 수정 비밀번호로 한다. 비밀번호를 정하지 않고 쿠키를 지우면 본인도 수정할 수 없다.
- 비밀번호를 연속으로 5번 틀릴 때마다 그 코스의 비밀번호 사용이 1, 2, 4...시간 잠긴다. 등록한 브라우저는 영향이 없다.
- 신고는 DB의 `Report`에 쌓이고, Slack을 연결하면 알림이 온다. 자동으로 숨기지는 않는다. Slack 없이 처리할 때는 `npx prisma studio`에서 `Course`의 `hiddenAt`에 시각을 넣어 숨기거나, 행을 삭제한다(장소와 신고도 함께 삭제).
- 등록과 신고는 IP당 10분에 5회, 수정·삭제 시도는 10분에 20회, 장소 검색은 1분에 60회로 제한한다. 사이트 전체 등록은 1시간에 30개까지이고, 상한에 닿으면 Slack으로 한 번 알린다 (`src/lib/rateLimit.ts`).
- **Upstash는 공개 배포 필수다.** 없으면 서버 인스턴스마다 횟수를 따로 세므로 위 제한이 크게 느슨해진다. 운영 환경에서 빠져 있으면 서버 로그에 오류를 남긴다.
- 링크, 전화번호, 메신저 유도 문구가 든 글은 등록되지 않는다. 막을 도메인 끝자리와 문구는 `src/lib/course.ts`의 `BLOCKED_TLDS`, `SPAM_KEYWORDS`에서 고친다.

### 오류 알림 (Sentry)

1. https://sentry.io 에서 **Create Project → Next.js**로 lite 전용 프로젝트를 만든다. 기존 데이트립 프로젝트와 섞지 않는다.
2. **Settings → Projects → (프로젝트) → Client Keys (DSN)**의 DSN을 Vercel 환경변수 `NEXT_PUBLIC_SENTRY_DSN`에 넣고 다시 배포한다.
3. 같은 프로젝트의 **Security & Privacy**에서 **Prevent Storing of IP Addresses**를 켠다. 브라우저가 Sentry에 직접 접속하므로 이 설정까지 켜야 개인정보처리방침의 내용과 맞는다.
4. **Alerts → Create Alert**에서 새 오류가 생기면 메일이나 Slack으로 알리도록 정한다.
5. (선택) 오류 위치를 원래 코드로 보려면 `SENTRY_AUTH_TOKEN`, `SENTRY_ORG`, `SENTRY_PROJECT`를 모두 넣는다. 하나라도 없으면 업로드를 건너뛰고 빌드는 그대로 된다.

코스 내용, 비밀번호, 쿠키, 검색어, 웹훅 주소는 보내기 직전에 지운다 (`src/lib/sentry.ts`). Sentry 패키지를 올릴 때는 `tests/sentry.test.ts`가 통과하는지 꼭 확인한다.

### 접속 확인

1. 배포한 뒤 `https://{사이트 주소}/api/health`를 열어 `{"ok":true}`가 나오는지 본다. DB에 닿지 못하면 503과 `{"ok":false}`가 나온다.
2. 접속 확인 서비스에 이 주소를 **10~15분 간격**으로 등록한다. 더 자주 부르면 쉬고 있던 Neon DB가 계속 깨어 있어 사용 시간을 쓴다.
3. 응답 코드가 200이 아니면 메일이나 Slack으로 알리도록 정한다.

## 약관과 개인정보처리방침

- 공개하기 전에 `src/lib/legal.ts`에서 `[확인 필요`를 검색해 모두 채우고, `NEXT_PUBLIC_CONTACT_EMAIL`을 설정한다.
- 외부 서비스나 저장하는 정보를 바꾸면 `src/lib/legal.ts`와 `src/app/privacy/page.tsx`도 함께 고친다.
- 약관과 방침을 바꿀 때는 시행 7일 전부터 해당 페이지에 알린다.

## Slack 관제

새 코스, 코스 수정, 신고가 Slack 채널로 온다. 메시지의 버튼으로 숨기거나, 다시 보이게 하거나, 삭제한다.

1. https://api.slack.com/apps 에서 **Create New App → From scratch**를 눌러 앱을 만들고 워크스페이스를 고른다.
2. **Incoming Webhooks**를 켜고 **Add New Webhook to Workspace**로 알림 받을 채널을 고른다. 나온 주소를 `SLACK_WEBHOOK_URL`에 넣는다.
3. **Basic Information → App Credentials**의 **Signing Secret**을 `SLACK_SIGNING_SECRET`에 넣는다.
4. 사이트를 배포한 뒤 **Interactivity & Shortcuts**를 켜고 **Request URL**에 `https://{사이트 주소}/api/slack`을 넣는다. 그 전에는 알림은 오지만 버튼이 동작하지 않는다.

- 채널에 있는 사람은 누구나 버튼을 누를 수 있으므로 **비공개 채널**을 쓴다.
- 숨긴 코스는 작성자에게도 "찾을 수 없는 코스"로 보인다.
- 알림 속 "코스 보기" 링크는 Vercel에서는 운영 주소로, 로컬에서는 `localhost:3000`으로 연결된다.

## 추천 코스

`npm run db:seed`는 `prisma/seedCourses.ts`의 전국 추천 코스 100개를 `.env`의 DB에 넣는다.

- 여러 번 실행해도 없는 코스만 추가하고, 이미 있는 코스는 고친 내용까지 그대로 둔다. 지운 추천 코스는 다시 실행하면 되살아나므로, 계속 빼려면 삭제 대신 숨긴다.
- 사용자가 올린 코스와 똑같이 저장되고 표시된다. 수정 열쇠는 남기지 않으므로 고치거나 지울 때는 `npx prisma studio`를 쓴다.
- 좌표는 Overture Maps와 OpenStreetMap 공개 데이터에서 가져왔다. 라이선스에 따라 화면 아래의 출처 표시를 유지한다.

## 카카오 데이터 정책

카카오 로컬 API 응답의 장소명, 주소, 좌표, 카테고리는 DB에 저장하지 않는다 (카카오 데브톡 공식 답변 2026-10-23 기준).

- 저장하는 카카오 값은 장소 ID 하나다. 카카오맵 링크는 ID로 만든다.
- 장소 이름은 작성자가 입력하고, 좌표는 작성자가 지도를 눌러 찍는다. 검색 결과로 이름을 채우거나 핀을 자동으로 찍는 기능을 넣지 않는다.
- 검색 결과는 고르는 동안 화면에만 보여주고, 좌표는 지도를 그 근처로 옮기는 데만 쓴다.
