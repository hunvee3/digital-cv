import { cvFiles, type Copy, type Lang } from '../content'

export function CvDownload({
  t,
  lang,
  className,
}: {
  t: Copy
  lang: Lang
  className?: string
}) {
  const file = cvFiles[lang]
  return (
    <a
      className={className ?? 'btn btn-ghost'}
      href={`${import.meta.env.BASE_URL}${file.href}`}
      download={file.filename}
    >
      {t.cvDownload}
    </a>
  )
}
