import { useTranslations, useLocale } from 'next-intl'
import Link from '@/components/ui/Link'
import { Logo } from '@/components/ui/Logo'
import { 
  MapPin, 
  Phone, 
  Mail, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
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
    { key: 'footer.localGuides', href: '/guides' },
    { key: 'footer.accommodation', href: '/accommodation' },
    { key: 'footer.transportation', href: '/transport' },
  ],
  support: [
    { key: 'footer.helpCenter', href: '/help' },
    { key: 'footer.safetyGuidelines', href: '/safety' },
    { key: 'footer.termsOfService', href: '/terms' },
    { key: 'footer.privacyPolicy', href: '/privacy' },
  ],
  connect: [
    { key: 'footer.aboutUs', href: '/about' },
    { key: 'navigation.contact', href: '/contact' },
    { key: 'footer.pressKit', href: '/press' },
    { key: 'footer.careers', href: '/careers' },
  ],
}

const socialLinks = [
  { name: 'Facebook', href: '#', icon: Facebook },
  { name: 'Twitter', href: '#', icon: Twitter },
  { name: 'Instagram', href: '#', icon: Instagram },
  { name: 'YouTube', href: '#', icon: Youtube },
]

export function Footer() {
  const t = useTranslations()
  const locale = useLocale()

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Main Footer Content */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <Logo className="h-8 w-8" />
              <span className="text-2xl font-bold">Jharkhand Tourism</span>
            </Link>
            <p className="text-neutral-300 mb-6 max-w-md">
              Discover the pristine beauty of Jharkhand through sustainable eco-tourism. 
              Experience authentic tribal culture, breathtaking natural landscapes, and 
              unforgettable adventures.
            </p>
            <div className="flex items-center space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-2 rounded-lg bg-neutral-800 hover:bg-primary-600 transition-colors duration-200"
                  aria-label={social.name}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.explore')}</h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.key}>
                  <Link 
                    href={link.href}
                    className="text-neutral-300 hover:text-white transition-colors duration-200"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Plan Your Trip */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.planTrip')}</h3>
            <ul className="space-y-3">
              {footerLinks.plan.map((link) => (
                <li key={link.key}>
                  <Link 
                    href={link.href}
                    className="text-neutral-300 hover:text-white transition-colors duration-200"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{t('footer.support')}</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.key}>
                  <Link 
                    href={link.href}
                    className="text-neutral-300 hover:text-white transition-colors duration-200"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-3">
              <MapPin className="h-5 w-5 text-primary-400" />
              <div>
                <p className="text-sm text-neutral-400">{t('common.address')}</p>
                <p className="text-white">Ranchi, Jharkhand, India</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Phone className="h-5 w-5 text-primary-400" />
              <div>
                <p className="text-sm text-neutral-400">{t('common.phone')}</p>
                <p className="text-white">+91 123 456 7890</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="h-5 w-5 text-primary-400" />
              <div>
                <p className="text-sm text-neutral-400">{t('common.email')}</p>
                <p className="text-white">info@jharkhandtourism.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-neutral-400">
              <p>&copy; 2024 Jharkhand Tourism Board. All rights reserved.</p>
              <div className="flex items-center space-x-2">
                <Globe className="h-4 w-4" />
                <span>{locale === 'hi' ? 'हिन्दी' : 'English'}</span>
              </div>
            </div>
            <div className="flex items-center space-x-6 text-sm">
              <Link href="/terms" className="text-neutral-400 hover:text-white transition-colors duration-200">
                {t('common.terms')}
              </Link>
              <Link href="/privacy" className="text-neutral-400 hover:text-white transition-colors duration-200">
                {t('common.privacy')}
              </Link>
              <Link href="/cookies" className="text-neutral-400 hover:text-white transition-colors duration-200">
                {t('common.cookies')}
              </Link>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-sm text-neutral-500">{t('footer.madeWithLove')}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
