import { create } from 'zustand'

import type { BrowseLayout } from '@/types'

interface UIState {
  /** 图片浏览布局偏好 */
  browseLayout: BrowseLayout
  setBrowseLayout: (layout: BrowseLayout) => void
  /** 图片排列列数，决定缩略图大小（按住 Alt 滚轮缩放） */
  photoColumns: number
  setPhotoColumns: (columns: number) => void
  /** 侧边栏当前选中的文件夹，null 表示全部 */
  activeFolderId: string | null
  setActiveFolderId: (folderId: string | null) => void
}

/** 全局 UI 状态：只放跨页面共享的界面偏好，业务数据由 features / services 管理 */
export const useUIStore = create<UIState>()((set) => ({
  browseLayout: 'masonry',
  setBrowseLayout: (browseLayout) => set({ browseLayout }),
  photoColumns: 3,
  setPhotoColumns: (photoColumns) => set({ photoColumns }),
  activeFolderId: null,
  setActiveFolderId: (activeFolderId) => set({ activeFolderId }),
}))
