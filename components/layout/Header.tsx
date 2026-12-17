'use client'

import { useState, useEffect } from 'react'
import Link from '@/components/ui/Link'
import { usePathname } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { Menu, X, MapPin, Calendar, Users, BookOpen, Phone } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { SearchBar } from '@/components/ui/SearchBar'
import { ThemeToggle } from '@/components/ui/ThemeToggle'

const navigation = [
  { key: 'home', href: '/', icon: null },
  { key: 'explore', href: '/explore', icon: MapPin },
  { key: 'destinations', href: '/destinations', icon: null },
  { key: 'itineraries', href: '/itineraries', icon: Calendar },
  { key: 'artisans', href: '/artisans', icon: Users },
  { key: 'blog', href: '/blog', icon: BookOpen },
  { key: 'contact', href: '/contact', icon: Phone },
]

export function Header() {
  const t = useTranslations('navigation')
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const rawPathname = usePathname()
  // Remove the locale prefix so the active link works in every language
  const pathname = rawPathname.replace(/^\/(en|hi)(?=\/|$)/, '').replace(/\/$/, '') || '/'

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-xl border-neutral-200/80 shadow-soft'
          : 'bg-white/75 backdrop-blur-xl border-white/40'
      }`}
    >
      <div className="container-custom px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="group flex shrink-0 items-center space-x-2.5">
            <span className="flex h-9 w-9 xl:h-10 xl:w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-50 to-beige-50 ring-1 ring-primary-100 transition-transform duration-300 group-hover:scale-105">
              <Logo className="h-6 w-6 xl:h-8 xl:w-8" />
            </span>
            <span className="whitespace-nowrap font-display text-lg xl:text-xl 2xl:text-2xl font-bold tracking-tight text-primary-800">
              Jharkhand <span className="text-secondary-600">Tourism</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-0.5">
            {navigation.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={`relative flex items-center space-x-1.5 px-2.5 2xl:px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'text-primary-700 bg-primary-50 shadow-inner'
                      : 'text-neutral-600 hover:text-primary-700 hover:bg-neutral-100/80'
                  }`}
                >
                  {item.icon && <item.icon className="hidden 2xl:block h-4 w-4" />}
                  <span>{t(item.key)}</span>
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-secondary-500" />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden xl:flex items-center space-x-2 shrink-0">
            <SearchBar className="w-36 2xl:w-52" placeholder="Search..." />
            <ThemeToggle />
            <LanguageToggle />
            <Link href="/bookings" className="btn-primary whitespace-nowrap px-4 py-2 text-sm">
              {t('bookNow')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            className="xl:hidden p-2.5 rounded-full text-neutral-700 hover:text-primary-700 hover:bg-primary-50 transition-colors"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="xl:hidden border-t border-neutral-200/80">
            <div className="px-1 py-4 space-y-1.5">
              <SearchBar className="mb-4" />
              {navigation.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center space-x-2 px-4 py-3 rounded-2xl text-base font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-primary-700 bg-primary-50'
                        : 'text-neutral-700 hover:text-primary-700 hover:bg-neutral-100/80'
                    }`}
                  >
                    {item.icon && <item.icon className="h-5 w-5" />}
                    <span>{t(item.key)}</span>
                  </Link>
                )
              })}
              <div className="pt-4 mt-2 border-t border-neutral-200/80">
                <div className="flex items-center justify-between gap-3 px-1">
                  <div className="flex items-center gap-3">
                    <ThemeToggle align="left" />
                    <LanguageToggle />
                  </div>
                  <Link href="/bookings" onClick={() => setIsOpen(false)} className="btn-primary px-5 py-2.5">
                    {t('bookNow')}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
