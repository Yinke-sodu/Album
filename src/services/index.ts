/**
 * 服务层统一出口。
 *
 * 约定：
 * - db/       数据库与表结构定义
 * - storage/  图片二进制存储抽象与实现
 * - 后续在此目录新增 photo-service / folder-service / tag-service 等，
 *   对外暴露与存储实现无关的业务接口。
 */
export * from './db'
export * from './storage'
