import type { ID } from './common'

/** 图片浏览布局：网格 / 瀑布流 / 自适应（等高排列） */
export type BrowseLayout = 'grid' | 'masonry' | 'justified'

/** 排序字段 */
export type SortField = 'name' | 'createdAt' | 'takenAt' | 'size' | 'importedAt'

export type SortDirection = 'asc' | 'desc'

export interface SortOption {
  field: SortField
  direction: SortDirection
}

/**
 * 图片查询条件。
 * 由 features/photo-search 组装，交给 services 层执行，
 * 服务层需同时支持本地 IndexedDB 与未来 NAS API 实现。
 */
export interface PhotoFilter {
  /** 按文件夹筛选，null 表示未分类；不传表示全部 */
  folderId?: ID | null
  /** 任一标签命中即可 */
  tagIds?: ID[]
  isFavorite?: boolean
  /** 名称 / 文件名的关键词搜索 */
  keyword?: string
}

/** 图片查询参数 */
export interface PhotoQuery {
  filter?: PhotoFilter
  sort?: SortOption
  /** 分页，浏览布局负责根据视口决定取值 */
  offset?: number
  limit?: number
}
