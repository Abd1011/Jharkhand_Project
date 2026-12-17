import createMiddleware from 'next-intl/middleware'
import { NextRequest, NextResponse } from 'next/server'
import { ADMIN_COOKIE, getAdminSecret, verifySessionToken } from './lib/adminAuth'

const intlMiddleware = createMiddleware({
  // A list of all locales that are supported
  locales: ['en', 'hi'],

  // Used when no locale matches
  defaultLocale: 'en'
})

export default async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const adminMatch = pathname.match(/^\/(en|hi)\/admin(\/.*)?$/)

  if (adminMatch) {
    const locale = adminMatch[1]
    const rest = adminMatch[2] || ''
    const isLoginPage = rest === '/login' || rest === '/login/'
    const token = request.cookies.get(ADMIN_COOKIE)?.value
    const signedIn = await verifySessionToken(token, getAdminSecret())

    if (!signedIn && !isLoginPage) {
      const url = request.nextUrl.clone()
      url.pathname = `/${locale}/admin/login/`
      url.search = ''
      return NextResponse.redirect(url)
    }

    if (signedIn && isLoginPage) {
      const url = request.nextUrl.clone()
      url.pathname = `/${locale}/admin/`
      url.search = ''
      return NextResponse.redirect(url)
    }
  }

  return intlMiddleware(request)
}

export const config = {
  // Match only internationalized pathnames
  matcher: ['/', '/(hi|en)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']
}
