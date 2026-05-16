'use client'

import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { fadeUp, staggerContainer } from '../lib/animations'
import { useAnimatedCounter } from '../hooks/useAnimatedCounter'

const metrics = [
  { label: 'Students Enrolled', value: 50_000 },
  { label: 'Expert Mentors', value: 120 },
  { label: 'Satisfaction Rate', value: 98 },
]

export default function StatsBar() {
  const { count: studentsCount, ref: studentsRef } = useAnimatedCounter(50000)
  const { count: mentorsCount, ref: mentorsRef } = useAnimatedCounter(120)
  const { count: ratingCount, ref: ratingRef } = useAnimatedCounter(98)

  return (
    <Section className="bg-[#08101f]" id="stats">
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
        <div className="grid gap-6 md:grid-cols-3">
          <motion.div variants={fadeUp} custom={0} className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
            <div ref={studentsRef} className="text-4xl font-bold text-white">{studentsCount.toLocaleString()}</div>
            <p className="mt-3 text-sm uppercase tracking-[0.24em] text-slate-400">Students Enrolled</p>
          </motion.div>
          <motion.div variants={fadeUp} custom={1} className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
            <div ref={mentorsRef} className="text-4xl font-bold text-white">{mentorsCount}+</div>
            <p className="mt-3 text-sm uppercase tracking-[0.24em] text-slate-400">Expert Mentors</p>
          </motion.div>
          <motion.div variants={fadeUp} custom={2} className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
            <div ref={ratingRef} className="text-4xl font-bold text-white">{ratingCount}%</div>
            <p className="mt-3 text-sm uppercase tracking-[0.24em] text-slate-400">Satisfaction Rate</p>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  )
}
