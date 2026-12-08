import {
  ChevronRight,
  Clock,
  Folder,
  Image as ImageIcon,
  Plus,
  Settings,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

import logoUrl from '@/assets/logo.png'
import { ROUTES } from '@/routes/paths'
import {
  DEFAULT_FOLDER_NAME,
  useFolderStore,
  usePhotoStore,
  useUIStore,
} from '@/store'
import { cn } from '@/utils'

const navItemClass =
  'flex h-10 items-center gap-3 rounded-lg px-3.5 text-sm font-medium text-ink transition-colors hover:bg-black/[0.04]'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  cn(navItemClass, isActive && 'bg-white')

/**
 * 应用侧边栏（全局导航）。
 * 文件夹列表、最近视图等能力接入后在对应模块中补充。
 */
export default function AppSidebar() {
  const folders = useFolderStore((state) => state.folders)
  const createFolder = useFolderStore((state) => state.createFolder)
  const renameFolder = useFolderStore((state) => state.renameFolder)
  const removeFolder = useFolderStore((state) => state.removeFolder)
  const assignPhotoToFolder = usePhotoStore(
    (state) => state.assignPhotoToFolder,
  )
  const clearFolderAssignments = usePhotoStore(
    (state) => state.clearFolderAssignments,
  )
  const [editingId, setEditingId] = useState<string | null>(null)
  const [draftName, setDraftName] = useState('')
  const activeFolderId = useUIStore((state) => state.activeFolderId)
  const setActiveFolderId = useUIStore((state) => state.setActiveFolderId)
  const [dragOverFolderId, setDragOverFolderId] = useState<string | null>(null)

  const handleCreateFolder = () => {
    const folderId = createFolder()
    setDraftName(DEFAULT_FOLDER_NAME)
    setEditingId(folderId)
  }

  const commitRename = (folderId: string) => {
    renameFolder(folderId, draftName.trim() || DEFAULT_FOLDER_NAME)
    setEditingId(null)
  }

  return (
    <aside className="flex h-full w-[260px] shrink-0 flex-col bg-panel px-3 pt-5 pb-4">
      <Link className="flex items-center gap-2.5" to={ROUTES.library}>
        <img alt="" className="size-8 rounded-lg" src={logoUrl} />
        <span className="text-base font-semibold text-ink">相册</span>
      </Link>

      <nav className="mt-3 flex flex-col gap-px">
        <NavLink
          className={({ isActive }) =>
            navLinkClass({ isActive: isActive && activeFolderId === null })
          }
          onClick={() => setActiveFolderId(null)}
          to={ROUTES.library}
        >
          <ImageIcon size={18} strokeWidth={1.5} />
          全部
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            navLinkClass({ isActive: isActive && activeFolderId === null })
          }
          onClick={() => setActiveFolderId(null)}
          to={ROUTES.recent}
        >
          <Clock size={18} strokeWidth={1.5} />
          最近
        </NavLink>
      </nav>

      <div className="mt-8 flex h-10 items-center justify-between px-2.5">
        <span className="text-xs text-faint">文件夹</span>
        <button
          aria-label="新建文件夹"
          className="flex size-8 items-center justify-center rounded text-muted transition-colors hover:bg-black/[0.04]"
          onClick={handleCreateFolder}
          type="button"
        >
          <Plus size={16} strokeWidth={1.5} />
        </button>
      </div>

      {folders.length > 0 ? (
        <div className="flex flex-col gap-px">
          {folders.map((folder) => (
            <div
              className={cn(
                'group flex h-10 min-w-0 items-center gap-3 rounded-lg pr-1 pl-3.5 text-sm font-medium text-ink transition-colors',
                activeFolderId === folder.id || dragOverFolderId === folder.id
                  ? 'bg-white'
                  : 'hover:bg-line',
                dragOverFolderId === folder.id && 'ring-1 ring-accent',
              )}
              key={folder.id}
              onClick={() => setActiveFolderId(folder.id)}
              onDragLeave={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node)) {
                  setDragOverFolderId(null)
                }
              }}
              onDragOver={(event) => {
                if (
                  !event.dataTransfer.types.includes('application/x-album-photo')
                ) {
                  return
                }
                event.preventDefault()
                event.dataTransfer.dropEffect = 'move'
                setDragOverFolderId(folder.id)
              }}
              onDrop={(event) => {
                event.preventDefault()
                const photoId = event.dataTransfer.getData(
                  'application/x-album-photo',
                )
                if (photoId) assignPhotoToFolder(photoId, folder.id)
                setDragOverFolderId(null)
              }}
            >
              <Folder className="shrink-0" size={18} strokeWidth={1.5} />
              {editingId === folder.id ? (
                <input
                  autoFocus
                  className="min-w-0 flex-1 rounded border border-accent bg-white px-1.5 py-0.5 text-sm text-ink outline-none"
                  onBlur={() => commitRename(folder.id)}
                  onChange={(event) => setDraftName(event.target.value)}
                  onFocus={(event) => event.currentTarget.select()}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter') {
                      event.preventDefault()
                      commitRename(folder.id)
                    } else if (event.key === 'Escape') {
                      event.preventDefault()
                      setEditingId(null)
                    }
                  }}
                  value={draftName}
                />
              ) : (
                <>
                  <span className="truncate">{folder.name}</span>
                  <button
                    aria-label={`删除文件夹 ${folder.name}`}
                    className="ml-auto hidden size-8 shrink-0 items-center justify-center rounded text-subtle transition-colors group-hover:flex hover:text-muted"
                    onClick={(event) => {
                      event.stopPropagation()
                      removeFolder(folder.id)
                      clearFolderAssignments(folder.id)
                      if (activeFolderId === folder.id) setActiveFolderId(null)
                    }}
                    type="button"
                  >
                    <Trash2 size={16} strokeWidth={1.5} />
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      ) : null}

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
