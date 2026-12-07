/**
 * 图片资源存储层入口。
 *
 * 规划：
 * - local/   基于 IndexedDB 的 ImageStore 实现（待实现）
 * - remote/  访问 NAS 后端的 ImageStore 实现（待实现）
 *
 * 业务层只依赖 @/types 中的 ImageStore / PhotoRepository 接口，
 * 切换存储实现时无需改动页面与 features。
 */
export type { ImageStore, PhotoRepository } from '@/types'
