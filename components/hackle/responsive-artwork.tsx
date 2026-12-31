import Image, { type ImageProps } from 'next/image'
import { publicAsset } from '@/lib/public-asset'

type Props = Omit<ImageProps, 'src' | 'sizes'> & {
  path: string
  widths: readonly number[]
  originalWidth: number
  sizes: string
}

export function ResponsiveArtwork({ path, widths, originalWidth, sizes, ...props }: Props) {
  const original = publicAsset(`${path}.png`)
  const variants = widths.map(width => `${publicAsset(`${path}-${width}.webp`)} ${width}w`)

  return (
    <picture>
      <source srcSet={[...variants, `${original} ${originalWidth}w`].join(', ')} sizes={sizes} />
      <Image {...props} src={original} />
    </picture>
  )
}
