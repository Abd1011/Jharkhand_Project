import type { Metadata } from 'next'
import { Inter, Merriweather, Playfair_Display } from 'next/font/google'
import { NextIntlClientProvider } from 'next-intl'
import { getMessages, unstable_setRequestLocale } from 'next-intl/server'
import '../globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { Toaster } from 'react-hot-toast'
import { ErrorBoundary } from '@/components/ui/ErrorBoundary'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
  variable: '--font-inter',
  fallback: ['system-ui', 'arial'],
})

const merriweather = Merriweather({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  display: 'swap',
  variable: '--font-merriweather',
  fallback: ['Georgia', 'serif'],
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
  fallback: ['Georgia', 'serif'],
})

const locales = ['en', 'hi']

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'Jharkhand Tourism - Discover Nature, Culture & Heritage',
  description: 'Explore Jharkhand\'s pristine natural beauty, rich tribal culture, and authentic experiences. Plan your eco-tourism journey with local artisans and sustainable homestays.',
  keywords: 'Jharkhand tourism, eco-tourism, tribal culture, natural sites, homestays, local artisans, sustainable tourism',
  authors: [{ name: 'Jharkhand Tourism Board' }],
  openGraph: {
    title: 'Jharkhand Tourism - Discover Nature, Culture & Heritage',
    description: 'Explore Jharkhand\'s pristine natural beauty, rich tribal culture, and authentic experiences.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jharkhand Tourism - Discover Nature, Culture & Heritage',
    description: 'Explore Jharkhand\'s pristine natural beauty, rich tribal culture, and authentic experiences.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

interface LocaleLayoutProps {
  children: React.ReactNode
  params: {
    locale: string
  }
}

export default async function LocaleLayout({
  children,
  params: { locale }
}: LocaleLayoutProps) {
  // Enable static rendering for this locale
  unstable_setRequestLocale(locale)

  const messages = await getMessages()

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(t==='system'&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d){document.documentElement.classList.add('dark')}}catch(e){}})();`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${merriweather.variable} ${playfair.variable} font-sans`}>
        <NextIntlClientProvider messages={messages}>
          <ErrorBoundary>
            <div className="min-h-screen flex flex-col">
              <Header />
              <main className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: '#363636',
                  color: '#fff',
                },
              }}
            />
          </ErrorBoundary>
        </NextIntlClientProvider>
      </body>
    </html>
  )
}
