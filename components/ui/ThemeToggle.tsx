'use client'

import { useEffect, useState } from 'react'
import { Moon, Sun, Monitor, Check } from 'lucide-react'
import { useTranslations } from 'next-intl'

type ThemeMode = 'light' | 'dark' | 'system'

const MODES: ThemeMode[] = ['light', 'dark', 'system']

function isThemeMode(value: string | null): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system'
}

function applyTheme(mode: ThemeMode) {
  const prefersDark =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  const shouldBeDark = mode === 'dark' || (mode === 'system' && prefersDark)
  document.documentElement.classList.toggle('dark', shouldBeDark)
}

export function ThemeToggle({
  className = '',
  align = 'right',
}: {
  className?: string
  align?: 'left' | 'right'
}) {
  const t = useTranslations('common')
  const [isOpen, setIsOpen] = useState(false)
  const [mode, setMode] = useState<ThemeMode>('light')

  useEffect(() => {
    let saved: string | null = null
    try {
      saved = window.localStorage.getItem('theme')
    } catch {
      saved = null
    }
    const initial: ThemeMode = isThemeMode(saved) ? saved : 'light'
    setMode(initial)
    applyTheme(initial)

    // Follow device changes while "System" is selected
    const media = window.matchMedia('(prefers-color-scheme: dark)')
    const handleChange = () => {
      let current: string | null = null
      try {
        current = window.localStorage.getItem('theme')
      } catch {
        current = null
      }
      if (current === 'system') applyTheme('system')
    }
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  const chooseMode = (next: ThemeMode) => {
    setMode(next)
    setIsOpen(false)
    applyTheme(next)
    try {
      window.localStorage.setItem('theme', next)
    } catch {
      // Browser may block storage; the theme still changes for this page
    }
  }

  const icons = {
    light: Sun,
    dark: Moon,
    system: Monitor,
  }
  const labels = {
    light: t('themeLight'),
    dark: t('themeDark'),
    system: t('themeSystem'),
  }
  const CurrentIcon = icons[mode]

  return (
    <div className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={t('theme')}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        title={`${t('theme')}: ${labels[mode]}`}
        className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white/70 text-neutral-700 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary-300 hover:text-primary-700 hover:shadow-soft"
      >
        <CurrentIcon className="h-[18px] w-[18px]" />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div
            role="menu"
            className={`absolute top-full z-50 mt-2 w-44 rounded-2xl border border-neutral-200 bg-white p-1.5 shadow-lift ${
              align === 'left' ? 'left-0' : 'right-0'
            }`}
          >
            {MODES.map((item) => {
              const Icon = icons[item]
              const isActive = mode === item
              return (
                <button
                  key={item}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isActive}
                  onClick={() => chooseMode(item)}
                  className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm text-left transition-colors duration-200 ${
                    isActive
                      ? 'bg-primary-50 font-medium text-primary-700'
                      : 'text-neutral-700 hover:bg-neutral-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{labels[item]}</span>
                  {isActive && <Check className="ml-auto h-4 w-4 text-primary-600" />}
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
