import { getRequestConfig } from 'next-intl/server'
import { notFound } from 'next/navigation'

// Can be imported from a shared config
const locales = ['en', 'hi']

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale

  // Validate that the incoming locale is valid
  if (requested && !locales.includes(requested)) notFound()

  // Fall back to English when a request has no locale yet (for example, loading UI)
  const activeLocale = requested && locales.includes(requested) ? requested : locales[0]

  return {
    locale: activeLocale,
    messages: (await import(`../messages/${activeLocale}.json`)).default
  }
})
