import Dexie, { type EntityTable } from 'dexie'

import type { Folder, Photo, PhotoAsset, Tag } from '@/types'

/**
 * 本地数据库（IndexedDB / Dexie）。
 *
 * 说明：
 * - 这里只负责「表结构 + 索引」的定义，具体增删改查逻辑由 services 层封装。
 * - 升级表结构时递增 version 并补充 stores，避免直接修改历史版本。
 */
export class AlbumDatabase extends Dexie {
  photos!: EntityTable<Photo, 'id'>
  folders!: EntityTable<Folder, 'id'>
  tags!: EntityTable<Tag, 'id'>
  photoAssets!: EntityTable<PhotoAsset, 'key'>

  constructor() {
    super('album')

    this.version(1).stores({
      // 索引：主键 + 常用筛选/排序字段
      photos:
        'id, folderId, isFavorite, takenAt, importedAt, createdAt, *tagIds',
      folders: 'id, parentId, name',
      tags: 'id, name',
      photoAssets: 'key, photoId, kind',
    })
  }
}

export const db = new AlbumDatabase()
