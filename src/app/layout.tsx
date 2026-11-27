import '@/once-ui/styles/index.scss'
import '@/once-ui/tokens/index.scss'
import '@/app/portfolio.scss'

import type { Metadata } from 'next'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { effects, routes, siteURL, style } from '@/app/resources'

import { about, experience, home, person, work } from '@/app/resources/content'
import { Background } from '@/once-ui/components/Background'
import { Column } from '@/once-ui/components/Column'
import { Flex } from '@/once-ui/components/Flex'
import { BookOpen, BriefcaseBusiness, FileText, Grid2X2, House, Mail, UserRound } from 'lucide-react'

import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next';

const shouldIndex = process.env.VERCEL_ENV !== 'preview'

const themeScript = `
  (() => {
    try {
      const stored = localStorage.getItem('sandy-portfolio-theme');
      const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      const theme = stored === 'light' || stored === 'dark' ? stored : preferred;
      document.documentElement.dataset.theme = theme;
      document.documentElement.style.colorScheme = theme;
    } catch (_) {}
  })();
`

export const metadata: Metadata = {
  metadataBase: new URL(siteURL),
  title: home.title,
  description: home.description,
  applicationName: `${person.name} Portfolio`,
  authors: [{ name: person.name, url: siteURL }],
  creator: person.name,
  publisher: person.name,
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  alternates: { canonical: '/' },
  openGraph: {
    title: home.title,
    description: home.description,
    url: siteURL,
    siteName: `${person.name} Portfolio`,
    images: [{ url: `/og?title=${encodeURIComponent(person.name)}`, alt: person.name }],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: home.title,
    description: home.description,
    images: [`/og?title=${encodeURIComponent(person.name)}`],
  },
  robots: {
    index: shouldIndex,
    follow: shouldIndex,
    googleBot: {
      index: shouldIndex,
      follow: shouldIndex,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

interface RootLayoutProps {
  children: React.ReactNode
}

export default async function RootLayout({ children }: RootLayoutProps) {
  const isVercel = process.env.VERCEL === '1'
  const navigation = [
    { href: '/', label: home.label, icon: <House strokeWidth={1.8} /> },
    { href: '/work', label: work.label, icon: <Grid2X2 strokeWidth={1.8} /> },
    { href: '/experience', label: experience.label, icon: <BriefcaseBusiness strokeWidth={1.8} /> },
    { href: '/about', label: about.label, icon: <UserRound strokeWidth={1.8} /> },
    { href: '/#services', label: 'Services', icon: <BookOpen strokeWidth={1.8} /> },
    { href: '/resume-rizki-gymnastiar.pdf', label: 'Resume', icon: <FileText strokeWidth={1.8} /> },
    { href: person.email, label: 'Contact', icon: <Mail strokeWidth={1.8} /> },
  ].filter((item) => item.href.includes('#') || item.href.startsWith('mailto:') || item.href.endsWith('.pdf') || routes[item.href as keyof typeof routes])

  return (
    <Flex
      as='html'
      lang='en'
      suppressHydrationWarning
      background='page'
      data-neutral={style.neutral}
      data-brand={style.brand}
      data-accent={style.accent}
      data-solid={style.solid}
      data-solid-style={style.solidStyle}
      data-theme={style.theme}
      data-border={style.border}
      data-surface={style.surface}
      data-transition={style.transition}
    >
      <head>
        <script id='theme-init' dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <Column
        style={{ minHeight: '100vh' }}
        as='body'
        fillWidth
        margin='0'
        padding='0'
      >
          <Background
            mask={{
              cursor: effects.mask.cursor,
              x: effects.mask.x,
              y: effects.mask.y,
              radius: effects.mask.radius,
            }}
            gradient={{
              display: effects.gradient.display,
              x: effects.gradient.x,
              y: effects.gradient.y,
              width: effects.gradient.width,
              height: effects.gradient.height,
              tilt: effects.gradient.tilt,
              colorStart: effects.gradient.colorStart,
              colorEnd: effects.gradient.colorEnd,
              opacity: effects.gradient.opacity as
                | 0
                | 10
                | 20
                | 30
                | 40
                | 50
                | 60
                | 70
                | 80
                | 90
                | 100,
            }}
            dots={{
              display: effects.dots.display,
              color: effects.dots.color,
              size: effects.dots.size as any,
              opacity: effects.dots.opacity as any,
            }}
            grid={{
              display: effects.grid.display,
              color: effects.grid.color,
              width: effects.grid.width as any,
              height: effects.grid.height as any,
              opacity: effects.grid.opacity as any,
            }}
            lines={{
              display: effects.lines.display,
              opacity: effects.lines.opacity as any,
            }}
          />
          <div className='ambient-motion' aria-hidden='true' />
          <Flex fillWidth minHeight='16'></Flex>
          <Header location={person.location} navigation={navigation} />
          <Flex
            position='relative'
            zIndex={0}
            fillWidth
            paddingY='l'
            paddingX='l'
            horizontal='center'
            flex={1}
          >
            <Flex horizontal='center' fillWidth minHeight='0'>
              {children}
            </Flex>
          </Flex>
          <Footer />
          {isVercel && <SpeedInsights />}
          {isVercel && <Analytics />}
      </Column>
    </Flex>
  )
}
