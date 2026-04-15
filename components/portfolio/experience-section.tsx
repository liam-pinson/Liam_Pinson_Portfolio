'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Briefcase, MapPin, Calendar } from 'lucide-react'
import { experiences } from '@/lib/portfolio-data'
import type { Experience } from '@/lib/portfolio-data'

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="relative pl-8 md:pl-12 pb-12 last:pb-0 group"
    >
      {/* Timeline line */}
      <div className="absolute left-0 md:left-4 top-0 bottom-0 w-px bg-border group-last:bg-gradient-to-b group-last:from-border group-last:to-transparent" />
      {/* Timeline dot */}
      <div className="absolute left-[-4px] md:left-[12px] top-1 w-[9px] h-[9px] rounded-full bg-primary ring-4 ring-background" />

      <div className="bg-card rounded-xl p-6 hover:shadow-lg transition-all duration-300 border border-border/50 hover:border-primary/20">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground tracking-tight">
              {exp?.role ?? 'Role'}
            </h3>
            <p className="text-primary font-medium text-sm">{exp?.company ?? 'Company'}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {exp?.period ?? ''}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {exp?.location ?? ''}
            </span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-4">{exp?.description ?? ''}</p>

        <ul className="space-y-2 mb-4">
          {(exp?.highlights ?? [])?.map?.((h: string, i: number) => (
            <li key={i} className="text-sm text-foreground/80 flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary/60 mt-1.5 shrink-0" />
              {h ?? ''}
            </li>
          )) ?? []}
        </ul>

        <div className="flex flex-wrap gap-2">
          {(exp?.technologies ?? [])?.map?.((tech: string) => (
            <span
              key={tech}
              className="px-2.5 py-1 text-xs font-medium rounded-md bg-secondary text-secondary-foreground"
            >
              {tech ?? ''}
            </span>
          )) ?? []}
        </div>
      </div>
    </motion.div>
  )
}

export default function ExperienceSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="experience" className="py-24 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            <Briefcase className="w-3 h-3" />
            Work Experience
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Where I&apos;ve worked
          </h2>
          <p className="text-muted-foreground max-w-xl">
            A timeline of my professional journey building software and infrastructure at scale.
          </p>
        </motion.div>

        <div className="max-w-3xl">
          {(experiences ?? [])?.map?.((exp: Experience, i: number) => (
            <ExperienceCard key={exp?.id ?? i} exp={exp} index={i} />
          )) ?? []}
        </div>
      </div>
    </section>
  )
}
