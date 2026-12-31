import { LanguageProvider } from '@/components/hackle/language-switcher'
import { PageTransition } from '@/components/hackle/page-transition'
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

const home = common.metadata.home
const siteOrigin = process.env.NEXT_PUBLIC_SITE_ORIGIN || 'https://hackle-org.github.io'
const socialImage = new URL(publicAsset('/hackle-social-2027.jpg'), siteOrigin)
const socialImageAlt = 'HackLE 2027, primera edición del hackathon de León, con el rosetón de HackLE.'

export const metadata: Metadata = {
  ...home,
  generator: 'v0.app',
  keywords: ['HackLE', 'hackathon', 'León', 'comunidad tecnológica', 'innovación', 'España'],
  openGraph: {
    ...home,
    siteName: 'HackLE',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: socialImage, width: 1200, height: 630, type: 'image/jpeg', alt: socialImageAlt }],
  },
  twitter: {
    ...home,
    card: 'summary_large_image',
    images: [{ url: socialImage, alt: socialImageAlt }],
  },
  icons: {
    icon: { url: publicAsset('/hackle-icon.png'), type: 'image/png', sizes: '98x98' },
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
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        <PageTransition />
      </body>
    </html>
  )
}
