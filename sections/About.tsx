'use client'

import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { Button } from '../components/ui/Button'
import { SectionTitle } from '../components/ui/SectionTitle'
import { fadeUp } from '../lib/animations'

export default function About() {
  return (
    <Section id="about" className="overflow-hidden" bg="alt">
      <SectionTitle title="Mission-driven learning." subtitle="About Reducate" />

      <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <p className="max-w-xl text-base leading-8 text-slate-300">
            Reducate brings together guided programs, real mentors, and an adaptive learning experience so you can move from concept to code with confidence.
          </p>
          <ul className="mt-8 space-y-4 text-slate-300">
            <li>• Practical project-based programs for developers and designers.</li>
            <li>• Hands-on mentorship and career guidance aligned to the market.</li>
            <li>• Accessible, responsive learning built for modern workflows.</li>
          </ul>
          <div className="mt-8">
            <Button variant="ghost" size="lg">Learn More</Button>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-glow"
        >
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-brand via-accent to-slate-300 opacity-60" />
          <div className="mt-4 space-y-6">
            <div className="rounded-3xl bg-[#091424] p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-brand-light">Our focus</p>
              <p className="mt-4 text-lg font-semibold text-white">Fast feedback, practical growth.</p>
            </div>
            <div className="rounded-3xl bg-[#091424] p-6">
              <p className="text-sm uppercase tracking-[0.28em] text-brand-light">Built for learners</p>
              <p className="mt-4 text-lg font-semibold text-white">A single page that gives your audience a polished first impression.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  )
}
