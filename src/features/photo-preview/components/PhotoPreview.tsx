import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect } from 'react'

import type { PreviewPhoto } from '../types'

interface PhotoPreviewProps {
  photos: PreviewPhoto[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

const navButtonClass =
  'flex size-6 items-center justify-center text-white transition-opacity hover:opacity-70'

/** 全屏大图预览：关闭、上一张 / 下一张、计数 */
export default function PhotoPreview({
  photos,
  index,
  onClose,
  onNavigate,
}: PhotoPreviewProps) {
  const photo = photos[index]
  const total = photos.length

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === ' ') {
        event.preventDefault()
        onClose()
        return
      }
      if (!total) return
      if (event.key === 'ArrowLeft') {
        onNavigate((index - 1 + total) % total)
      }
      if (event.key === 'ArrowRight') {
        onNavigate((index + 1) % total)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [index, total, onClose, onNavigate])

  if (!photo) return null

  return (
    <div
      aria-label="图片预览"
      aria-modal="true"
      className="fixed inset-0 z-50 flex flex-col bg-ink"
      role="dialog"
    >
      <div className="flex h-11 shrink-0 items-start justify-end px-2.5 pt-2.5">
        <button
          aria-label="关闭"
          className={navButtonClass}
          onClick={onClose}
          type="button"
        >
          <X size={16} strokeWidth={1.5} />
        </button>
      </div>

      <div
        className="flex min-h-0 flex-1 items-center justify-center"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <img
          alt={photo.name}
          className="max-h-full max-w-full object-contain"
          src={photo.src}
        />
      </div>

      <div className="flex h-11 shrink-0 items-center justify-center gap-3 text-white">
        <button
          aria-label="上一张"
          className={navButtonClass}
          onClick={() => onNavigate((index - 1 + total) % total)}
          type="button"
        >
          <ChevronLeft size={20} strokeWidth={1.5} />
        </button>
        <span className="text-base leading-6">
          {index + 1}/{total}
        </span>
        <button
          aria-label="下一张"
          className={navButtonClass}
          onClick={() => onNavigate((index + 1) % total)}
          type="button"
        >
          <ChevronRight size={20} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  )
}
