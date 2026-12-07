import photo01 from '@/assets/photos/landscape-01.jpg'
import photo02 from '@/assets/photos/landscape-02.jpg'
import photo03 from '@/assets/photos/landscape-03.jpg'
import photo04 from '@/assets/photos/landscape-04.jpg'
import photo05 from '@/assets/photos/landscape-05.jpg'
import photo06 from '@/assets/photos/landscape-06.jpg'
import photo07 from '@/assets/photos/landscape-07.jpg'
import photo08 from '@/assets/photos/landscape-08.jpg'
import photo09 from '@/assets/photos/landscape-09.jpg'
import photo10 from '@/assets/photos/landscape-10.jpg'
import photo11 from '@/assets/photos/landscape-11.jpg'
import photo12 from '@/assets/photos/landscape-12.jpg'
import type { Photo } from '@/types'

/**
 * 页面展示用的图片视图模型。
 * Photo 只保存 storageKey，src 是经存储层解析后可渲染的地址；
 * 在图片导入 / 存储层接入前，先用本地示例图占位。
 */
export type PhotoView = Photo & { src: string }

const importedAt = new Date(2025, 7, 13).getTime()
const createdAt = new Date(2026, 2, 4).getTime()

interface SampleEntry {
  src: string
  width: number
  height: number
  size: number
  fileName: string
}

/** 12 张不同比例的风景示例图，覆盖横图、竖图、方图 */
const entries: SampleEntry[] = [
  { src: photo01, width: 1600, height: 900, size: 261742, fileName: 'landscape-01.jpg' },
  { src: photo02, width: 879, height: 1099, size: 127813, fileName: 'landscape-02.jpg' },
  { src: photo03, width: 1099, height: 1099, size: 149589, fileName: 'landscape-03.jpg' },
  { src: photo04, width: 1466, height: 1099, size: 337910, fileName: 'landscape-04.jpg' },
  { src: photo05, width: 1099, height: 1099, size: 178959, fileName: 'landscape-05.jpg' },
  { src: photo06, width: 879, height: 1099, size: 205657, fileName: 'landscape-06.jpg' },
  { src: photo07, width: 1466, height: 1099, size: 393856, fileName: 'landscape-07.jpg' },
  { src: photo08, width: 1600, height: 900, size: 284701, fileName: 'landscape-08.jpg' },
  { src: photo09, width: 879, height: 1099, size: 67553, fileName: 'landscape-09.jpg' },
  { src: photo10, width: 1466, height: 1099, size: 146075, fileName: 'landscape-10.jpg' },
  { src: photo11, width: 1600, height: 900, size: 284748, fileName: 'landscape-11.jpg' },
  { src: photo12, width: 1099, height: 1099, size: 338082, fileName: 'landscape-12.jpg' },
]

const sampleBase: Omit<
  Photo,
  'id' | 'width' | 'height' | 'fileName' | 'size' | 'storageKey'
> = {
  name: '名称',
  mimeType: 'image/jpeg',
  folderId: null,
  tagIds: [],
  isFavorite: false,
  rating: 5,
  takenAt: createdAt,
  importedAt,
  createdAt,
  updatedAt: createdAt,
  thumbnailKey: null,
  storageType: 'indexeddb',
}

/** 临时示例数据：待图片导入与查询服务实现后移除 */
export const samplePhotos: PhotoView[] = entries.map((entry, index) => ({
  ...sampleBase,
  ...entry,
  id: `sample-photo-${index + 1}`,
  storageKey: `landscape-${String(index + 1).padStart(2, '0')}`,
}))
