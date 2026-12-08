import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface PhotoState {
  /** photoId -> folderId 的归属关系；后续由存储层的真实字段替代 */
  folderAssignments: Record<string, string>
  assignPhotoToFolder: (photoId: string, folderId: string) => void
  clearFolderAssignments: (folderId: string) => void
}

/** 图片与文件夹的归属关系，持久化在 localStorage，供拖拽移动使用 */
export const usePhotoStore = create<PhotoState>()(
  persist(
    (set) => ({
      folderAssignments: {},
      assignPhotoToFolder: (photoId, folderId) =>
        set((state) => ({
          folderAssignments: { ...state.folderAssignments, [photoId]: folderId },
        })),
      clearFolderAssignments: (folderId) =>
        set((state) => ({
          folderAssignments: Object.fromEntries(
            Object.entries(state.folderAssignments).filter(
              ([, assignedFolderId]) => assignedFolderId !== folderId,
            ),
          ),
        })),
    }),
    { name: 'album-photo-folders' },
  ),
)
