import samplePhotoUrl from '@/assets/sample-photo.jpg'
import type { Photo } from '@/types'

/**
 * 页面展示用的图片视图模型。
 * Photo 只保存 storageKey，src 是经存储层解析后可渲染的地址；
 * 在图片导入 / 存储层接入前，先用本地示例图占位。
 */
export type PhotoView = Photo & { src: string }

const importedAt = new Date(2025, 7, 13).getTime()
const createdAt = new Date(2026, 2, 4).getTime()

const sampleBase: Omit<Photo, 'id'> = {
  name: '名称',
  fileName: 'sample-photo.webp',
  mimeType: 'image/webp',
  size: 108677,
  width: 1200,
  height: 1200,
  folderId: null,
  tagIds: [],
  isFavorite: false,
  rating: 5,
  takenAt: createdAt,
  importedAt,
  createdAt,
  updatedAt: createdAt,
  storageKey: 'sample-photo',
  thumbnailKey: null,
  storageType: 'indexeddb',
}

/** 临时示例数据：对齐设计稿的 12 张卡片，待图片导入与查询服务实现后移除 */
export const samplePhotos: PhotoView[] = Array.from(
  { length: 12 },
  (_, index) => ({
    ...sampleBase,
    id: `sample-photo-${index + 1}`,
    src: samplePhotoUrl,
  }),
)
