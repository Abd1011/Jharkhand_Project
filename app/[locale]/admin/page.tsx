import { unstable_setRequestLocale } from 'next-intl/server'
import { AdminDashboard } from '@/components/pages/AdminDashboard'

export default function AdminPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale)

  return (
    <div className="min-h-screen pt-16 lg:pt-20 bg-neutral-50">
      <div className="container-custom py-8">
        <AdminDashboard />
      </div>
    </div>
  )
}
