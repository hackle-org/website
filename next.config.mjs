import createNextIntlPlugin from 'next-intl/plugin'

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(process.env.NEXT_PUBLIC_BASE_PATH !== undefined && {
    output: 'export',
    basePath: process.env.NEXT_PUBLIC_BASE_PATH,
    trailingSlash: true,
  }),
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

// Keep locale selection independent of the static export's URLs.
const withNextIntl = createNextIntlPlugin('./i18n.ts')
export default withNextIntl(nextConfig)
