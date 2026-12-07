/** 全局通用的实体主键类型（字符串，便于本地与远端存储统一） */
export type ID = string

/** 毫秒级时间戳 */
export type Timestamp = number

/** 所有实体的公共字段 */
export interface BaseEntity {
  id: ID
  createdAt: Timestamp
  updatedAt: Timestamp
}

/** 通用分页结果 */
export interface Paginated<T> {
  items: T[]
  total: number
  offset: number
  limit: number
}
