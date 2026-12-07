import { Grid2X2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

import { useUIStore } from '@/store'
import type { BrowseLayout } from '@/types'

const LAYOUT_OPTIONS: { label: string; value: BrowseLayout }[] = [
  { label: '自适应', value: 'justified' },
  { label: '瀑布流', value: 'masonry' },
  { label: '网格', value: 'grid' },
]

const triggerClass =
  'flex items-center gap-1 rounded px-2 py-1 text-sm text-ink transition-colors hover:bg-black/[0.04]'

/** 布局切换菜单：点击触发按钮展开，选择后写入全局布局偏好 */
export default function LayoutMenu() {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const layout = useUIStore((state) => state.browseLayout)
  const setBrowseLayout = useUIStore((state) => state.setBrowseLayout)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div className="relative" ref={containerRef}>
      <button
        aria-expanded={open}
        aria-haspopup="menu"
        className={triggerClass}
        onClick={() => setOpen((value) => !value)}
        type="button"
      >
        <Grid2X2 size={16} strokeWidth={1.5} />
        布局
      </button>

      {open ? (
        <div
          className="absolute top-[calc(100%+8px)] left-0 z-30 w-[142px] rounded-xl border border-line bg-white p-1 shadow-[0_2px_16px_-4px_rgba(24,24,26,0.05)]"
          role="menu"
        >
          {LAYOUT_OPTIONS.map((option) => (
            <button
              aria-checked={layout === option.value}
              className="flex h-10 w-full items-center rounded-lg px-[11px] text-sm text-[#181819] transition-colors hover:bg-panel"
              key={option.value}
              onClick={() => {
                setBrowseLayout(option.value)
                setOpen(false)
              }}
              role="menuitemradio"
              type="button"
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}
