import { useRef, useState } from 'react'
import type { MouseEvent as ReactMouseEvent } from 'react'

import {
  GridLayout,
  JustifiedLayout,
  MasonryLayout,
} from '@/features/photo-browsing'
import { useUIStore } from '@/store'

import PhotoCard from './PhotoCard'

import type { PhotoView } from '../sample-photos'

interface PhotoGridProps {
  photos: PhotoView[]
  selectedIds: string[]
  onSelect: (photoId: string) => void
  onMarqueeSelect: (photoIds: string[]) => void
  emptyText?: string
}

interface MarqueeRect {
  left: number
  top: number
  width: number
  height: number
}

const MARQUEE_THRESHOLD = 3

/** 图片浏览区域：根据全局布局偏好渲染网格 / 瀑布流 / 自适应，并支持拖拽框选 */
export default function PhotoGrid({
  photos,
  selectedIds,
  onSelect,
  onMarqueeSelect,
  emptyText = '没有找到匹配的图片',
}: PhotoGridProps) {
  const layout = useUIStore((state) => state.browseLayout)
  const columns = useUIStore((state) => state.photoColumns)
  const containerRef = useRef<HTMLDivElement>(null)
  const [marqueeRect, setMarqueeRect] = useState<MarqueeRect | null>(null)
  const [marqueeIds, setMarqueeIds] = useState<string[]>([])

  if (!photos.length) {
    return <p className="py-16 text-center text-xs text-subtle">{emptyText}</p>
  }

  const handleMouseDown = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.button !== 0) return
    const target = event.target as HTMLElement
    // 从图片卡片上按下时交给卡片自身处理（点击 / 拖拽）
    if (target.closest('[data-photo-card]')) return

    const container = containerRef.current
    if (!container) return

    const startX = event.clientX
    const startY = event.clientY
    let moved = false
    let lastIds: string[] = []

    const updateMarquee = (clientX: number, clientY: number) => {
      const containerRect = container.getBoundingClientRect()
      const left = Math.min(startX, clientX)
      const top = Math.min(startY, clientY)
      const width = Math.abs(clientX - startX)
      const height = Math.abs(clientY - startY)
      setMarqueeRect({
        left: left - containerRect.left,
        top: top - containerRect.top,
        width,
        height,
      })

      const right = left + width
      const bottom = top + height
      const nextIds: string[] = []
      container
        .querySelectorAll<HTMLElement>('[data-photo-card]')
        .forEach((card) => {
          const rect = card.getBoundingClientRect()
          const intersects =
            rect.left < right &&
            rect.right > left &&
            rect.top < bottom &&
            rect.bottom > top
          const photoId = card.dataset.photoId
          if (intersects && photoId) nextIds.push(photoId)
        })

      lastIds = nextIds
      setMarqueeIds(nextIds)
    }

    const handleMouseMove = (moveEvent: MouseEvent) => {
      if (
        !moved &&
        (Math.abs(moveEvent.clientX - startX) > MARQUEE_THRESHOLD ||
          Math.abs(moveEvent.clientY - startY) > MARQUEE_THRESHOLD)
      ) {
        moved = true
      }
      if (moved) updateMarquee(moveEvent.clientX, moveEvent.clientY)
    }

    const handleMouseUp = () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseup', handleMouseUp)
      setMarqueeRect(null)
      setMarqueeIds([])
      if (moved) onMarqueeSelect(lastIds)
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseup', handleMouseUp)
  }

  const visibleSelectedIds = marqueeIds.length
    ? Array.from(new Set([...selectedIds, ...marqueeIds]))
    : selectedIds

  const renderPhoto = (photo: PhotoView) => (
    <PhotoCard
      aspectRatio={layout === 'grid' ? 1 : undefined}
      onSelect={() => onSelect(photo.id)}
      photo={photo}
      selected={visibleSelectedIds.includes(photo.id)}
    />
  )

  const content =
    layout === 'grid' ? (
      <GridLayout columns={columns} photos={photos} renderItem={renderPhoto} />
    ) : layout === 'justified' ? (
      <JustifiedLayout
        columns={columns}
        photos={photos}
        renderItem={renderPhoto}
      />
    ) : (
      <MasonryLayout
        columns={columns}
        photos={photos}
        renderItem={renderPhoto}
      />
    )

  return (
    <div
      className="relative select-none"
      onMouseDown={handleMouseDown}
      ref={containerRef}
    >
      {content}
      {marqueeRect ? (
        <div
          className="pointer-events-none absolute z-10 border border-accent bg-accent/10"
          style={marqueeRect}
        />
      ) : null}
    </div>
  )
}
