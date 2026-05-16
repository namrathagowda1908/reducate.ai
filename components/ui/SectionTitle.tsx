type Props = {
  title: string
  subtitle: string
}

export function SectionTitle({ title, subtitle }: Props) {
  return (
    <div className="mb-10 text-center md:mb-14">
      <p className="mb-3 text-sm font-medium uppercase tracking-[0.28em] text-brand-light">{subtitle}</p>
      <h2 className="text-3xl font-bold text-white md:text-4xl">{title}</h2>
    </div>
  )
}
