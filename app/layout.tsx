import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Manrope } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  display: 'swap',
})

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'HackLE — Ideas en marcha · Hackathon y comunidad tecnológica de León',
  description:
    'HackLE es el hackathon y la comunidad tecnológica de León, España. Conectamos talento, tecnología, innovación y empresas. Hackathon · Comunidad · Futuro.',
  generator: 'v0.app',
  keywords: ['HackLE', 'hackathon', 'León', 'comunidad tecnológica', 'innovación', 'España'],
  openGraph: {
    title: 'HackLE — Ideas en marcha',
    description: 'Hackathon · Comunidad · Futuro. El hackathon de León.',
    locale: 'es_ES',
    type: 'website',
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#04031f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${bricolage.variable} ${manrope.variable} bg-background`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
