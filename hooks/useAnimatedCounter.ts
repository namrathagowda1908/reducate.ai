'use client'

import { useEffect, useRef, useState } from 'react'

export function useAnimatedCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement | null>(null)
  const observer = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    if (!ref.current) return

    observer.current = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        const startTime = performance.now()

        const step = (time: number) => {
          const progress = Math.min((time - startTime) / duration, 1)
          const value = Math.round(target * (1 - Math.pow(1 - progress, 3)))
          setCount(value)
          if (progress < 1) requestAnimationFrame(step)
        }

        requestAnimationFrame(step)
      },
      { threshold: 0.5 }
    )

    observer.current.observe(ref.current)

    return () => {
      observer.current?.disconnect()
    }
  }, [target, duration])

  return { count, ref }
}
