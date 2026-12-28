import common from '@/public/locales/es/common.json'
import type { Metadata } from 'next'
import Content from './content'

export const metadata: Metadata = {
  ...common.metadata['politica-de-privacidad'],
}

export default Content
