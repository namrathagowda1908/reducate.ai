import type { Metadata } from 'next'
import { DM_Sans, Space_Mono } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({ subsets: ['latin'], weight: ['400', '500', '700'] })
const spaceMono = Space_Mono({ subsets: ['latin'], weight: ['400', '700'] })

export const metadata: Metadata = {
  title: 'Reducate — AI-powered learning landing page',
  description: 'Modern responsive landing page built with Next.js App Router, Tailwind CSS and Framer Motion.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${dmSans.className} ${spaceMono.className}`}>
        {children}
      </body>
    </html>
  )
}
