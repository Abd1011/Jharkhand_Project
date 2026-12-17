import { useTranslations, useLocale } from 'next-intl'
import Link from '@/components/ui/Link'
import { Logo } from '@/components/ui/Logo'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Globe
} from 'lucide-react'

const footerLinks = {
  explore: [
    { key: 'footer.naturalSites', href: '/destinations?category=natural' },
    { key: 'footer.culturalHeritage', href: '/destinations?category=cultural' },
    { key: 'footer.adventureSports', href: '/destinations?category=adventure' },
    { key: 'footer.wildlifeSanctuaries', href: '/destinations?category=wildlife' },
  ],
  plan: [
    { key: 'footer.tripPlanner', href: '/itineraries' },
    { key: 'footer.localGuides', href: '/artisans' },
    { key: 'footer.accommodation', href: '/contact' },
    { key: 'footer.transportation', href: '/contact' },
  ],
  support: [
    { key: 'footer.helpCenter', href: '/contact' },
    { key: 'footer.safetyGuidelines', href: '/about' },
  ],
  connect: [
    { key: 'footer.aboutUs', href: '/about' },
    { key: 'navigation.contact', href: '/contact' },
  ],
}

export function Footer() {
  const t = useTranslations()
  const locale = useLocale()

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-primary-900 to-neutral-900 text-white">
      {/* Decorative warm glow + pattern */}
      <div className="pointer-events-none absolute inset-0 hero-pattern opacity-[0.12]" />
      <div className="pointer-events-none absolute -top-24 left-1/4 h-64 w-64 rounded-full bg-secondary-500/20 blur-3xl" />
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-secondary-500 to-primary-500" />

      {/* Main Footer Content */}
      <div className="relative container-custom section-padding px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center space-x-2.5 mb-6 group">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15 transition-transform duration-300 group-hover:scale-105">
                <Logo className="h-7 w-7 text-primary-200" />
              </span>
              <span className="font-display text-2xl font-bold tracking-tight">
                Jharkhand <span className="text-secondary-300">Tourism</span>
              </span>
            </Link>
            <p className="text-neutral-300/90 mb-7 max-w-md leading-relaxed">
              Discover the pristine beauty of Jharkhand through sustainable eco-tourism. 
              Experience authentic tribal culture, breathtaking natural landscapes, and 
              unforgettable adventures.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-base font-display font-semibold tracking-wide text-white mb-5">
              {t('footer.explore')}
            </h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.key}>
                  <Link 
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-neutral-300/85 hover:text-beige-50 transition-colors duration-200"
                  >
                    <span className="h-1 w-1 rounded-full bg-secondary-400/0 transition-colors group-hover:bg-secondary-400" />
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plan Your Trip */}
          <div>
            <h3 className="text-base font-display font-semibold tracking-wide text-white mb-5">
              {t('footer.planTrip')}
            </h3>
            <ul className="space-y-3">
              {footerLinks.plan.map((link) => (
                <li key={link.key}>
                  <Link 
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-neutral-300/85 hover:text-beige-50 transition-colors duration-200"
                  >
                    <span className="h-1 w-1 rounded-full bg-secondary-400/0 transition-colors group-hover:bg-secondary-400" />
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-base font-display font-semibold tracking-wide text-white mb-5">
              {t('footer.support')}
            </h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.key}>
                  <Link 
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-neutral-300/85 hover:text-beige-50 transition-colors duration-200"
                  >
                    <span className="h-1 w-1 rounded-full bg-secondary-400/0 transition-colors group-hover:bg-secondary-400" />
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-14 pt-8 border-t border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-4 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/25 text-primary-200">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">{t('common.address')}</p>
                <p className="text-white text-sm font-medium">Ranchi, Jharkhand, India</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/25 text-primary-200">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">{t('common.phone')}</p>
                <p className="text-white text-sm font-medium">+91 123 456 7890</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 rounded-2xl bg-white/5 px-4 py-3 ring-1 ring-white/10">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500/25 text-primary-200">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider text-neutral-400">{t('common.email')}</p>
                <p className="text-white text-sm font-medium">info@jharkhandtourism.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative border-t border-white/10 bg-black/20">
        <div className="container-custom px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-neutral-400">
              <p>&copy; 2024 Jharkhand Tourism Board. All rights reserved.</p>
              <div className="flex items-center space-x-1.5 rounded-full bg-white/5 px-3 py-1 text-xs ring-1 ring-white/10">
                <Globe className="h-3.5 w-3.5" />
                <span>{locale === 'hi' ? 'हिन्दी' : 'English'}</span>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/about" className="text-neutral-400 hover:text-beige-50 transition-colors duration-200">
                {t('footer.aboutUs')}
              </Link>
              <Link href="/contact" className="text-neutral-400 hover:text-beige-50 transition-colors duration-200">
                {t('navigation.contact')}
              </Link>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-xs text-neutral-500">{t('footer.madeWithLove')}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
