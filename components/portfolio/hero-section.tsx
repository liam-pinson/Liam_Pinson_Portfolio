'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowDown, MapPin, Mail } from 'lucide-react'
import { personalInfo } from '@/lib/portfolio-data'

export default function HeroSection() {
  const [titleIndex, setTitleIndex] = useState(0)
  const titles = personalInfo?.titles ?? []

  useEffect(() => {
    if ((titles?.length ?? 0) <= 1) return
    const interval = setInterval(() => {
      setTitleIndex((prev: number) => (prev + 1) % (titles?.length ?? 1))
    }, 3000)
    return () => clearInterval(interval)
  }, [titles?.length])

  const handleScrollDown = () => {
    const el = document.querySelector('#experience')
    el?.scrollIntoView?.({ behavior: 'smooth' })
  }

  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-center hero-gradient overflow-hidden"
    >
      {/* Decorative grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(128,128,128,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(128,128,128,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative mx-auto max-w-[1200px] px-6 py-32 md:py-40">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {/* Greeting badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Available for opportunities
          </motion.div>

          {/* Name */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-4">
            {personalInfo?.name ?? 'Liam Martin Pinson'}
          </h1>

          {/* Rotating title */}
          <div className="h-10 md:h-12 mb-6 overflow-hidden">
            <motion.p
              key={titleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="font-display text-xl md:text-2xl lg:text-3xl font-semibold text-primary tracking-tight"
            >
              {titles?.[titleIndex] ?? 'Software Engineer'}
            </motion.p>
          </div>

          {/* Bio */}
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl leading-relaxed mb-8">
            {personalInfo?.bio ?? ''}
          </p>

          {/* Meta info */}
          <div className="flex flex-wrap gap-4 mb-10">
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="w-4 h-4" />
              {personalInfo?.location ?? 'United States'}
            </span>
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="w-4 h-4" />
              {personalInfo?.email ?? ''}
            </span>
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => document.querySelector('#contact')?.scrollIntoView?.({ behavior: 'smooth' })}
              className="px-6 py-3 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-all hover:shadow-lg active:scale-[0.98]"
            >
              Get in Touch
            </button>
            <button
              onClick={() => document.querySelector('#projects')?.scrollIntoView?.({ behavior: 'smooth' })}
              className="px-6 py-3 bg-secondary text-secondary-foreground font-medium rounded-lg hover:bg-secondary/80 transition-all active:scale-[0.98]"
            >
              View Projects
            </button>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={handleScrollDown}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Scroll down"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.button>
      </div>
    </section>
  )
}
