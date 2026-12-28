// 약관·개인정보 처리방침 개정의 시행일. 공지와 새 기능이 같은 배포에 들어 있으므로
// 시행일 전에는 기존 문구와 공지 배너를, 시행일부터는 새 문구와 "공개 코스 남기기"를 보여준다.
//
// 이용약관 제3조에 따라 시행 7일 전부터 공지해야 한다. 배포가 늦어지면 이 날짜도 함께 미룰 것.
// 시행일이 지나면 이 파일과 분기는 지워도 된다.
export const TERMS_REVISION = {
  // 서버는 UTC로 돌기 때문에 한국 시간(+09:00)을 명시.
  effectiveAt: new Date("2027-01-11T00:00:00+09:00"),
  label: "2027년 1월 11일",
}

export function isTermsRevisionEffective(now = new Date()): boolean {
  return now >= TERMS_REVISION.effectiveAt
}
