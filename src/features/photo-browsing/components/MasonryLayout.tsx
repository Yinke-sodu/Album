import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import type { LayoutPhoto } from '../types'

interface MasonryLayoutProps<T extends LayoutPhoto> {
  photos: T[]
  renderItem: (photo: T) => ReactNode
  columns: number
}

/** 滚动进入视口时的上浮动效参数 */
const REVEAL_DURATION = 520
const REVEAL_DISTANCE = 28
const REVEAL_STAGGER = 45
const REVEAL_MAX_STAGGER = 12
const REVEAL_EASING = 'cubic-bezier(0.2, 0.9, 0.2, 1)'

/** 瀑布流布局：保持图片原始比例，按列流动排列，滚动进入视口时错峰渐入 */
export default function MasonryLayout<T extends LayoutPhoto>({
  photos,
  renderItem,
  columns,
}: MasonryLayoutProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null)
  /** 已播放过入场动效的图片，避免滚动往返重复触发 */
  const revealedRef = useRef(new Set<string>())
  const [revealDelays, setRevealDelays] = useState<Map<string, number>>(
    () => new Map(),
  )

  const idsKey = photos.map((photo) => photo.id).join('|')

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const items = Array.from(
      container.querySelectorAll<HTMLElement>('[data-masonry-item]'),
    )

    const markAllRevealed = () => {
      setRevealDelays((previous) => {
        const next = new Map(previous)
        items.forEach((item) => {
          const id = item.dataset.masonryId
          if (!id || revealedRef.current.has(id)) return
          revealedRef.current.add(id)
          next.set(id, 0)
        })
        return next
      })
    }

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      markAllRevealed()
      return
    }

    const scroller = container.closest<HTMLElement>('[data-gallery-scroll]')
    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (!entering.length) return
        entering.forEach((entry) => observer.unobserve(entry.target))
        setRevealDelays((previous) => {
          const next = new Map(previous)
          entering.forEach((entry, rank) => {
            const id = (entry.target as HTMLElement).dataset.masonryId
            if (!id) return
            revealedRef.current.add(id)
            next.set(id, Math.min(rank, REVEAL_MAX_STAGGER) * REVEAL_STAGGER)
          })
          return next
        })
      },
      { root: scroller, rootMargin: '0px 0px -6% 0px', threshold: 0.01 },
    )

    items.forEach((item) => {
      const id = item.dataset.masonryId
      if (id && !revealedRef.current.has(id)) observer.observe(item)
    })

    return () => observer.disconnect()
  }, [idsKey])

  return (
    <div className="gap-x-3" ref={containerRef} style={{ columnCount: columns }}>
      {photos.map((photo) => {
        const revealed = revealDelays.has(photo.id)
        return (
          <div
            className="mb-5 break-inside-avoid"
            data-masonry-id={photo.id}
            data-masonry-item
            key={photo.id}
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed
                ? 'translate3d(0, 0, 0)'
                : `translate3d(0, ${REVEAL_DISTANCE}px, 0)`,
              transition: `opacity ${REVEAL_DURATION}ms ${REVEAL_EASING}, transform ${REVEAL_DURATION}ms ${REVEAL_EASING}`,
              transitionDelay: `${revealDelays.get(photo.id) ?? 0}ms`,
              willChange: revealed ? undefined : 'opacity, transform',
            }}
          >
            {renderItem(photo)}
          </div>
        )
      })}
    </div>
  )
}
