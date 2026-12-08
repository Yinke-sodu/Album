/** 路由路径集中管理，禁止在页面里硬编码路径字符串 */
export const ROUTES = {
  root: '/',
  library: '/library',
  recent: '/recent',
  folders: '/folders',
  favorites: '/favorites',
  tags: '/tags',
  search: '/search',
} as const

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES]
