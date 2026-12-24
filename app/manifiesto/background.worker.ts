// Keep this module self-contained when Next exports the worker separately.
export type Scene = 'glass' | 'windowLight' | 'leaves' | 'amber'

const { abs, sin, cos, exp, floor, sqrt, min, max, PI } = Math
const clamp = (x: number) => min(1, max(0, x))
const mix = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (x: number) => x * x * (3 - 2 * x)
const glow = (x: number) => 1 / (1 + x * x)
type RGB = [number, number, number]
type Paint = (x: number, y: number) => RGB

// A repeatable field of values keeps the glass stable across devices.
let seed = 2027
function random() {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
  return seed / 4294967296
}
const field = Float32Array.from({ length: 65536 }, random)
function noise(x: number, y: number) {
  const i = floor(x), j = floor(y)
  const u = smooth(x - i), v = smooth(y - j)
  const k = (i + j * 257) & 65535
  return mix(
    mix(field[k], field[(k + 1) & 65535], u),
    mix(field[(k + 257) & 65535], field[(k + 258) & 65535], u), v,
  )
}

function texture(x: number, y: number, layers = 5) {
  let total = 0, weight = 0.5
  for (let i = 0; i < layers; i++) {
    total += weight * noise(x, y)
    const next = x * 1.68 + y * 1.17
    y = y * 1.68 - x * 1.17 + 17
    x = next
    weight *= 0.5
  }
  return total
}

// Distance to the two closest seeds gives irregular panes, with a thin
// reflective edge on either side of the dark seams.
function panes(u: number, v: number) {
  let first = 8, second = 8, tint = 0
  for (let i = floor(u) - 1; i <= floor(u) + 1; i++) {
    for (let j = floor(v) - 1; j <= floor(v) + 1; j++) {
      const id = (i * 131 + j * 571) & 65535
      const dx = i + field[id] - u, dy = j + field[id ^ 812] - v
      const d = dx * dx + dy * dy
      if (d < first) {
        second = first
        first = d
        tint = field[id ^ 321]
      } else second = min(second, d)
    }
  }
  return { gap: sqrt(second) - sqrt(first), tint }
}

const glass: Paint = (x, y) => {
  const warp = texture(x * 9, y * 9)
  const u = x * 7 + warp * 0.48 + y
  const v = y * 6 + texture(y * 6, x * 6) * 0.42
  const { gap, tint } = panes(u, v)
  const ripples = texture(x * 95 + warp * 5, y * 80 + warp * 12)
  const edge = gap + 0.035 * (ripples - 0.5)
  const shine = glow((edge - 0.077) * 160) * ripples
  const beam = glow((y - 0.27 - x * 0.88) * 6)
  const light = (0.3 + beam + glow((y - 0.83) * 8)) * exp(-x * 4)
  const pane = clamp((edge - 0.055) * 65) * (0.4 + tint) * (warp + ripples) ** 2
  const pink = light * (pane + shine + 0.22)
  return [10 + pink * 215, 4 + pink ** 2 * 29, 28 + pink * (42 + tint * 137)]
}

const windowLight: Paint = (x, y) => {
  const stone = texture(x * 62, y * 54)
  const u = (x - 0.09) * 1.15 + (y - 0.4) * 0.19
  const v = y - 0.34 - x * 0.28
  const radius = sqrt(u * u + v * v) + 0.004 * (stone - 0.5)
  const angle = Math.atan2(v, u)
  const sector = angle * 6
  const arch = sqrt((radius - 0.205) ** 2 + (sin(sector) * 0.061) ** 2)
  const tracery = min(abs(arch - 0.052), abs(radius - 0.119), abs(radius - 0.28),
    abs(radius - 0.053), abs(sin(sector) * radius * 0.22))
  const pane = radius < 0.286 ? clamp((tracery - 0.005) * 210) : 0
  const mosaic = noise(x * 110, y * 100)
  const blue = pane * (0.3 + mosaic) * (stone + 0.38) * (0.7 + 0.4 * cos(angle * 12))
  const rim = glow((radius - 0.307) * 240) + glow((radius - 0.322) * 190)
  const ray = (y - 0.05) / (x + 0.52)
  const dust = texture(x * 4, y * 4)
  const shafts = (0.35 + noise(ray * 20, 6) + noise(ray * 93, 1) * 0.22)
    * glow((ray - 0.52) * 7) * dust * exp(-x * 1.7)
  const light = shafts + 0.17 * glow(radius * 3) + rim * stone * 0.46
  return [5 + blue * (mosaic > 0.72 ? 220 : 63) + light * 19,
    9 + blue * 196 + light * 181, 31 + blue * 275 + light * 243]
}

