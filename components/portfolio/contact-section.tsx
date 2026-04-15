'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Mail, Send, Github, Gitlab, Linkedin } from 'lucide-react'
import { personalInfo } from '@/lib/portfolio-data'

export default function ContactSection() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.05 })

  const socialLinks = [
    { label: 'GitHub', href: personalInfo?.social?.github ?? '#', icon: Github },
    { label: 'GitLab', href: personalInfo?.social?.gitlab ?? '#', icon: Gitlab },
    { label: 'LinkedIn', href: personalInfo?.social?.linkedin ?? '#', icon: Linkedin },
  ]

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium mb-4">
            <Mail className="w-3 h-3" />
            Contact
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-3">
            Let&apos;s connect
          </h2>
          <p className="text-muted-foreground mb-10 max-w-lg mx-auto">
            Have an interesting project or opportunity? I&apos;d love to hear from you. Drop me an email or connect on social media.
          </p>

          {/* Email CTA */}
          <motion.a
            href={`mailto:${personalInfo?.email ?? ''}`}
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground font-medium text-lg rounded-xl hover:bg-primary/90 transition-all hover:shadow-xl hover:shadow-primary/20 active:scale-[0.98] mb-10"
          >
            <Send className="w-5 h-5" />
            {personalInfo?.email ?? 'Send an email'}
          </motion.a>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="flex justify-center gap-4"
          >
            {socialLinks?.map?.((link: any) => {
              const Icon = link?.icon
              return (
                <a
                  key={link?.label}
                  href={link?.href ?? '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-3 bg-card border border-border/50 rounded-xl text-sm font-medium text-foreground hover:border-primary/30 hover:text-primary hover:shadow-md transition-all"
                  aria-label={link?.label ?? 'Social link'}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {link?.label ?? ''}
                </a>
              )
            }) ?? []}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
