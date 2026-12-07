import { ChevronRight, Clock, Image as ImageIcon, Settings } from 'lucide-react'
import { Link } from 'react-router-dom'

import logoUrl from '@/assets/logo.png'
import { ROUTES } from '@/routes/paths'

const navItemClass =
  'flex h-10 items-center gap-3 rounded-lg px-3.5 text-sm font-medium text-ink transition-colors hover:bg-black/[0.04]'

/**
 * 应用侧边栏（全局导航）。
 * 文件夹列表、最近视图等能力接入后在对应模块中补充。
 */
export default function AppSidebar() {
  return (
    <aside className="flex h-full w-[260px] shrink-0 flex-col bg-panel px-3 pt-5 pb-4">
      <Link className="flex items-center gap-2.5" to={ROUTES.library}>
        <img alt="" className="size-8 rounded-lg" src={logoUrl} />
        <span className="text-base font-semibold text-ink">相册</span>
      </Link>

      <nav className="mt-3 flex flex-col gap-px">
        <Link className={navItemClass} to={ROUTES.library}>
          <ImageIcon size={18} strokeWidth={1.5} />
          全部
        </Link>
        <button className={navItemClass} type="button">
          <Clock size={18} strokeWidth={1.5} />
          最近
        </button>
      </nav>

      <div className="mt-8 flex h-10 items-center px-2.5 text-xs text-faint">
        文件夹
      </div>

      <div className="flex-1" />

      <button
        className="flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted transition-colors hover:bg-black/[0.04]"
        type="button"
      >
        <Settings size={16} strokeWidth={1.5} />
        设置
        <ChevronRight className="ml-auto text-ink" size={16} strokeWidth={1.5} />
      </button>
    </aside>
  )
}
