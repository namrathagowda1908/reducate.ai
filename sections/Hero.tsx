'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { fadeUp, staggerContainer } from '../lib/animations'

export default function Hero() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-dark px-4 py-20 sm:px-6 lg:px-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(13,_71,_161,_0.22),_transparent_55%)]" />
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-center text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 max-w-3xl"
        >
          <motion.div variants={fadeUp} custom={0}>
            <Badge>Empowering learners with AI</Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="mt-8 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Learn. Build. Grow.
          </motion.h1>

          <motion.p variants={fadeUp} custom={2} className="mx-auto mt-6 max-w-2xl text-base text-slate-300 sm:text-lg">
            A modern landing page built for all learners: live mentorship, practical programs, and AI-powered guidance to move fast.
          </motion.p>

          <motion.div variants={fadeUp} custom={3} className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg">Get Started Free</Button>
            <Button variant="outline" size="lg">Explore Programs</Button>
          </motion.div>
        </motion.div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle_at_bottom,_rgba(255,_107,_44,_0.18),_transparent_40%)]" />
      </div>

      {!prefersReducedMotion ? (
        <div className="absolute inset-x-0 bottom-0 h-72 overflow-hidden">
          <div className="absolute left-1/2 top-10 h-56 w-56 -translate-x-1/2 rounded-full bg-brand/10 blur-3xl" />
        </div>
      ) : null}
    </section>
  )
}
