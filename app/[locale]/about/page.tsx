import { unstable_setRequestLocale } from 'next-intl/server'
import { AboutHero } from '@/components/pages/AboutHero'
import { MissionVision } from '@/components/pages/MissionVision'
import { TeamSection } from '@/components/pages/TeamSection'
import { StatsSection } from '@/components/pages/StatsSection'

export default function AboutPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale)

  return (
    <div className="min-h-screen pt-16 lg:pt-20">
      <AboutHero />
      <MissionVision />
      <StatsSection />
      <TeamSection />
    </div>
  )
}
