'use client'

import { useEffect, useRef, type ReactNode } from 'react'

export function Artwork({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!root.current || !window.Worker) return
    const canvases = root.current.querySelectorAll<HTMLCanvasElement>('canvas[data-scene]')
    const worker = new Worker(new URL('./background.worker.ts', import.meta.url))
    let pending = canvases.length
    worker.onmessage = ({ data }) => {
      const { scene, width, height, pixels } = data
      const canvas = root.current?.querySelector<HTMLCanvasElement>(`canvas[data-scene="${scene}"]`)
      if (canvas) {
        canvas.width = width
        canvas.height = height
        canvas.getContext('2d')?.putImageData(new ImageData(pixels, width, height), 0, 0)
        canvas.dataset.ready = 'true'
      }
      if (--pending === 0) worker.terminate()
    }

    const width = window.innerWidth < 768 ? 600 : 900
    for (const canvas of canvases) {
      worker.postMessage({ scene: canvas.dataset.scene, width, height: width })
    }
    return () => worker.terminate()
  }, [])

  return <div ref={root}>{children}</div>
}
