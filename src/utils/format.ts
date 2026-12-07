/** 将字节数格式化为可读文本，例如 1.20MB */
export function formatFileSize(bytes: number): string {
  if (bytes <= 0) return '0B'

  const units = ['B', 'KB', 'MB', 'GB', 'TB']
  const index = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  )
  const value = bytes / 1024 ** index
  const decimals = index <= 1 ? (index === 0 ? 0 : 2) : 1
  return `${value.toFixed(decimals)}${units[index]}`
}

/** 将时间戳格式化为 YYYY/MM/DD */
export function formatDate(timestamp: number): string {
  const date = new Date(timestamp)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}/${pad(date.getMonth() + 1)}/${pad(date.getDate())}`
}

/** 将时间戳格式化为 YYYY-MM-DD HH:mm */
export function formatDateTime(timestamp: number): string {
  const date = new Date(timestamp)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`
}
