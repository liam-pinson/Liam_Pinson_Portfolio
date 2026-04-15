'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FolderGit2, ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import { projects } from '@/lib/portfolio-data'
import type { Project } from '@/lib/portfolio-data'

function statusColor(status?: string) {
  switch (status) {
    case 'active': return 'bg-green-500/10 text-green-600 dark:text-green-400'
    case 'in-progress': return 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400'
    case 'completed': return 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
    default: return 'bg-muted text-muted-foreground'
  }
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group bg-card rounded-xl p-6 border border-border/50 hover:border-primary/20 hover:shadow-lg transition-all duration-300 flex flex-col"
    >
      <div className="flex items-start justify-between mb-4">
        <FolderGit2 className="w-8 h-8 text-primary/70 group-hover:text-primary transition-colors" />
        <div className="flex items-center gap-2">
          {project?.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent"
              aria-label="View source code"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
          {project?.link && (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-muted-foreground hover:text-foreground transition-colors rounded-md hover:bg-accent"
              aria-label="View live project"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display text-lg font-semibold text-foreground tracking-tight mb-2 group-hover:text-primary transition-colors">
        {project?.title ?? 'Project'}
      </h3>
      <p className="text-sm text-muted-foreground mb-4 flex-1">
        {project?.longDescription ?? project?.description ?? ''}
      </p>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
        <div className="flex flex-wrap gap-1.5">
          {(project?.technologies ?? [])?.slice?.(0, 10)?.map?.((tech: string) => (
            <span key={tech} className="text-xs font-mono text-muted-foreground">{tech ?? ''}</span>
          )) ?? []}
          {((project?.technologies?.length ?? 0) > 10) && (
            <span className="text-xs font-mono text-muted-foreground">+{(project?.technologies?.length ?? 0) - 4}</span>
          )}
        </div>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor(project?.status)}`}>
          {project?.status ?? 'unknown'}
        </span>
      </div>
    </motion.div>
  )
}

export default function ProjectsSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            <FolderGit2 className="w-3 h-3" />
            Projects
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Things I&apos;ve built
          </h2>
          <p className="text-muted-foreground max-w-xl">
            A collection of projects spanning web applications, infrastructure tooling, and developer experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(projects ?? [])?.map?.((project: Project, i: number) => (
            <ProjectCard key={project?.id ?? i} project={project} index={i} />
          )) ?? []}
        </div>
      </div>
    </section>
  )
}
