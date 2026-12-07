import { Star } from 'lucide-react'

import { formatDate, formatFileSize } from '@/utils'

import { usePhotoPalette } from '../hooks/usePhotoPalette'
import type { PhotoView } from '../sample-photos'

interface PhotoDetailPanelProps {
  photo: PhotoView | null
}

const STAR_COUNT = 5
const FILMSTRIP_DOTS = 7

/** 图片详情面板：预览、缩略图条、基本信息、导出 */
export default function PhotoDetailPanel({ photo }: PhotoDetailPanelProps) {
  const palette = usePhotoPalette(photo?.src ?? null, FILMSTRIP_DOTS)

  return (
    <aside className="w-[200px] shrink-0 border-l border-panel bg-white px-3 pt-3 pb-4">
      {photo ? (
        <>
          <img
            alt={photo.name}
            className="h-[158px] w-full rounded object-cover"
            src={photo.src}
          />

          <div
            aria-label="图片主色"
            className="mx-auto mt-2 flex h-7 w-[148px] items-center justify-center gap-1 rounded-full bg-strip px-1.5"
          >
            {Array.from({ length: FILMSTRIP_DOTS }, (_, index) => {
              const color = palette[index] ?? '#ffffff'
              return (
                <span
                  className="size-4 rounded-full"
                  key={index}
                  style={{ backgroundColor: color }}
                  title={palette[index]}
                />
              )
            })}
          </div>

          <section className="mt-5">
            <h2 className="text-xs text-muted">基本信息</h2>
            <dl className="mt-4 grid grid-cols-[48px_1fr] gap-x-6 gap-y-3 text-xs text-muted">
              <dt>评分</dt>
              <dd className="flex items-center text-muted">
                {Array.from({ length: STAR_COUNT }, (_, index) => (
                  <Star
                    className={index < photo.rating ? 'fill-current' : undefined}
                    key={index}
                    size={12}
                    strokeWidth={1.5}
                  />
                ))}
              </dd>

              <dt>尺寸</dt>
              <dd>
                {photo.width} × {photo.height}
              </dd>

              <dt>文件大小</dt>
              <dd>{formatFileSize(photo.size)}</dd>

              <dt>格式</dt>
              <dd>{photo.mimeType.split('/')[1]?.toUpperCase() ?? '未知'}</dd>

              <dt>添加日期</dt>
              <dd>{formatDate(photo.importedAt)}</dd>

              <dt>创建日期</dt>
              <dd>{formatDate(photo.createdAt)}</dd>
            </dl>
          </section>

          <a
            className="mt-5 flex h-9 items-center justify-center rounded bg-panel text-xs text-muted transition-colors hover:bg-black/[0.04]"
            download={photo.fileName}
            href={photo.src}
          >
            导出
          </a>
        </>
      ) : (
        <p className="text-xs text-subtle">未选择图片</p>
      )}
    </aside>
  )
}
