import { create } from 'zustand'

import type { BrowseLayout } from '@/types'

interface UIState {
  /** 图片浏览布局偏好 */
  browseLayout: BrowseLayout
  setBrowseLayout: (layout: BrowseLayout) => void
}

/** 全局 UI 状态：只放跨页面共享的界面偏好，业务数据由 features / services 管理 */
export const useUIStore = create<UIState>()((set) => ({
  browseLayout: 'masonry',
  setBrowseLayout: (browseLayout) => set({ browseLayout }),
}))
