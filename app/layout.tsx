import { LanguageProvider } from '@/components/hackle/language-switcher'
import common from '@/public/locales/es/common.json'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Manrope } from 'next/font/google'
import { publicAsset } from '@/lib/public-asset'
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
  ...common.metadata['home'],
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
      { url: publicAsset('/icon-light-32x32.png'), media: '(prefers-color-scheme: light)' },
      { url: publicAsset('/icon-dark-32x32.png'), media: '(prefers-color-scheme: dark)' },
    ],
    apple: publicAsset('/apple-icon.png'),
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
      <body className="antialiased"><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  )
}
