import type { Metadata } from 'next'
import { Download } from 'lucide-react'
import { InfoPage } from '@/components/hackle/info-page'
import { LogoMark } from '@/components/hackle/logo-mark'
import { publicAsset } from '@/lib/public-asset'

export const metadata: Metadata = {
  title: 'Marca | HackLE',
  description: 'Descarga el logotipo de HackLE y consulta los colores y las tipografías de la web.',
}

const palette = [
  ['Magenta', '#FF2AA8'], ['Violeta', '#A45BF0'], ['Amarillo', '#FFF23C'], ['Cian', '#16C3FF'],
  ['Lima', '#C4E37B'], ['Noche', '#04031F'], ['Plomo', '#100D3A'], ['Luz', '#F7F4FF'],
]

export default function BrandPage() {
  return (
    <InfoPage>
      <article className="mx-auto max-w-5xl px-4 py-16 md:px-8 md:py-24">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">
          Marca<span className="text-magenta">.</span>
        </h1>
        <section className="mt-10 grid items-center gap-8 rounded-3xl bg-plomo p-7 sm:grid-cols-2 md:p-12">
          <div className="flex items-center justify-center gap-3 font-display text-4xl font-extrabold tracking-tight lg:text-6xl">
            <LogoMark priority className="size-16 lg:size-24" />
            <span>Hack<span className="text-magenta">LE</span></span>
          </div>
          <div>
            <h2 className="font-display text-3xl font-bold">Nombre y símbolo</h2>
            <p className="mt-3 leading-relaxed">Escribe HackLE en una sola palabra, con la H, la L y la E en mayúsculas. Al colocar el rosetón, conserva sus proporciones y colores.</p>
            <a href={publicAsset('/images/hackle-logo.png')} download className="mt-6 inline-flex items-center gap-2 rounded-full bg-amarillo px-5 py-3 font-bold text-noche hover:bg-luz">
              <Download aria-hidden="true" size={18} /> Descargar rosetón
            </a>
            <p className="mt-2 text-sm text-luz/75">PNG · 1495 × 1495 px</p>
          </div>
        </section>
        <h2 className="mt-14 font-display text-3xl font-bold">Paleta de colores</h2>
        <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {palette.map(([name, hex]) => (
            <li key={name}>
              <div className="mb-2 h-20 rounded-xl border border-luz/20" style={{ backgroundColor: hex }} />
              <div className="flex flex-wrap justify-between gap-x-2">
                <strong>{name}</strong>
                <code className="text-luz/75">{hex}</code>
              </div>
            </li>
          ))}
        </ul>
        <h2 className="mt-14 font-display text-3xl font-bold">Tipografías</h2>
        <div className="mt-6 grid gap-6 border-t border-luz/20 pt-6 sm:grid-cols-2">
          <p>Títulos<span className="mt-2 block font-display text-4xl font-extrabold">Bricolage Grotesque</span></p>
          <p>Texto<span className="mt-2 block font-sans text-4xl">Manrope</span></p>
        </div>
      </article>
    </InfoPage>
  )
}
