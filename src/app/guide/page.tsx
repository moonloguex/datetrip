import type { Metadata } from "next"

export const metadata: Metadata = { title: "이용 안내와 개인정보" }

const sections: { title: string; items: string[] }[] = [
  {
    title: "코스 올리기",
    items: [
      "로그인 없이 누구나 올릴 수 있고, 올린 코스는 모두에게 공개돼요.",
      "이름, 연락처, 집 주소처럼 개인을 알아볼 수 있는 내용은 적지 마세요.",
    ],
  },
  {
    title: "수정과 삭제",
    items: [
      "등록한 브라우저에서는 바로 수정하고 삭제할 수 있어요.",
      "쿠키를 지우거나 시크릿 창에서 등록하면 이 권한이 사라져요.",
      "등록할 때 4자리 비밀번호를 정해 두면 다른 기기에서도 수정할 수 있어요. 잊으면 다시 알려 드릴 수 없어요.",
      "카드나 휴대폰에 쓰는 비밀번호는 쓰지 마세요.",
    ],
  },
  {
    title: "신고",
    items: ["서로 다른 곳에서 신고가 3번 들어오면 코스가 자동으로 가려지고, 운영자가 확인해요."],
  },
  {
    title: "저장하는 정보",
    items: [
      "코스 내용: 직접 입력한 제목·소개·장소 이름·메모, 지도에 찍은 위치, 고른 카카오맵 장소의 ID. 삭제하면 바로 지워져요.",
      "수정 권한 쿠키: 등록하거나 비밀번호로 열 때 브라우저에 저장하고, 서버에는 알아볼 수 없게 바꾼 값만 남겨요. 최대 400일 유지돼요.",
      "수정 비밀번호: 원래 숫자를 저장하지 않고 해시 값만 저장해요.",
      "IP 주소: 도배를 막기 위해 요청 횟수를 셀 때 잠시 쓰고(Upstash, 최대 약 2시간), 신고할 때는 중복 신고를 거르기 위해 알아볼 수 없게 바꾼 값만 저장해요.",
      "지도를 보여 주기 위해 카카오맵을 불러와요. 장소 검색어는 카카오로 전달돼요.",
    ],
  },
]

export default function GuidePage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold tracking-tight">이용 안내와 개인정보</h1>
      {sections.map((section) => (
        <section key={section.title} className="mt-8">
          <h2 className="text-lg font-semibold">{section.title}</h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed">
            {section.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
