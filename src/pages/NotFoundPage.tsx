import { Link } from 'react-router-dom'

import { ROUTES } from '@/routes/paths'

/** 404 页面 */
export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3">
      <h1 className="text-lg">页面不存在</h1>
      <Link className="text-sm underline" to={ROUTES.library}>
        返回图片库
      </Link>
    </div>
  )
}
