import { cn } from '@/utils'

import type { PhotoView } from '../sample-photos'

interface PhotoCardProps {
  photo: PhotoView
  selected: boolean
  onSelect: () => void
  /** 统一比例（如网格布局的 1:1），不传则使用图片原始比例 */
  aspectRatio?: number
}

/** 图片卡片：点击选中，空格由页面统一处理打开大图 */
export default function PhotoCard({
  photo,
  selected,
  onSelect,
  aspectRatio,
}: PhotoCardProps) {
  return (
    <button
      className="group w-full text-center"
      data-photo-card
      data-photo-id={photo.id}
      onClick={onSelect}
      type="button"
    >
      <div
        className={cn(
          'overflow-hidden rounded transition-shadow',
          selected && 'ring-1 ring-accent',
        )}
      >
        <img
          alt={photo.name}
          className="w-full object-cover transition-opacity group-hover:opacity-95"
          src={photo.src}
          style={{
            aspectRatio: aspectRatio
              ? String(aspectRatio)
              : `${photo.width} / ${photo.height}`,
          }}
        />
      </div>
      <p
        className={cn(
          'mt-2 truncate text-sm',
          selected ? 'text-accent' : 'text-ink',
        )}
      >
        {photo.name}
      </p>
      <p className="mt-1 text-xs text-subtle">
        {photo.width}*{photo.height}
      </p>
    </button>
  )
}
