import { Grid2X2 } from 'lucide-react'

import { useUIStore } from '@/store'
import type { BrowseLayout } from '@/types'

const LAYOUT_SEQUENCE: { label: string; value: BrowseLayout }[] = [
  { label: '自适应', value: 'justified' },
  { label: '瀑布流', value: 'masonry' },
  { label: '网格', value: 'grid' },
]

const triggerClass =
  'flex h-9 items-center gap-1 rounded px-3 text-sm text-black transition-colors hover:bg-black/[0.04]'

/** 布局切换按钮：显示当前布局名称，点击按顺序切换到下一种布局 */
export default function LayoutSwitcher() {
  const layout = useUIStore((state) => state.browseLayout)
  const setBrowseLayout = useUIStore((state) => state.setBrowseLayout)

  const currentIndex = Math.max(
    0,
    LAYOUT_SEQUENCE.findIndex((option) => option.value === layout),
  )
  const current = LAYOUT_SEQUENCE[currentIndex]
  const next = LAYOUT_SEQUENCE[(currentIndex + 1) % LAYOUT_SEQUENCE.length]

  return (
    <button
      aria-label={`切换图片布局，当前为${current.label}`}
      className={triggerClass}
      onClick={() => setBrowseLayout(next.value)}
      title="切换布局"
      type="button"
    >
      <Grid2X2 size={16} strokeWidth={1.5} />
      {current.label}
    </button>
  )
}
