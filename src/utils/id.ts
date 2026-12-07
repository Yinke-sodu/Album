/** 生成全局唯一 ID，与远端后端对接时可替换为服务端 ID */
export function createId(): string {
  return crypto.randomUUID()
}
