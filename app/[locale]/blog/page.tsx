import { unstable_setRequestLocale } from 'next-intl/server'
import { LatestStories } from '@/components/sections/LatestStories'

export default function BlogPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale)

  return (
    <div className="min-h-screen">
      <LatestStories />
    </div>
  )
}
