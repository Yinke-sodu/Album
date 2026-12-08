import { cn } from '@/utils'

import type { PhotoView } from '../sample-photos'

/** 拖拽时缩略图相对当前尺寸的缩放比例 */
const DRAG_IMAGE_SCALE = 0.5

/** 生成缩小后的拖拽跟随图，避免拖拽时遮挡过多内容 */
function createDragImage(image: HTMLImageElement) {
  const width = Math.max(1, Math.round(image.offsetWidth * DRAG_IMAGE_SCALE))
  const height = Math.max(1, Math.round(image.offsetHeight * DRAG_IMAGE_SCALE))
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  canvas.getContext('2d')?.drawImage(image, 0, 0, width, height)
  canvas.style.cssText = `position:fixed;top:-1000px;left:-1000px;width:${width}px;height:${height}px;border-radius:4px;`
  document.body.appendChild(canvas)
  return { canvas, width, height }
}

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
      draggable
      onClick={onSelect}
      onDragStart={(event) => {
        const image = event.currentTarget.querySelector('img')
        if (image) {
          const { canvas, width } = createDragImage(image)
          // 跟随图顶部对齐光标，整体显示在鼠标下方
          event.dataTransfer.setDragImage(canvas, width / 2, 0)
          window.setTimeout(() => canvas.remove(), 0)
        }
        event.dataTransfer.setData('application/x-album-photo', photo.id)
        event.dataTransfer.effectAllowed = 'move'
      }}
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
          draggable={false}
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
