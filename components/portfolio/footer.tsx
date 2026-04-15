'use client'

import { useState, useEffect } from 'react'
import { personalInfo } from '@/lib/portfolio-data'

export default function Footer() {
  const [year, setYear] = useState<number | null>(null)

  useEffect(() => {
    setYear(new Date().getFullYear())
  }, [])

  return (
    <footer className="border-t border-border/50 bg-muted/20">
      <div className="mx-auto max-w-[1200px] px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          &copy; {year ?? 2026} {personalInfo?.name ?? 'Liam Martin Pinson'}. Built with Next.js.
        </p>
        <div className="flex items-center gap-4">
          <a
            href={personalInfo?.social?.github ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href={personalInfo?.social?.gitlab ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            GitLab
          </a>
          <a
            href={personalInfo?.social?.linkedin ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  )
}
