'use client'

import { motion } from 'framer-motion'
import { Section } from '../components/Section'
import { SectionTitle } from '../components/ui/SectionTitle'
import { testimonials } from '../lib/data'
import { fadeUp, staggerContainer } from '../lib/animations'

export default function Testimonials() {
  return (
    <Section id="testimonials" bg="alt">
      <SectionTitle title="Trusted by learners." subtitle="Testimonials" />
      <motion.div variants={staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial, index) => (
          <motion.article
            key={testimonial.name}
            variants={fadeUp}
            custom={index}
            className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8 shadow-glow"
          >
            <p className="text-slate-200">“{testimonial.quote}”</p>
            <div className="mt-8">
              <p className="font-semibold text-white">{testimonial.name}</p>
              <p className="text-sm text-slate-400">{testimonial.role}</p>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </Section>
  )
}
