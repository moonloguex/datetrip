import type { Metadata } from "next"
import { Contact, LegalPage, List, Section } from "@/components/LegalPage"
import { KAKAO, OVERSEAS_VENDORS, PRIVACY_OFFICER, type Vendor } from "@/lib/legal"

export const metadata: Metadata = { title: "개인정보처리방침" }

// 개인정보 보호법 제28조의8이 알리도록 정한 항목
const TRANSFER_ROWS: [string, (vendor: Vendor) => string][] = [
  ["국가", (v) => v.country],
  ["처리 위치", (v) => v.region],
  ["연락처", (v) => v.contact],
  ["항목", (v) => v.items],
  ["시기와 방법", (v) => v.transfer],
  ["목적", (v) => v.task],
  ["보유 기간", (v) => v.retention],
]

export default function PrivacyPage() {
  return (
    <LegalPage title="개인정보처리방침" intro="데이트립은 서비스를 운영하는 데 필요한 정보만 다뤄요. 어떤 정보를 왜, 얼마나 보관하는지 알려드려요.">
      <Section title="1. 처리하는 정보와 목적">
        <List
          items={[
            "IP 주소: 짧은 시간에 너무 많이 등록하거나 검색하는 것을 막기 위해 횟수를 세요.",
            "접속 기록(IP 주소, 접속 시각, 요청 주소, 브라우저 정보): 사이트를 안정적으로 운영하고 문제를 확인해요.",
            "수정 권한 쿠키: 코스를 올린 브라우저인지 확인해 수정과 삭제를 할 수 있게 해요.",
            "닉네임(선택): 코스 작성자로 표시해요.",
            "코스 내용(코스 이름, 동네, 소개, 장소 이름과 위치, 메모): 다른 사람에게 코스를 보여줘요.",
            "수정 비밀번호(선택): 다른 기기에서도 코스를 고칠 수 있게 해요. 원래 숫자는 저장하지 않고, 알아볼 수 없게 바꾼 값(해시)만 저장해요.",
            "신고 이유와 시각: 신고받은 코스를 확인해요. 신고한 사람이 누구인지는 저장하지 않아요.",
            "오류 정보(오류 내용과 시각, 화면 주소, 브라우저 종류): 오류를 찾아 고쳐요. IP 주소, 쿠키, 입력한 내용은 빼고 보내도록 설정했어요.",
          ]}
        />
        <p>닉네임과 코스 내용은 누구나 볼 수 있어요. 연락처나 다른 사람의 개인정보는 적지 말아 주세요.</p>
      </Section>

      <Section title="2. 보관 기간">
        <List
          items={[
            "횟수 제한용 IP 주소: 최대 1시간 보관하고 자동으로 지워요. 횟수를 세는 외부 저장소에 문제가 있을 때는 서버 메모리에 잠시 두고, 기한이 지난 기록은 다음 요청을 처리할 때나 서버가 종료될 때 지워요.",
            "수정 권한 쿠키: 마지막으로 등록하거나 수정한 날부터 최대 400일 동안 브라우저에 남아요.",
            "닉네임, 코스 내용, 수정 비밀번호 해시: 코스를 삭제할 때까지 보관해요.",
            "신고 기록: 신고받은 코스를 삭제하면 함께 지워요.",
            "운영자 알림, 접속 기록, 오류 정보, 백업: 4번에 적은 업체별 보유 기간을 따라요.",
          ]}
        />
      </Section>

      <Section title="3. 제3자 제공">
        <p>개인정보를 제3자에게 제공하지 않아요. 다만 법령에 따라 수사기관 등이 적법하게 요청하면 제공할 수 있어요.</p>
      </Section>

      <Section title="4. 처리 위탁과 국외 이전">
        <p>서비스를 운영하려고 아래 해외 업체에 일을 맡기고 있고, 이 과정에서 정보가 국외로 이전돼요.</p>
        {OVERSEAS_VENDORS.map((vendor) => (
          <div key={vendor.name} className="rounded-xl border p-4">
            <h3 className="font-semibold">{vendor.name}</h3>
            <dl className="mt-2 grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[6rem_1fr]">
              {TRANSFER_ROWS.map(([label, read]) => (
                <div key={label} className="contents">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="break-keep">{read(vendor)}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
        <p>
          <strong>거부하는 방법과 결과:</strong> 사이트를 이용하지 않으면 이전을 거부할 수 있어요. 코스를 올리거나 신고하지 않으면 데이터베이스와 운영자
          알림으로는 정보가 이전되지 않아요. 이미 올린 코스는 직접 삭제하거나 <Contact />로 요청해주세요. 다만 이 업체들 없이는 사이트를 운영할 수
          없어서, 거부하면 해당 기능이나 사이트를 이용할 수 없어요.
        </p>
        <p>
          지도와 장소 검색에는 국내 업체인 {KAKAO.name}({KAKAO.country})의 서비스를 써요. {KAKAO.items}. 보관 기간은 {KAKAO.retention}.
        </p>
      </Section>

      <Section title="5. 이용자의 권리와 행사 방법">
        <List
          items={[
            "올린 코스는 등록한 브라우저나 수정 비밀번호로 언제든 직접 고치거나 삭제할 수 있어요.",
            <>
              직접 할 수 없으면 <Contact />로 열람, 정정, 삭제, 처리 정지를 요청해주세요. 코스 주소를 함께 보내주시면 더 빨리 확인할 수 있어요.
            </>,
            "본인이 올린 코스인지 확인하기 위해 추가 정보를 여쭤볼 수 있어요.",
          ]}
        />
      </Section>

      <Section title="6. 파기 절차와 방법">
        <p>보관 기간이 끝나거나 삭제를 요청받으면 되살릴 수 없는 방법으로 지워요. 코스를 삭제하면 장소와 신고 기록도 데이터베이스에서 함께 지워요. 백업에 남은 내용은 백업 보관 기간이 끝나면 지워져요.</p>
      </Section>

      <Section title="7. 안전성 확보 조치">
        <List
          items={[
            "사이트와 주고받는 내용을 암호화된 통신(HTTPS)으로 보호해요.",
            "수정 비밀번호와 수정 권한 쿠키는 원본 대신 해시로 저장해요.",
            "비밀번호를 여러 번 틀리면 일정 시간 동안 그 코스의 비밀번호 사용을 막아요.",
            "수정 권한 쿠키는 화면의 스크립트가 읽지 못하게 설정해요.",
            "운영에 쓰는 계정은 운영자만 접근할 수 있게 관리해요.",
          ]}
        />
      </Section>

      <Section title="8. 쿠키와 브라우저 저장소">
        <p>
          수정 권한 쿠키 하나를 쓰고, 광고나 방문 추적용 쿠키는 쓰지 않아요. 보던 지도 위치는 브라우저 탭에만 잠시 저장하고 서버로 보내지 않아요. 브라우저
          설정에서 쿠키를 막거나 지울 수 있어요. 그래도 코스를 보고 올릴 수 있지만, 수정 비밀번호를 정하지 않았다면 올린 코스를 직접 고치거나 삭제할 수
          없어요.
        </p>
      </Section>

      <Section title="9. 개인정보 보호책임자">
        <List items={[`성명: ${PRIVACY_OFFICER}`, <>연락처: <Contact /></>]} />
        <p>
          다른 기관의 도움이 필요하면 개인정보침해신고센터(국번 없이 118)나 개인정보분쟁조정위원회(1833-6972)에 문의할 수 있어요.
        </p>
      </Section>

      <Section title="10. 방침 변경">
        <p>내용이 바뀌면 시행하기 7일 전부터 이 페이지에 알려드려요.</p>
      </Section>
    </LegalPage>
  )
}
