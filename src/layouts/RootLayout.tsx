import { Outlet } from 'react-router-dom'

import AppSidebar from './AppSidebar'

/**
 * 应用根布局：左侧全局侧边栏 + 右侧页面内容。
 * 页面级布局（工具栏、内容区、详情面板）由各页面自行组合。
 */
export default function RootLayout() {
  return (
    <div className="flex h-full overflow-hidden bg-white text-ink">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Outlet />
      </div>
    </div>
  )
}
