/** 采样尺寸：将图片缩小后再统计颜色，兼顾性能与准确性 */
const SAMPLE_SIZE = 72
/** 颜色差异阈值，低于该值视为相近颜色，避免色板出现大量近似色 */
const MIN_COLOR_DISTANCE = 36

interface RgbColor {
  r: number
  g: number
  b: number
}

function toHex({ r, g, b }: RgbColor): string {
  const hex = (value: number) => value.toString(16).padStart(2, '0')
  return `#${hex(r)}${hex(g)}${hex(b)}`
}

function colorDistance(a: RgbColor, b: RgbColor): number {
  return Math.sqrt((a.r - b.r) ** 2 + (a.g - b.g) ** 2 + (a.b - b.b) ** 2)
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error(`图片加载失败: ${src}`))
    image.src = src
  })
}

/**
 * 提取图片的主色板。
 *
 * 做法：缩放图片 → 按 4bit/通道分桶统计 → 按出现次数排序 →
 * 贪心挑选互不近似的颜色，最多返回 count 个十六进制色值。
 */
export async function extractDominantColors(
  src: string,
  count = 7,
): Promise<string[]> {
  const image = await loadImage(src)

  const ratio = SAMPLE_SIZE / Math.max(image.naturalWidth, image.naturalHeight)
  const width = Math.max(1, Math.round(image.naturalWidth * ratio))
  const height = Math.max(1, Math.round(image.naturalHeight * ratio))

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height

  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return []

  context.drawImage(image, 0, 0, width, height)
  const { data } = context.getImageData(0, 0, width, height)

  const buckets = new Map<number, RgbColor & { count: number }>()
  for (let index = 0; index < data.length; index += 4) {
    if (data[index + 3] < 128) continue

    const r = data[index]
    const g = data[index + 1]
    const b = data[index + 2]
    const key = ((r >> 4) << 8) | ((g >> 4) << 4) | (b >> 4)

    const bucket = buckets.get(key) ?? { r: 0, g: 0, b: 0, count: 0 }
    bucket.r += r
    bucket.g += g
    bucket.b += b
    bucket.count += 1
    buckets.set(key, bucket)
  }

  const sorted = [...buckets.values()]
    .map((bucket) => ({
      r: Math.round(bucket.r / bucket.count),
      g: Math.round(bucket.g / bucket.count),
      b: Math.round(bucket.b / bucket.count),
      count: bucket.count,
    }))
    .sort((a, b) => b.count - a.count)

  const selected: RgbColor[] = []
  for (const color of sorted) {
    if (selected.length >= count) break
    if (selected.every((item) => colorDistance(item, color) >= MIN_COLOR_DISTANCE)) {
      selected.push(color)
    }
  }

  // 图片颜色较单一时补足数量，保证色板长度稳定
  for (const color of sorted) {
    if (selected.length >= count) break
    if (!selected.includes(color)) selected.push(color)
  }

  return selected.map(toHex)
}
