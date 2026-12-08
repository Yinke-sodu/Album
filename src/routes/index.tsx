import { Navigate, createBrowserRouter } from 'react-router-dom'

import RootLayout from '@/layouts/RootLayout'
import FavoritesPage from '@/pages/FavoritesPage'
import FoldersPage from '@/pages/FoldersPage'
import LibraryPage from '@/pages/LibraryPage'
import NotFoundPage from '@/pages/NotFoundPage'
import SearchPage from '@/pages/SearchPage'
import TagsPage from '@/pages/TagsPage'

import { ROUTES } from './paths'

/**
 * 路由配置。
 * 页面组件只做组合，业务逻辑下沉到 features，数据访问下沉到 services。
 */
export const router = createBrowserRouter([
  {
    path: ROUTES.root,
    element: <RootLayout />,
    children: [
      { index: true, element: <Navigate to={ROUTES.library} replace /> },
      { path: ROUTES.library, element: <LibraryPage /> },
      { path: ROUTES.recent, element: <LibraryPage mode="recent" /> },
      { path: ROUTES.folders, element: <FoldersPage /> },
      { path: ROUTES.favorites, element: <FavoritesPage /> },
      { path: ROUTES.tags, element: <TagsPage /> },
      { path: ROUTES.search, element: <SearchPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
