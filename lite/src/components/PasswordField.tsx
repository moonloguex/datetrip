type Props = Readonly<{ value: string; onChange: (value: string) => void; label: React.ReactNode; hint?: string }>

export function PasswordField({ value, onChange, label, hint }: Props) {
  return (
    <label className="block">
      <span className="mb-2 block font-semibold">{label}</span>
      <input
        type="password"
        // 휴대폰에서 숫자 자판을 띄운다. type="number"는 0으로 시작하는 값을 망가뜨린다
        inputMode="numeric"
        autoComplete="off"
        maxLength={4}
        value={value}
        onChange={(e) => onChange(e.target.value.replace(/\D/g, ""))}
        placeholder="숫자 4자리"
        className="field max-w-40"
      />
      {hint && <span className="mt-2 block text-sm text-muted-foreground">{hint}</span>}
    </label>
  )
}
