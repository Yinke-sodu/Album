import {
  GridLayout,
  JustifiedLayout,
  MasonryLayout,
} from '@/features/photo-browsing'
import { useUIStore } from '@/store'

import PhotoCard from './PhotoCard'

import type { PhotoView } from '../sample-photos'

interface PhotoGridProps {
  photos: PhotoView[]
  selectedId: string | null
  onSelect: (photoId: string) => void
}

/** 图片浏览区域：根据全局布局偏好渲染网格 / 瀑布流 / 自适应 */
export default function PhotoGrid({
  photos,
  selectedId,
  onSelect,
}: PhotoGridProps) {
  const layout = useUIStore((state) => state.browseLayout)

  if (!photos.length) {
    return (
      <p className="py-16 text-center text-xs text-subtle">没有找到匹配的图片</p>
    )
  }

  const renderPhoto = (photo: PhotoView) => (
    <PhotoCard
      aspectRatio={layout === 'grid' ? 1 : undefined}
      onSelect={() => onSelect(photo.id)}
      photo={photo}
      selected={photo.id === selectedId}
    />
  )

  if (layout === 'grid') {
    return <GridLayout photos={photos} renderItem={renderPhoto} />
  }

  if (layout === 'justified') {
    return <JustifiedLayout photos={photos} renderItem={renderPhoto} />
  }

  return <MasonryLayout photos={photos} renderItem={renderPhoto} />
}
