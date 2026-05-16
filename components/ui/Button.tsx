'use client'

import { motion } from 'framer-motion'

const variants = {
  primary: 'bg-brand text-white hover:bg-brand/90',
  outline: 'border border-white/20 text-white hover:bg-white/5',
  ghost: 'text-brand hover:bg-brand/10',
}

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-3 text-sm md:text-base',
  lg: 'px-6 py-3.5 text-base md:text-lg',
}

type Props = {
  variant?: 'primary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
  onClick?: () => void
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  onClick,
}: Props) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand/40 ${variants[variant]} ${sizes[size]}`}
    >
      {children}
    </motion.button>
  )
}
