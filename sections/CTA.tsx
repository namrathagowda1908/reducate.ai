'use client'

import { Button } from '../components/ui/Button'
import { Section } from '../components/Section'

export default function CTA() {
  return (
    <Section id="cta" className="bg-[radial-gradient(circle_at_top,_rgba(255,_107,_44,_0.18),_transparent_55%)]">
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-10 text-center shadow-glow sm:p-14">
        <p className="text-sm font-medium uppercase tracking-[0.3em] text-brand-light">Ready to launch?</p>
        <h2 className="mt-5 text-3xl font-bold text-white sm:text-4xl">Start your first program with Reducate today.</h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-300">
          Build skills on a schedule that fits you, with mentors who help you ship high-quality work and feel confident every step of the way.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg">Join Now</Button>
          <Button variant="outline" size="lg">Book a Demo</Button>
        </div>
      </div>
    </Section>
  )
}
