import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MAX_RECENT = 50

interface RecentState {
  /** 最近浏览的图片 id，按查看时间倒序 */
  recentIds: string[]
  addRecent: (photoId: string) => void
}

/** 最近浏览记录：持久化到 localStorage，后续可替换为存储层实现 */
export const useRecentStore = create<RecentState>()(
  persist(
    (set) => ({
      recentIds: [],
      addRecent: (photoId) =>
        set((state) => ({
          recentIds: [
            photoId,
            ...state.recentIds.filter((id) => id !== photoId),
          ].slice(0, MAX_RECENT),
        })),
    }),
    { name: 'album-recent-photos' },
  ),
)
