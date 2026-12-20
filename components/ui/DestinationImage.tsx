import Image from 'next/image'
import { ImageOff } from 'lucide-react'

type DestinationImageProps = {
  src?: string
  alt: string
  category?: string
  className?: string
  priority?: boolean
  sizes?: string
}

// Shows a real destination photo, or a plain placeholder when there is no real photo.
export function DestinationImage({
  src,
  alt,
  category,
  className = 'object-cover',
  priority = false,
  sizes,
}: DestinationImageProps) {
  if (!src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-100 via-neutral-100 to-secondary-100 text-primary-700 ${
          className.includes('rounded-l-lg') ? 'rounded-l-lg' : ''
        }`}
      >
        <ImageOff className="h-7 w-7 opacity-60" aria-hidden="true" />
        {category ? (
          <span className="px-2 text-center text-xs font-medium uppercase tracking-wide opacity-80">
            {category}
          </span>
        ) : null}
      </div>
    )
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
    />
  )
}
