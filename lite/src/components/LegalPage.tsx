import { CONTACT_EMAIL, EFFECTIVE_DATE, OPERATOR } from "@/lib/legal"

type Props = Readonly<{ title: string; intro: string; children: React.ReactNode }>

export function LegalPage({ title, intro, children }: Props) {
  return (
    <article className="max-w-3xl leading-7">
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        시행일: {EFFECTIVE_DATE} · 운영자: {OPERATOR}
      </p>
      <p className="mt-6">{intro}</p>
      {children}
    </article>
  )
}

export function Section({ title, children }: Readonly<{ title: string; children: React.ReactNode }>) {
  return (
    <section className="mt-10 space-y-3">
      <h2 className="text-lg font-bold">{title}</h2>
      {children}
    </section>
  )
}

export function List({ items }: Readonly<{ items: React.ReactNode[] }>) {
  return (
    <ul className="list-disc space-y-1 pl-5">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  )
}

export function Contact() {
  if (!CONTACT_EMAIL) return <>[확인 필요: 문의 이메일]</>
  return (
    <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-2">
      {CONTACT_EMAIL}
    </a>
  )
}
