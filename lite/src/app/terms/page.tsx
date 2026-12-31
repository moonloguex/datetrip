import type { Metadata } from "next"
import Link from "next/link"
import { Contact, LegalPage, List, Section } from "@/components/LegalPage"

export const metadata: Metadata = { title: "이용약관" }

export default function TermsPage() {
  return (
    <LegalPage title="이용약관" intro="데이트립은 데이트 코스를 보고, 올리고, 공유하는 서비스예요. 서비스를 이용하면 이 약관이 적용돼요.">
      <Section title="1. 코스 공개">
        <p>
          올린 코스는 누구나 볼 수 있고, 링크로 공유할 수 있어요. 등록한 브라우저나 수정 비밀번호로 언제든 고치거나 삭제할 수 있어요. 비밀번호를 정하지 않고
          쿠키를 지우면 직접 고칠 수 없으니 <Contact />로 문의해주세요.
        </p>
      </Section>

      <Section title="2. 올리면 안 되는 내용">
        <List
          items={[
            "광고, 홍보, 링크, 연락처",
            "다른 사람의 이름, 연락처, 사는 곳 같은 개인정보",
            "음란하거나 폭력적인 내용",
            "다른 사람의 명예를 훼손하거나 모욕하는 내용",
            "저작권 등 다른 사람의 권리를 침해하는 내용",
            "사실과 다른 줄 알면서 올리는 허위 정보",
            "같은 내용을 반복하거나 프로그램으로 대량 등록하는 행위",
          ]}
        />
      </Section>

      <Section title="3. 저작권">
        <p>
          코스의 저작권은 작성자에게 있어요. 작성자는 서비스 안에서 코스를 보여주고 공유 미리보기로 표시하는 데 필요한 범위에서, 운영자가 코스를 무료로
          이용하도록 허락해요. 이 허락은 독점적이지 않아서 작성자는 코스를 다른 곳에도 자유롭게 쓸 수 있어요. 코스를 삭제하면 이 허락도 끝나요.
        </p>
      </Section>

      <Section title="4. 숨김과 삭제">
        <p>
          약관이나 법령을 어긴 코스는 운영자가 미리 알리지 않고 숨기거나 삭제할 수 있어요. 작성자의 연락처를 받지 않으므로 따로 알려드리기 어려워요. 잘못
          처리됐다고 생각하면 <Contact />로 알려주세요.
        </p>
      </Section>

      <Section title="5. 권리를 침해받았을 때">
        <p>
          코스가 사생활이나 명예 등 권리를 침해한다면 <Contact />로 삭제를 요청해주세요. 코스 주소와 침해받은 사실을 설명하는 내용을 함께 보내주세요.
        </p>
        <p>
          운영자는 정보통신망법 제44조의2에 따라 확인한 뒤 바로 삭제하거나 임시조치를 해요. 권리를 침해했는지 판단하기 어렵거나 다툼이 예상되면 최대 30일
          동안 코스를 볼 수 없게 하는 임시조치를 할 수 있어요.
        </p>
      </Section>

      <Section title="6. 장소 정보">
        <p>
          운영자가 올린 추천 코스를 포함해, 장소의 위치, 영업 여부, 가격 등이 정확하거나 최신이라고 보장하지 않아요. 가기 전에 공식 정보를 확인해주세요.
        </p>
      </Section>

      <Section title="7. 서비스 변경과 책임">
        <p>
          서비스는 무료로 제공되고, 점검이나 운영 사정에 따라 바뀌거나 멈출 수 있어요. 운영자의 고의나 과실이 없는 손해는 책임지지 않아요. 다만 법령이 정한
          이용자의 권리는 제한하지 않아요.
        </p>
      </Section>

      <Section title="8. 약관 변경">
        <p>약관을 바꾸면 시행하기 7일 전부터 이 페이지에 바뀐 내용과 시행일을 알려드려요.</p>
      </Section>

      <Section title="9. 준거법">
        <p>이 약관에는 대한민국 법을 적용해요.</p>
      </Section>

      <p className="mt-10">
        개인정보를 어떻게 다루는지는{" "}
        <Link href="/privacy" className="underline underline-offset-2">
          개인정보처리방침
        </Link>
        에서 확인할 수 있어요.
      </p>
    </LegalPage>
  )
}
