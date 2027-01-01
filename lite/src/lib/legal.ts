// 이용약관과 개인정보처리방침에 들어가는 사실을 한곳에 모은다. 업체나 보관 기간이 바뀌면 여기만 고친다.
// 확인하지 못한 값은 추측하지 않고 "[확인 필요: ...]"로 남긴다. 공개 전에 이 표시를 검색해 모두 채운다.

export const OPERATOR = "moonloguex"
export const PRIVACY_OFFICER = "[확인 필요: 보호책임자 성명]"
export const EFFECTIVE_DATE = "[확인 필요: 시행일]"

// NEXT_PUBLIC_ 값은 빌드할 때 코드에 박히므로, 바꾼 뒤에는 다시 배포해야 한다
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null

// 신고 창도 이 파일을 쓰므로, 방문자의 브라우저 콘솔에는 남지 않게 서버에서만 경고한다
if (!CONTACT_EMAIL && typeof window === "undefined") {
  console.warn("[legal] NEXT_PUBLIC_CONTACT_EMAIL이 없어 문의 링크를 숨깁니다. 공개 전에 설정하세요")
}

export type Vendor = {
  name: string
  /** 업체가 있는 국가 */
  country: string
  /** 데이터가 실제로 저장되거나 처리되는 위치 */
  region: string
  contact: string
  /** 맡긴 일이자 이전 목적 */
  task: string
  items: string
  /** 이전 시기와 방법 */
  transfer: string
  retention: string
}

/** 개인정보 보호법 제28조의8에 따라 국외 이전 사실을 알려야 하는 업체. */
export const OVERSEAS_VENDORS: Vendor[] = [
  {
    name: "Vercel Inc.",
    country: "미국",
    region: "[확인 필요: Vercel 함수 실행 리전]",
    // 출처: vercel.com/legal/privacy-notice (2027-01-01 확인)
    contact: "privacy@vercel.com",
    task: "사이트 운영(서버)과 접속 기록 보관",
    items: "IP 주소, 접속 시각, 요청 주소, 브라우저 정보, 사이트를 오가는 입력 내용과 쿠키",
    transfer: "사이트에 접속하거나 코스를 올릴 때마다 암호화된 통신으로 전송",
    retention: "[확인 필요: Vercel 로그 보관 기간]",
  },
  {
    // Neon은 Databricks에 인수돼 개인정보 문의도 Databricks가 받는다 (neon.com/privacy-guide → Databricks 개인정보 고지, 2027-01-01 확인)
    name: "Neon, LLC (Databricks)",
    country: "미국",
    region: "[확인 필요: Neon DB 리전]",
    contact: "privacy@databricks.com",
    task: "데이터베이스 보관",
    items: "닉네임, 코스 내용, 수정 권한 쿠키와 수정 비밀번호의 해시, 신고 이유와 시각",
    transfer: "코스를 올리거나 고치거나 신고할 때 암호화된 통신으로 전송",
    retention: "코스를 삭제할 때까지. 복구용 백업은 [확인 필요: Neon 백업 보관 기간]",
  },
  {
    name: "Upstash, Inc.",
    country: "미국",
    region: "[확인 필요: Upstash Redis 리전]",
    // 출처: upstash.com/trust/privacy. 일반 문의는 support@, EU-미국 데이터 프라이버시 프레임워크 문의는 privacy@ (2027-01-01 확인)
    contact: "support@upstash.com",
    task: "도배를 막기 위한 이용 횟수 확인",
    items: "IP 주소, 이용 횟수",
    transfer: "등록, 수정, 신고, 장소 검색을 할 때 암호화된 통신으로 전송",
    retention: "최대 1시간 뒤 자동 삭제",
  },
  {
    name: "Slack Technologies, LLC",
    country: "미국",
    // Slack은 기본 저장 위치가 AWS 미국이고, 저장 위치 선택(데이터 레지던시)은 Business+·Enterprise 플랜에만 있다.
    // 무료·Pro 워크스페이스라면 이 값이 맞다. 상위 플랜에서 지역을 골랐다면 고친다 (slack.com/help/articles/360035633934)
    region: "미국 (Amazon Web Services)",
    // 출처: Slack 개인정보처리방침의 Contacting Slack (2027-01-01 확인)
    contact: "privacy@slack.com",
    task: "새 코스, 수정, 신고를 운영자에게 알림",
    items: "닉네임, 코스 내용, 신고 이유",
    transfer: "코스를 올리거나 고치거나 신고할 때 암호화된 통신으로 전송",
    retention: "[확인 필요: Slack 메시지 보관 기간]. 사이트에서 코스를 삭제해도 이미 보낸 알림에는 내용이 남아요",
  },
  {
    name: "Functional Software, Inc. (Sentry)",
    country: "미국",
    region: "[확인 필요: Sentry 데이터 저장 리전]",
    // 출처: sentry.io/privacy (2027-01-01 확인)
    contact: "compliance@sentry.io",
    task: "오류 확인",
    items: "오류 내용과 시각, 오류가 난 화면의 주소, 브라우저 종류. IP 주소는 저장하지 않도록 설정해요",
    transfer: "오류가 나거나 처리 속도를 잴 때 암호화된 통신으로 전송",
    retention: "[확인 필요: Sentry 오류 보관 기간]",
  },
]

/** 국내 업체라 국외 이전에는 해당하지 않는다. */
export const KAKAO = {
  name: "주식회사 카카오",
  country: "대한민국",
  task: "지도 표시와 장소 검색",
  // 지도는 방문자의 브라우저가 카카오에 직접 접속하고, 검색은 우리 서버가 대신 요청한다
  items: "지도를 볼 때 브라우저가 카카오에 직접 접속해 IP 주소와 브라우저 정보가 전달돼요. 장소를 검색하면 검색어만 전달돼요",
  retention: "카카오의 개인정보처리방침에 따라요",
} as const
