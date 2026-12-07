import type { BaseEntity, ID, Timestamp } from './common'

/** 图片在存储层中的来源，为后续接入 NAS / 远端后端预留 */
export type PhotoStorageType = 'indexeddb' | 'remote'

/** 图片的二进制资源类型 */
export type PhotoAssetKind = 'original' | 'thumbnail'

/**
 * 图片元数据实体。
 * 只记录描述信息与存储键，不直接持有 Blob / URL，
 * 便于后续把存储层从 IndexedDB 切换到 NAS 后端。
 */
export interface Photo extends BaseEntity {
  /** 展示名称（默认取文件名，可重命名） */
  name: string
  /** 原始文件名 */
  fileName: string
  mimeType: string
  /** 文件大小（字节） */
  size: number
  width: number
  height: number
  /** 所属文件夹，null 表示未分类 */
  folderId: ID | null
  /** 关联标签 */
  tagIds: ID[]
  isFavorite: boolean
  /** 评分，0-5 星 */
  rating: number
  /** 拍摄时间（优先取 EXIF），缺失时为 null */
  takenAt: Timestamp | null
  /** 导入时间 */
  importedAt: Timestamp
  /** 原图在存储层中的唯一键 */
  storageKey: string
  /** 缩略图在存储层中的唯一键，未生成时为 null */
  thumbnailKey: string | null
  storageType: PhotoStorageType
}

/** 图片的二进制资源记录（本地 IndexedDB 存储时使用） */
export interface PhotoAsset {
  /** 存储键，与 Photo.storageKey / Photo.thumbnailKey 对应 */
  key: string
  photoId: ID
  kind: PhotoAssetKind
  mimeType: string
  size: number
  blob: Blob
}

/** 图片尺寸 */
export interface PhotoDimensions {
  width: number
  height: number
}
