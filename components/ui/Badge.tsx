type Props = {
  children: React.ReactNode
}

export function Badge({ children }: Props) {
  return (
    <span className="inline-flex rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand">
      {children}
    </span>
  )
}
