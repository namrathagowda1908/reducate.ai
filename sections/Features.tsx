'use client'

import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { SectionTitle } from '../components/ui/SectionTitle'
import { featureCards } from '../lib/data'
import { fadeUp, staggerContainer } from '../lib/animations'

export default function Features() {
  return (
    <Section id="features">
      <SectionTitle title="Why choose Reducate?" subtitle="Programs & benefits" />
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-6 md:grid-cols-3">
        {featureCards.map((feature, index) => (
          <motion.article
            key={feature.title}
            variants={fadeUp}
            custom={index}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8 transition hover:-translate-y-1 hover:border-brand/40 hover:bg-white/10"
          >
            <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-brand/10 text-2xl text-brand">
              {feature.icon}
            </div>
            <h3 className="text-xl font-semibold text-white">{feature.title}</h3>
            <p className="mt-4 text-slate-300">{feature.description}</p>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  )
}
