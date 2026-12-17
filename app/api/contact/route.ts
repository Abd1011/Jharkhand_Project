import { NextResponse } from 'next/server'
import { insertRow, isDatabaseConfigured } from '@/lib/supabase'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'

const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000 // 10 minutes

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function text(value: unknown, max = 500): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function POST(request: Request) {
  const limit = checkRateLimit(`contact:${getClientIp(request)}`, RATE_LIMIT, RATE_WINDOW_MS)
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many messages. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    )
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'Message service is not configured yet.' }, { status: 503 })
  }

  let body: Record<string, any>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const name = text(body.name, 150)
  const email = text(body.email, 200)
  const phone = text(body.phone, 40)
  const inquiryType = text(body.inquiryType, 100)
  const subject = text(body.subject, 200)
  const message = text(body.message, 5000)

  if (!name || !email || !inquiryType || !subject || !message) {
    return NextResponse.json({ error: 'Please fill in all required fields.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  try {
    const saved = await insertRow<{ id: string }>('messages', {
      name,
      email,
      phone: phone || null,
      inquiry_type: inquiryType,
      subject,
      message,
      travel_dates: text(body.travelDates, 100) || null,
      group_size: text(body.groupSize, 50) || null,
      budget: text(body.budget, 50) || null,
      preferred_contact: text(body.preferredContact, 20) || 'email',
    })

    return NextResponse.json({ id: saved.id }, { status: 201 })
  } catch (error) {
    console.error('Failed to save message:', error)
    return NextResponse.json({ error: 'Could not send your message. Please try again.' }, { status: 500 })
  }
}
