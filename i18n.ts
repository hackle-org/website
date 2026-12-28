import { getRequestConfig } from 'next-intl/server'
import messages from './public/locales/es/common.json'

declare module 'next-intl' {
  interface AppConfig {
    Messages: typeof messages
  }
}

// The static export has one URL per page. Browser preferences apply after hydration.
export default getRequestConfig(async () => ({
  locale: 'es',
  messages,
  timeZone: 'Europe/Madrid',
}))
