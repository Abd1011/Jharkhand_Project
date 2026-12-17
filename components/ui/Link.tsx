'use client'

import NextLink, { type LinkProps } from 'next/link'
import { useLocale } from 'next-intl'
import type { AnchorHTMLAttributes } from 'react'

type Props = LinkProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof LinkProps>

/**
 * Adds the current locale prefix to internal links so users stay in
 * the language they selected. External links, hash links and mailto
 * links are left unchanged.
 */
function localizeHref(href: LinkProps['href'], locale: string): LinkProps['href'] {
  if (typeof href === 'string') {
    if (!href.startsWith('/')) return href
    if (href === '/' || href === '') return `/${locale}`
    if (href === `/${locale}` || href.startsWith(`/${locale}/`)) return href
    return `/${locale}${href}`
  }

  const pathname = href.pathname ?? '/'
  if (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)) return href
  const localizedPath = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`
  return { ...href, pathname: localizedPath }
}

export default function Link({ href, ...props }: Props) {
  const locale = useLocale()

  return <NextLink href={localizeHref(href, locale)} {...props} />
}
