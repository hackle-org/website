import common from '@/public/locales/es/common.json'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import type { Metadata } from 'next'
import Content from './content'

export const metadata: Metadata = {
  ...common.metadata['patrocinio'],
}

export default function Page() {
  return <Content available={existsSync(join(process.cwd(), 'public', 'dossier-patrocinio.pdf'))} />
}
