import PhotoCard from './PhotoCard'

import type { PhotoView } from '../sample-photos'

interface PhotoGridProps {
  photos: PhotoView[]
  selectedId: string | null
  onSelect: (photoId: string) => void
}

/** 网格浏览布局 */
export default function PhotoGrid({
  photos,
  selectedId,
  onSelect,
}: PhotoGridProps) {
  if (!photos.length) {
    return (
      <p className="py-16 text-center text-xs text-subtle">没有找到匹配的图片</p>
    )
  }

  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-5">
      {photos.map((photo) => (
        <PhotoCard
          key={photo.id}
          onSelect={() => onSelect(photo.id)}
          photo={photo}
          selected={photo.id === selectedId}
        />
      ))}
    </div>
  )
}
