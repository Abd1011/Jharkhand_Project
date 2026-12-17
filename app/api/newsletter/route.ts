import { NextResponse } from 'next/server'
import { insertIgnoreDuplicate, isDatabaseConfigured } from '@/lib/supabase'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'

const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000 // 10 minutes
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  const limit = checkRateLimit(`newsletter:${getClientIp(request)}`, RATE_LIMIT, RATE_WINDOW_MS)
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    )
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'Newsletter signup is not configured yet.' }, { status: 503 })
  }

  let body: { email?: unknown }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase().slice(0, 200) : ''

  if (!email || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  try {
    await insertIgnoreDuplicate('subscribers', { email }, 'email')
    return NextResponse.json({ ok: true }, { status: 201 })
  } catch (error) {
    console.error('Failed to save subscriber:', error)
    return NextResponse.json({ error: 'Could not save your email. Please try again.' }, { status: 500 })
  }
}
