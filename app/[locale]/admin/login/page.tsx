import { unstable_setRequestLocale } from 'next-intl/server'
import { AdminLoginForm } from '@/components/pages/AdminLoginForm'

export default function AdminLoginPage({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale)

  return (
    <div className="min-h-screen pt-16 lg:pt-20 bg-neutral-50">
      <div className="container-custom px-4 sm:px-6 lg:px-8 py-16">
        <AdminLoginForm locale={locale} />
      </div>
    </div>
  )
}
