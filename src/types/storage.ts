import type { ID } from './common'
import type { PhotoQuery } from './filter'
import type { Photo, PhotoAssetKind } from './photo'

/**
 * 图片二进制资源存储抽象。
 *
 * - 当前实现：基于 IndexedDB（本地）。
 * - 未来接入 NAS 后端时，新增一个实现该接口的适配器即可，
 *   上层 features / pages 不需要改动。
 */
export interface ImageStore {
  /** 保存图片资源，返回可用于读取的存储键 */
  save(photoId: ID, kind: PhotoAssetKind, blob: Blob): Promise<string>
  /** 读取图片资源 */
  read(storageKey: string): Promise<Blob | null>
  /** 删除图片资源 */
  remove(storageKey: string): Promise<void>
  /** 生成可直接用于 <img src> 的地址（本地实现通常为 Object URL） */
  resolveUrl(storageKey: string): Promise<string>
  /** 释放由 resolveUrl 产生的临时资源 */
  revokeUrl(url: string): void
}

/**
 * 图片元数据仓库抽象。
 * 本地使用 Dexie，远端可使用 HTTP API，业务层只依赖该接口。
 */
export interface PhotoRepository {
  list(query?: PhotoQuery): Promise<Photo[]>
  getById(id: ID): Promise<Photo | undefined>
  create(photo: Photo): Promise<void>
  update(id: ID, patch: Partial<Photo>): Promise<void>
  remove(id: ID): Promise<void>
}
