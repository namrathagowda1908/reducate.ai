type SectionProps = {
  children: React.ReactNode
  id?: string
  className?: string
  bg?: 'default' | 'alt'
}

export function Section({ children, id, className = '', bg = 'default' }: SectionProps) {
  return (
    <section id={id} className={`${className} py-20 sm:py-24 ${bg === 'alt' ? 'bg-dark-2' : 'bg-dark'}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}
