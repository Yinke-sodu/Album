import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import { createId } from '@/utils'

export const DEFAULT_FOLDER_NAME = '新建文件夹'

export interface FolderItem {
  id: string
  name: string
}

interface FolderState {
  folders: FolderItem[]
  createFolder: (name?: string) => string
  renameFolder: (folderId: string, name: string) => void
  removeFolder: (folderId: string) => void
}

/** 文件夹列表：当前持久化在 localStorage，后续切换为 Dexie / NAS 存储 */
export const useFolderStore = create<FolderState>()(
  persist(
    (set) => ({
      folders: [],
      createFolder: (name = DEFAULT_FOLDER_NAME) => {
        const id = createId()
        set((state) => ({ folders: [...state.folders, { id, name }] }))
        return id
      },
      renameFolder: (folderId, name) =>
        set((state) => ({
          folders: state.folders.map((folder) =>
            folder.id === folderId ? { ...folder, name } : folder,
          ),
        })),
      removeFolder: (folderId) =>
        set((state) => ({
          folders: state.folders.filter((folder) => folder.id !== folderId),
        })),
    }),
    { name: 'album-folders' },
  ),
)
