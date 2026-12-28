import common from '@/public/locales/es/common.json'
import type { Metadata } from 'next'
import Content from './content'

export const metadata: Metadata = {
  ...common.metadata['informacion-sobre-cookies'],
}

export default Content
