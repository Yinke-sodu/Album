import type { BaseEntity, ID } from './common'

/** 文件夹实体，支持多级嵌套 */
export interface Folder extends BaseEntity {
  name: string
  /** 父文件夹，null 表示根目录 */
  parentId: ID | null
  /** 封面图，仅作为展示引用，不复制数据 */
  coverPhotoId: ID | null
}

/** 带层级信息的文件夹（由服务层组装，用于树形展示） */
export interface FolderNode extends Folder {
  children: FolderNode[]
}