// Cast glass with a rippled surface, fine solder seams and wider stone ribs.
// Distances use the same units as the pane pattern, independent of resolution.
function illuminate(x: number, y: number, rib: number, gap: number, color: RGB, light: number): RGB {
  const bubbles = texture(x * 48, y * 48, 4)
  const ripple = texture(x * 136 + bubbles * 8, y * 119 - bubbles * 6, 3)
  const edge = min(rib, gap * 0.095) + (ripple - 0.5) * 0.003
  const spread = clamp(edge * 400)
  const glint = glow((edge - 0.0028) * 700) * ripple * 0.5
  const intensity = light * (0.08 + spread * (0.14 + (bubbles + ripple) ** 2 * 0.79) + glint)
  const shine = glint * light * 106
  return [6 + color[0] * intensity + shine, 4 + color[1] * intensity + shine,
    23 + color[2] * intensity + shine]
}

// Curved paired leaves form a green, botanical stained-glass panel.
const leaves: Paint = (x, y) => {
  const warp = texture(x * 12, y * 12) - 0.5
  const u = x + sin(y * 6) * 0.078 - 0.1 + warp * 0.018
  const v = y + u * 0.32 + warp * 0.014
  const stem = abs(u - Math.round(u / 0.36) * 0.36)
  const phase = v * 3.8 + (u < 0 ? 0.5 : 0)
  const t = phase - floor(phase)
  const leaf = stem - 0.135 * sin(PI * t)
  const vein = stem - 0.07 * sin(PI * t)
  const { gap, tint } = panes(x * 10 + warp, y * 10 - warp)
  const rib = min(abs(leaf) - 0.006, stem - 0.01, abs(vein) - 0.003)
  const color: RGB = leaf > 0 ? [12, 89 + tint * 85, 114 + tint * 55]
    : vein < 0 ? [28 + 80 * tint, 199, 126] : [124 + 127 * tint, 225, 59]
  const sun = glow((y - 0.24 + 0.61 * x) * 6) + glow((y - 0.82 + x) * 8)
  return illuminate(x, y, rib, gap - 0.04, color, (0.41 + sun + warp * 0.45) * exp(-x * 2.1))
}

const amber: Paint = (x, y) => {
  const warp = texture(x * 14, y * 12) - 0.5
  const u = x + y * 0.085 + warp * 0.016
  const v = y - x * 0.41 + warp * 0.012
  const column = floor(u / 0.225)
  const dx = abs(u - (column + 0.5) * 0.225)
  const dy = min(0, v - 0.34 + 0.045 * (column % 2))
  const arch = sqrt((dx + 0.14) ** 2 + dy * dy) - 0.227
  const { gap, tint } = panes(u * 13 + warp * 0.5, v * 10)
  const diamond = min(abs(sin((u + v) * 19)), abs(sin((u - v) * 19))) / 19
  const rib = min(abs(arch) - 0.011, abs(arch + 0.032) - 0.004,
    arch < 0 ? diamond - 0.003 : 0.1)
  const color: RGB = arch > 0 ? [112, 31, 48] : arch > -0.032 ? [248, 64, 21]
    : [255, 111 + tint * 118, 13 + tint * 56]
  const beam = glow((y - x * 0.94 - 0.19) * 8) + glow((y - x * 0.7 - 0.71) * 7)
  return illuminate(x, y, rib, gap - 0.027, color, (0.47 + beam + warp * 0.4) * exp(-x * 2.5))
}

self.onmessage = ({ data }: MessageEvent<{ scene: Scene; width: number; height: number }>) => {
  const { scene, width, height } = data
  const painters: Record<Scene, Paint> = { glass, windowLight, leaves, amber }
  const paint = painters[scene]
  const pixels = new Uint8ClampedArray(width * height * 4)
  let index = 0
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b] = paint(x / width, y / height)
      const grain = (random() - 0.5) * (8 + min(18, g * 0.15))
      pixels[index++] = r + grain
      pixels[index++] = g + grain
      pixels[index++] = b + grain
      pixels[index++] = 255
    }
  }
  self.postMessage({ scene, width, height, pixels }, { transfer: [pixels.buffer] })
}
