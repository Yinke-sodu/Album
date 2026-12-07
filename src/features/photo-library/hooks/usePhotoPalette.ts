import { useEffect, useState } from 'react'

import { extractDominantColors } from '@/utils'

const cache = new Map<string, string[]>()
const pending = new Map<string, Promise<string[]>>()

function getPalette(src: string, count: number): Promise<string[]> {
  const cached = cache.get(src)
  if (cached) return Promise.resolve(cached)

  let task = pending.get(src)
  if (!task) {
    task = extractDominantColors(src, count).then((colors) => {
      cache.set(src, colors)
      pending.delete(src)
      return colors
    })
    pending.set(src, task)
  }
  return task
}

/**
 * 读取图片主色板，同一张图片只提取一次。
 * 提取完成前返回空数组，由调用方展示占位色。
 */
export function usePhotoPalette(src: string | null, count = 7): string[] {
  const [entry, setEntry] = useState<{ src: string; colors: string[] } | null>(
    null,
  )

  useEffect(() => {
    if (!src || cache.has(src)) return

    let cancelled = false
    getPalette(src, count)
      .then((colors) => {
        if (!cancelled) setEntry({ src, colors })
      })
      .catch(() => {
        if (!cancelled) setEntry({ src, colors: [] })
      })

    return () => {
      cancelled = true
    }
  }, [src, count])

  if (!src) return []
  if (entry?.src === src) return entry.colors
  return cache.get(src) ?? []
}
