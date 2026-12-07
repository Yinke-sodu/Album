import { useEffect, useMemo, useState } from 'react'

import {
  LibraryToolbar,
  PhotoDetailPanel,
  PhotoGrid,
} from '@/features/photo-library'
import { samplePhotos } from '@/features/photo-library/sample-photos'
import { PhotoPreview } from '@/features/photo-preview'
import { useDebouncedValue } from '@/hooks'

/** 图片库页面：侧边栏由 RootLayout 提供，本页组合工具栏、网格、详情面板与预览层 */
export default function LibraryPage() {
  const [keyword, setKeyword] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(
    samplePhotos[0]?.id ?? null,
  )
  const [previewIndex, setPreviewIndex] = useState<number | null>(null)
  const debouncedKeyword = useDebouncedValue(keyword, 200)

  const photos = useMemo(() => {
    const text = debouncedKeyword.trim()
    if (!text) return samplePhotos
    return samplePhotos.filter((photo) => photo.name.includes(text))
  }, [debouncedKeyword])

  const selectedPhoto =
    photos.find((photo) => photo.id === selectedId) ?? photos[0] ?? null

  const selectPhoto = (photoId: string) => {
    setSelectedId(photoId)
  }

  const navigatePreview = (index: number) => {
    setPreviewIndex(index)
    const photo = photos[index]
    if (photo) setSelectedId(photo.id)
  }

  const previewPhoto =
    previewIndex === null ? null : (photos[previewIndex] ?? null)

  // 页面级空格：卡片、空白处均可放大 / 还原；输入框与其他按钮保持原生行为
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== ' ' || event.repeat) return
      const target = event.target
      if (!(target instanceof HTMLElement)) return
      if (target.closest('input, textarea, select, [contenteditable="true"]')) {
        return
      }
      if (target.closest('button:not([data-photo-card]), a')) return

      event.preventDefault()

      if (previewIndex !== null) {
        setPreviewIndex(null)
        return
      }

      const card = target.closest<HTMLElement>('[data-photo-card]')
      const cardPhotoId = card?.dataset.photoId
      const cardPhoto = cardPhotoId
        ? photos.find((item) => item.id === cardPhotoId)
        : null
      const photo = cardPhoto ?? selectedPhoto ?? photos[0]
      if (!photo) return

      const index = photos.findIndex((item) => item.id === photo.id)
      if (index >= 0) {
        setSelectedId(photo.id)
        setPreviewIndex(index)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [photos, previewIndex, selectedPhoto])

  return (
    <div className="flex min-h-0 flex-1">
      <main className="flex min-w-0 flex-1 flex-col">
        <LibraryToolbar keyword={keyword} onKeywordChange={setKeyword} />
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-8">
          <PhotoGrid
            onSelect={selectPhoto}
            photos={photos}
            selectedId={selectedPhoto?.id ?? null}
          />
        </div>
      </main>

      <PhotoDetailPanel photo={selectedPhoto} />

      {previewPhoto && previewIndex !== null ? (
        <PhotoPreview
          index={previewIndex}
          onClose={() => setPreviewIndex(null)}
          onNavigate={navigatePreview}
          photos={photos}
        />
      ) : null}
    </div>
  )
}
