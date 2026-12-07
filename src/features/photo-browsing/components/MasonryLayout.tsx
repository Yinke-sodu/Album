import type { ReactNode } from 'react'

import type { LayoutPhoto } from '../types'

interface MasonryLayoutProps<T extends LayoutPhoto> {
  photos: T[]
  renderItem: (photo: T) => ReactNode
}

/** 瀑布流布局：保持图片原始比例，按列流动排列 */
export default function MasonryLayout<T extends LayoutPhoto>({
  photos,
  renderItem,
}: MasonryLayoutProps<T>) {
  return (
    <div className="columns-3 gap-x-3">
      {photos.map((photo) => (
        <div className="mb-5 break-inside-avoid" key={photo.id}>
          {renderItem(photo)}
        </div>
      ))}
    </div>
  )
}
