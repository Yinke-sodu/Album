import type { ReactNode } from 'react'

import type { LayoutPhoto } from '../types'

interface MasonryLayoutProps<T extends LayoutPhoto> {
  photos: T[]
  renderItem: (photo: T) => ReactNode
  columns: number
}

/** 瀑布流布局：保持图片原始比例，按列流动排列 */
export default function MasonryLayout<T extends LayoutPhoto>({
  photos,
  renderItem,
  columns,
}: MasonryLayoutProps<T>) {
  return (
    <div className="gap-x-3" style={{ columnCount: columns }}>
      {photos.map((photo) => (
        <div className="mb-5 break-inside-avoid" key={photo.id}>
          {renderItem(photo)}
        </div>
      ))}
    </div>
  )
}
