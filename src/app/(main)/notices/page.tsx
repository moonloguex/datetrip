import type { Metadata } from "next"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import { TERMS_REVISION } from "@/lib/termsRevision"

export const metadata: Metadata = {
  title: "공지사항 - 데이트립",
}

const NOTICE_CONTENT = `
# 공지사항

## 이용약관 및 개인정보처리방침 변경 안내

안녕하세요, 데이트립입니다.

탈퇴할 때 공개 코스를 남길 수 있는 선택지를 추가하면서 이용약관과 
개인정보처리방침을 아래와 같이 변경합니다.

**시행일: ${TERMS_REVISION.label}**

### 무엇이 바뀌나요?

- 탈퇴할 때 공개 코스를 **모두 삭제**할지 **남길지** 직접 고를 수 있습니다. 
  기본값은 모두 삭제입니다.
- 남기기를 고르면 공개 코스와 그 사진의 작성자가 "탈퇴한 사용자"로 바뀌고, 
  계정 정보와의 연결은 끊어집니다.
- 비공개 코스와 계정 정보는 선택과 관계없이 즉시 삭제됩니다.
- 남긴 코스는 탈퇴 후 직접 수정하거나 삭제할 수 없습니다. 삭제를 원하시면 
  [문의하기](/contact)로 요청해 주세요.

### 변경 전후 비교

| 조항 | 변경 전 | 변경 후 |
|------|---------|---------|
| 이용약관 제9조 제2항 | 탈퇴 시 회원의 개인정보 및 작성 콘텐츠는 즉시 파기됩니다. | 탈퇴 시 회원의 개인정보 및 작성 콘텐츠는 즉시 파기됩니다. 단, 회원이 탈퇴할 때 공개 코스를 남기기로 선택한 경우 공개 코스와 그 사진은 작성자를 "탈퇴한 사용자"로 바꾸어 계속 게시되며, 비공개 코스는 파기됩니다. |
| 개인정보처리방침 제1조 | 작성한 코스 정보 | 작성한 코스 정보, 업로드한 사진 (이미 수집하던 항목을 명확히 적었습니다) |
| 개인정보처리방침 제3조 | 작성한 코스: 탈퇴 시 익명 처리 또는 파기 | 작성한 코스와 업로드한 사진: 탈퇴 시 즉시 파기. 단, 이용자가 남기기로 선택한 공개 코스와 그 사진은 작성자 정보를 분리해 익명으로 보관 |
| 개인정보처리방침 제6조 | (없음) | 탈퇴할 때 남긴 공개 코스의 삭제를 문의하기로 요청할 수 있음 |

### 변경에 동의하지 않으시면

시행일 전까지 서비스 이용을 중단하고 마이페이지에서 탈퇴하실 수 있습니다. 
궁금한 점은 [문의하기](/contact)로 보내주세요.
`

export default function NoticesPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 prose prose-sm sm:prose-base">
      <ReactMarkdown remarkPlugins={[remarkGfm]}>{NOTICE_CONTENT}</ReactMarkdown>
    </main>
  )
}
