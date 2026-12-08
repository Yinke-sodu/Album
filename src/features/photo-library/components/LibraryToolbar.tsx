import {
  ChevronLeft,
  ChevronRight,
  Palette,
  Search,
  Star,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

import { LayoutSwitcher } from '@/features/photo-browsing'

interface LibraryToolbarProps {
  keyword: string
  onKeywordChange: (value: string) => void
}

const iconButtonClass =
  'rounded text-ink transition-colors hover:bg-black/[0.04]'

const toolButtonClass =
  'flex h-9 items-center gap-1 rounded px-3 text-sm text-black transition-colors hover:bg-black/[0.04]'

/** 图片库顶部工具栏：历史导航、排序标识、布局 / 颜色 / 评分入口、搜索 */
export default function LibraryToolbar({
  keyword,
  onKeywordChange,
}: LibraryToolbarProps) {
  const navigate = useNavigate()

  return (
    <header className="flex h-14 shrink-0 items-center justify-between bg-white px-5">
      <div className="flex items-center gap-1">
        <div className="flex items-center gap-[3px]">
          <button
            aria-label="后退"
            className={iconButtonClass}
            onClick={() => navigate(-1)}
            type="button"
          >
            <ChevronLeft size={16} strokeWidth={1.5} />
          </button>
          <button
            aria-label="前进"
            className={iconButtonClass}
            onClick={() => navigate(1)}
            type="button"
          >
            <ChevronRight size={16} strokeWidth={1.5} />
          </button>
        </div>
        <span className="text-sm text-black">名称</span>
      </div>

      <div className="flex items-center gap-1.5">
        <div className="flex items-center gap-1">
          <LayoutSwitcher />
          <button className={toolButtonClass} type="button">
            <Palette size={16} strokeWidth={1.5} />
            颜色
          </button>
          <button className={toolButtonClass} type="button">
            <Star size={16} strokeWidth={1.5} />
            评分
          </button>
        </div>

        <label className="flex h-9 w-[171px] items-center gap-1 rounded-lg bg-chip pr-2 pl-[11px]">
          <Search className="text-black" size={16} strokeWidth={1.5} />
          <input
            className="h-full w-full min-w-0 bg-transparent text-xs text-black outline-none placeholder:text-black"
            onChange={(event) => onKeywordChange(event.target.value)}
            placeholder="搜索"
            type="search"
            value={keyword}
          />
        </label>
      </div>
    </header>
  )
}
