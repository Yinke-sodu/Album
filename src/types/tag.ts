import type { BaseEntity } from './common'

/** 标签实体 */
export interface Tag extends BaseEntity {
  name: string
  /** 标签色值（十六进制），用于列表标识 */
  color: string
}
