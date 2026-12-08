import type { ReactNode } from 'react'

import type { LayoutPhoto } from '../types'

interface GridLayoutProps<T extends LayoutPhoto> {
  photos: T[]
  renderItem: (photo: T) => ReactNode
  columns: number
}

/** 网格布局：统一尺寸、等比裁切，按列数排列 */
export default function GridLayout<T extends LayoutPhoto>({
  photos,
  renderItem,
  columns,
}: GridLayoutProps<T>) {
  return (
    <div
      className="grid gap-x-3 gap-y-5"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {photos.map((photo) => (
        <div key={photo.id}>{renderItem(photo)}</div>
      ))}
    </div>
  )
}
