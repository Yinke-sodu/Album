import { useEffect, type RefObject } from 'react'

import { useUIStore } from '@/store'

const MIN_COLUMNS = 2
const MAX_COLUMNS = 6

/** 按住 Alt 滚动滚轮时缩放缩略图（通过增减列数实现） */
export function useGalleryZoom(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = containerRef.current
    if (!element) return

    const handleWheel = (event: WheelEvent) => {
      if (!event.altKey) return
      event.preventDefault()

      const { photoColumns, setPhotoColumns } = useUIStore.getState()
      // 向下滚放大间距 → 列数变多、图片变小；向上滚相反
      const step = event.deltaY > 0 ? 1 : -1
      const next = Math.min(
        MAX_COLUMNS,
        Math.max(MIN_COLUMNS, photoColumns + step),
      )
      if (next !== photoColumns) setPhotoColumns(next)
    }

    element.addEventListener('wheel', handleWheel, { passive: false })
    return () => element.removeEventListener('wheel', handleWheel)
  }, [containerRef])
}
