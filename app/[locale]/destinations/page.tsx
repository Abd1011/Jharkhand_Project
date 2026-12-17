import { unstable_setRequestLocale } from 'next-intl/server'
import { FeaturedDestinations } from '@/components/sections/FeaturedDestinations'

export default function DestinationsPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale)

  return (
    <div className="min-h-screen">
      <FeaturedDestinations />
    </div>
  )
}
