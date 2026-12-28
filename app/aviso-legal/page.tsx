import common from '@/public/locales/es/common.json'
import type { Metadata } from 'next'
import Content from './content'

export const metadata: Metadata = {
  ...common.metadata['aviso-legal'],
}

export default Content
