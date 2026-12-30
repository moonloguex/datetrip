# 데이트립 간소화판

로그인 없이 누구나 데이트 코스를 올리고, 링크로 공유하는 사이트입니다.
본 서비스(`main` 브랜치)와 코드·DB를 공유하지 않는 별도 버전입니다.

## 실행

1. **본 서비스와 다른** 빈 PostgreSQL 데이터베이스를 만듭니다. (Neon이면 새 프로젝트)
2. `.env.example`을 `.env.local`로 복사해 값을 채웁니다.
3. 카카오 개발자 콘솔의 JavaScript SDK 도메인에 접속할 주소를 등록합니다.

```bash
npm install
npm run db:migrate   # 테이블 생성
npm run dev
```

## 배포

`vercel.json`의 `git.deploymentEnabled: false`가 푸시로 인한 자동 배포를 막고 있습니다.
배포하려면 새 Vercel 프로젝트를 만들고 환경변수를 넣은 뒤 이 설정을 지우세요.
`npm run build`는 마이그레이션을 실행하지 않으므로 `npm run db:migrate`를 따로 실행해야 합니다.

## 신고 처리

서로 다른 IP 3곳이 신고하면 코스가 자동으로 가려집니다.

```bash
npm run moderate                # 신고된 코스 목록
npm run moderate hide <id>      # 가리기
npm run moderate restore <id>   # 다시 공개 (신고 초기화)
npm run moderate delete <id>    # 영구 삭제
```

## 검사

```bash
npm test && npm run lint && npx tsc --noEmit
```
