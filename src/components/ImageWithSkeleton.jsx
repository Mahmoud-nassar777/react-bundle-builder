import { useState } from 'react'
import clsx from 'clsx'

const ImageWithSkeleton = ({
  src,
  alt,
  className,
  skeletonClassName,
  wrapperClassName,
}) => {
  const [loaded, setLoaded] = useState(!src)
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div
        className={clsx(
          'image-skeleton rounded-md bg-[var(--bg-section)]',
          skeletonClassName
        )}
        aria-hidden="true"
      />
    )
  }

  return (
    <div className={clsx('relative', wrapperClassName)}>
      {!loaded && (
        <div
          className={clsx(
            'image-skeleton absolute inset-0 rounded-md',
            skeletonClassName
          )}
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={clsx(
          className,
          'transition-opacity duration-300',
          loaded ? 'opacity-100' : 'opacity-0'
        )}
      />
    </div>
  )
}

export default ImageWithSkeleton
