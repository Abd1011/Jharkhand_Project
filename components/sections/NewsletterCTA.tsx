'use client'

import { useState } from 'react'
import { useTranslations } from 'next-intl'
import { Mail, Send, CheckCircle, Users, MapPin, Calendar } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const benefits = [
  {
    icon: MapPin,
    titleKey: 'exclusiveDestinations',
    descriptionKey: 'exclusiveDestinationsDesc'
  },
  {
    icon: Calendar,
    titleKey: 'earlyAccess',
    descriptionKey: 'earlyAccessDesc'
  },
  {
    icon: Users,
    titleKey: 'communityUpdates',
    descriptionKey: 'communityUpdatesDesc'
  }
]

export function NewsletterCTA() {
  const t = useTranslations('newsletter')
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')

    try {
      const res = await fetch('/api/newsletter/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      const data = await res.json().catch(() => ({}))

      if (!res.ok) {
        setError(data.error || 'Could not subscribe. Please try again.')
        return
      }

      setIsSubscribed(true)
      setEmail('')
    } catch {
      setError('Network error. Please check your connection and try again.')
    } finally {
      setIsLoading(false)
    }
  }

  if (isSubscribed) {
    return (
      <section className="relative overflow-hidden section-padding bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-600">
        <div className="absolute inset-0 hero-pattern opacity-20" />
        <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
        <div className="relative container-custom">
          <div className="max-w-2xl mx-auto text-center text-white">
            <div className="w-20 h-20 mx-auto mb-6 bg-white/15 ring-1 ring-white/30 backdrop-blur-md rounded-full flex items-center justify-center shadow-lift">
              <CheckCircle className="h-9 w-9" />
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4 text-white">
              {t('welcome')}
            </h2>
            <p className="text-xl text-white/90 mb-8">
              {t('thankYou')}
            </p>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white/70 bg-white text-primary-700 hover:bg-beige-50 hover:text-primary-800"
              onClick={() => setIsSubscribed(false)}
            >
              {t('subscribeAnother')}
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative overflow-hidden section-padding bg-gradient-to-br from-primary-700 via-primary-600 to-secondary-600">
      <div className="absolute inset-0 hero-pattern opacity-20" />
      <div className="absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
      <div className="absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-secondary-400/25 blur-3xl" />
      <div className="relative container-custom">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="text-white">
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-white">
                {t('title')}
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                {t('subtitle')}
              </p>

              {/* Benefits */}
              <div className="space-y-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div 
                    key={benefit.titleKey}
                    className="flex items-start space-x-3 animate-fade-in"
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="w-9 h-9 bg-white/15 ring-1 ring-white/25 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <benefit.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-1 text-white">{t(benefit.titleKey)}</h3>
                      <p className="text-white/80 text-sm">{t(benefit.descriptionKey)}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Highlights */}
              <div className="flex flex-wrap gap-3">
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white/90 backdrop-blur-sm">
                  {t('weekly')}
                </span>
                <span className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm text-white/90 backdrop-blur-sm">
                  100% {t('free')}
                </span>
              </div>
            </div>

            {/* Newsletter Form */}
            <div className="rounded-3xl border border-white/20 bg-white/10 p-8 shadow-lift backdrop-blur-md">
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 bg-white/15 ring-1 ring-white/25 rounded-full flex items-center justify-center">
                  <Mail className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">
                  {t('joinNewsletter')}
                </h3>
                <p className="text-white/80">
                  {t('getExclusive')}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <p className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-xl p-3">
                    {error}
                  </p>
                )}
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full px-5 py-3.5 rounded-xl border border-white/25 bg-white/10 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/70 focus:border-transparent transition-shadow"
                  />
                </div>
                
                <Button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-white text-primary-700 hover:bg-beige-50 hover:text-primary-800 shadow-lift py-3.5 group"
                >
                  {isLoading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-4 h-4 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
                      <span>{t('subscribing')}</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      <span>{t('subscribeNow')}</span>
                    </div>
                  )}
                </Button>
              </form>

              <p className="text-xs text-white/60 text-center mt-4">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
