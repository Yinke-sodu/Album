import type { ReactNode } from 'react'

import type { LayoutPhoto } from '../types'

interface GridLayoutProps<T extends LayoutPhoto> {
  photos: T[]
  renderItem: (photo: T) => ReactNode
}

/** 网格布局：统一尺寸、等比裁切，三列排列 */
export default function GridLayout<T extends LayoutPhoto>({
  photos,
  renderItem,
}: GridLayoutProps<T>) {
  return (
    <div className="grid grid-cols-3 gap-x-3 gap-y-5">
      {photos.map((photo) => (
        <div key={photo.id}>{renderItem(photo)}</div>
      ))}
    </div>
  )
}
