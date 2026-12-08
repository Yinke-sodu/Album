import { useEffect, useMemo, useRef, useState } from 'react'

import {
  LibraryToolbar,
  PhotoDetailPanel,
  PhotoGrid,
} from '@/features/photo-library'
import {
  samplePhotos,
  type PhotoView,
} from '@/features/photo-library/sample-photos'
import { useGalleryZoom } from '@/features/photo-browsing'
import { PhotoPreview } from '@/features/photo-preview'
import { useDebouncedValue } from '@/hooks'
import { useRecentStore, usePhotoStore, useUIStore } from '@/store'

interface LibraryPageProps {
  /** all：全部图片；recent：最近浏览过的图片 */
  mode?: 'all' | 'recent'
}

/** 图片库页面：侧边栏由 RootLayout 提供，本页组合工具栏、网格、详情面板与预览层 */
export default function LibraryPage({ mode = 'all' }: LibraryPageProps) {
  const [keyword, setKeyword] = useState('')
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [previewId, setPreviewId] = useState<string | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const debouncedKeyword = useDebouncedValue(keyword, 200)
  const recentIds = useRecentStore((state) => state.recentIds)
  const addRecent = useRecentStore((state) => state.addRecent)
  const folderAssignments = usePhotoStore((state) => state.folderAssignments)
  const activeFolderId = useUIStore((state) => state.activeFolderId)
  useGalleryZoom(scrollRef)

  const sourcePhotos = useMemo<PhotoView[]>(() => {
    const base =
      mode === 'recent'
        ? (() => {
            const photosById = new Map(
              samplePhotos.map((photo) => [photo.id, photo]),
            )
            return recentIds
              .map((id) => photosById.get(id))
              .filter((photo): photo is PhotoView => Boolean(photo))
          })()
        : samplePhotos

    const merged = base.map((photo) => ({
      ...photo,
      folderId: folderAssignments[photo.id] ?? photo.folderId,
    }))

    if (mode === 'all' && activeFolderId) {
      return merged.filter((photo) => photo.folderId === activeFolderId)
    }

    return merged
  }, [mode, recentIds, folderAssignments, activeFolderId])

  const photos = useMemo(() => {
    const text = debouncedKeyword.trim()
    if (!text) return sourcePhotos
    return sourcePhotos.filter((photo) => photo.name.includes(text))
  }, [debouncedKeyword, sourcePhotos])

  const selectedPhoto =
    photos.find(
      (photo) => photo.id === selectedIds[selectedIds.length - 1],
    ) ??
    photos.find((photo) => selectedIds.includes(photo.id)) ??
    photos[0] ??
    null

  const previewIndex = previewId
    ? photos.findIndex((photo) => photo.id === previewId)
    : -1
  const previewPhoto = previewIndex >= 0 ? photos[previewIndex] : null

  const selectPhoto = (photoId: string) => {
    setSelectedIds([photoId])
  }

  const handleMarqueeSelect = (photoIds: string[]) => {
    setSelectedIds(photoIds)
  }

  const navigatePreview = (index: number) => {
    const photo = photos[index]
    if (!photo) return
    setSelectedIds([photo.id])
    setPreviewId(photo.id)
    addRecent(photo.id)
  }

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

      if (previewId !== null) {
        setPreviewId(null)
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
        if (!selectedIds.includes(photo.id)) setSelectedIds([photo.id])
        setPreviewId(photo.id)
        addRecent(photo.id)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [addRecent, photos, previewId, selectedIds, selectedPhoto])

  const emptyText = debouncedKeyword.trim()
    ? undefined
    : mode === 'recent'
      ? '暂无最近浏览的图片'
      : activeFolderId
        ? '该文件夹暂无图片'
        : undefined

  return (
    <div className="flex min-h-0 flex-1">
      <main className="flex min-w-0 flex-1 flex-col">
        <LibraryToolbar keyword={keyword} onKeywordChange={setKeyword} />
        <div
          className="min-h-0 flex-1 overflow-y-auto px-5 pt-5 pb-8"
          data-gallery-scroll
          ref={scrollRef}
        >
          <PhotoGrid
            emptyText={emptyText}
            onMarqueeSelect={handleMarqueeSelect}
            onSelect={selectPhoto}
            photos={photos}
            selectedIds={selectedIds}
          />
        </div>
      </main>

      <PhotoDetailPanel photo={selectedPhoto} />

      {previewPhoto && previewIndex >= 0 ? (
        <PhotoPreview
          index={previewIndex}
          onClose={() => setPreviewId(null)}
          onNavigate={navigatePreview}
          photos={photos}
        />
      ) : null}
    </div>
  )
}
