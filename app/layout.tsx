import { DM_Sans, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { ChunkLoadErrorHandler } from '@/components/chunk-load-error-handler'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' })
const jakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-display' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const baseUrl = process.env.NEXTAUTH_URL || 'https://www.liammartinpinson.com'
  return {
    metadataBase: new URL(baseUrl),
    title: 'Liam Martin Pinson | Software Engineer & DevOps Specialist',
    description: 'Portfolio of Liam Martin Pinson — Software Engineer, DevOps Specialist, and Cloud Infrastructure Expert. Explore projects, experience, and technical expertise.',
    keywords: ['software engineer', 'devops', 'cloud infrastructure', 'full stack developer', 'portfolio'],
    authors: [{ name: 'Liam Martin Pinson' }],
    icons: {
      icon: '/favicon.svg',
      shortcut: '/favicon.svg',
    },
    openGraph: {
      title: 'Liam Martin Pinson | Software Engineer & DevOps Specialist',
      description: 'Portfolio of Liam Martin Pinson — Software Engineer, DevOps Specialist, and Cloud Infrastructure Expert.',
      url: baseUrl,
      siteName: 'Liam Martin Pinson',
      type: 'website',
      images: [{ url: '/og-image.png', width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Liam Martin Pinson | Software Engineer & DevOps Specialist',
      description: 'Portfolio of Liam Martin Pinson — Software Engineer, DevOps Specialist, and Cloud Infrastructure Expert.',
      images: ['/og-image.png'],
    },
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js"></script>
      </head>
      <body className={`${dmSans.variable} ${jakartaSans.variable} ${jetbrainsMono.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
          <ChunkLoadErrorHandler />
        </ThemeProvider>
      </body>
    </html>
  )
}
