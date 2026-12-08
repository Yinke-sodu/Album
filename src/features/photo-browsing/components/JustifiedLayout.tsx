import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import type { LayoutPhoto } from '../types'

const GAP = 12
const ROW_HEIGHT_RATIO = 0.72

interface LayoutRow<T> {
  photos: T[]
  height: number
}

/** 按容器宽度、列数与目标行高把图片切成若干等高行 */
function buildRows<T extends LayoutPhoto>(
  photos: T[],
  width: number,
  columns: number,
): LayoutRow<T>[] {
  if (width <= 0 || columns <= 0) return []

  const targetHeight = (width / columns) * ROW_HEIGHT_RATIO
  const rows: LayoutRow<T>[] = []
  let current: T[] = []
  let aspectSum = 0

  for (const photo of photos) {
    const aspect = photo.width / photo.height || 1
    const projectedWidth =
      (aspectSum + aspect) * targetHeight + GAP * current.length

    if (current.length > 0 && projectedWidth > width) {
      rows.push({
        photos: current,
        height: (width - GAP * (current.length - 1)) / aspectSum,
      })
      current = []
      aspectSum = 0
    }

    current.push(photo)
    aspectSum += aspect
  }

  if (current.length > 0) {
    rows.push({ photos: current, height: targetHeight })
  }

  return rows
}

interface JustifiedLayoutProps<T extends LayoutPhoto> {
  photos: T[]
  renderItem: (photo: T) => ReactNode
  columns: number
}

/** 自适应布局：每行等高，图片按比例分配宽度铺满容器 */
export default function JustifiedLayout<T extends LayoutPhoto>({
  photos,
  renderItem,
  columns,
}: JustifiedLayoutProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)

  useLayoutEffect(() => {
    const element = containerRef.current
    if (!element) return

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (entry) setWidth(entry.contentRect.width)
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const rows = useMemo(
    () => buildRows(photos, width, columns),
    [photos, width, columns],
  )

  return (
    <div className="flex flex-col gap-5" ref={containerRef}>
      {rows.map((row, index) => (
        <div className="flex gap-3" key={row.photos[0]?.id ?? index}>
          {row.photos.map((photo) => (
            <div
              className="shrink-0"
              key={photo.id}
              style={{ width: (photo.width / photo.height) * row.height }}
            >
              {renderItem(photo)}
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
