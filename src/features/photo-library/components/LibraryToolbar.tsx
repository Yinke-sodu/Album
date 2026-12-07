import {
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Palette,
  Search,
  Star,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

interface LibraryToolbarProps {
  keyword: string
  onKeywordChange: (value: string) => void
}

const iconButtonClass =
  'rounded p-0.5 text-ink transition-colors hover:bg-black/[0.04]'

const toolButtonClass =
  'flex items-center gap-1 rounded px-2 py-1 text-sm text-ink transition-colors hover:bg-black/[0.04]'

/** 图片库顶部工具栏：历史导航、排序标识、布局 / 颜色 / 评分入口、搜索 */
export default function LibraryToolbar({
  keyword,
  onKeywordChange,
}: LibraryToolbarProps) {
  const navigate = useNavigate()

  return (
    <header className="flex h-11 shrink-0 items-center justify-between px-5">
      <div className="flex items-center gap-1">
        <div className="flex items-center gap-1">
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
        <span className="text-sm text-ink">名称</span>
      </div>

      <div className="flex items-center gap-1.5">
        <div className="flex items-center gap-2">
          <button className={toolButtonClass} type="button">
            <Grid2X2 size={16} strokeWidth={1.5} />
            布局
          </button>
          <button className={toolButtonClass} type="button">
            <Palette size={16} strokeWidth={1.5} />
            颜色
          </button>
          <button className={toolButtonClass} type="button">
            <Star size={16} strokeWidth={1.5} />
            评分
          </button>
        </div>

        <label className="flex h-7 w-[153px] items-center gap-1 rounded bg-chip px-1">
          <Search className="text-ink" size={12} strokeWidth={1.5} />
          <input
            className="h-full w-full min-w-0 bg-transparent text-xs text-ink outline-none placeholder:text-ink"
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
