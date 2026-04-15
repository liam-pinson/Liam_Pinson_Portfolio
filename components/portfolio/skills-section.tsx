'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Cpu, Code2, Server, Cloud, Wrench } from 'lucide-react'
import { skillCategories } from '@/lib/portfolio-data'
import type { SkillCategory } from '@/lib/portfolio-data'

const icons: Record<string, any> = {
  'Languages': Code2,
  'Frontend': Cpu,
  'Backend': Server,
  'DevOps & Cloud': Cloud,
  'Tools & Practices': Wrench,
}

function SkillCategoryCard({ category, index }: { category: SkillCategory; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })
  const Icon = icons?.[category?.name ?? ''] ?? Code2

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card rounded-xl p-6 border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300"
    >
      <div className="flex items-center gap-3 mb-5">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="font-display text-lg font-semibold text-foreground tracking-tight">
          {category?.name ?? 'Skills'}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {(category?.skills ?? [])?.map?.((skill: string) => (
          <span
            key={skill}
            className="px-3 py-1.5 text-sm font-medium rounded-lg bg-muted text-foreground/80 hover:bg-primary/10 hover:text-primary transition-colors cursor-default"
          >
            {skill ?? ''}
          </span>
        )) ?? []}
      </div>
    </motion.div>
  )
}

export default function SkillsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="skills" className="py-24 md:py-32 bg-muted/30">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            <Cpu className="w-3 h-3" />
            Technical Skills
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Technologies & tools
          </h2>
          <p className="text-muted-foreground max-w-xl">
            The languages, frameworks, and platforms I work with every day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {(skillCategories ?? [])?.map?.((cat: SkillCategory, i: number) => (
            <SkillCategoryCard key={cat?.name ?? i} category={cat} index={i} />
          )) ?? []}
        </div>
      </div>
    </section>
  )
}
