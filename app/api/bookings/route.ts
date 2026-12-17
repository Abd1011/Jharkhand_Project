import { NextResponse } from 'next/server'
import { insertRow, isDatabaseConfigured } from '@/lib/supabase'
import { checkRateLimit, getClientIp } from '@/lib/rateLimit'

const RATE_LIMIT = 5
const RATE_WINDOW_MS = 10 * 60 * 1000 // 10 minutes

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/

function text(value: unknown, max = 500): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

export async function POST(request: Request) {
  const limit = checkRateLimit(`bookings:${getClientIp(request)}`, RATE_LIMIT, RATE_WINDOW_MS)
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many booking requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } }
    )
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: 'Booking service is not configured yet.' }, { status: 503 })
  }

  let body: Record<string, any>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 })
  }

  const firstName = text(body.firstName, 100)
  const lastName = text(body.lastName, 100)
  const email = text(body.email, 200)
  const phone = text(body.phone, 40)
  const nationality = text(body.nationality, 100)
  const selectedPackage = text(body.selectedPackage, 100)
  const accommodationType = text(body.accommodationType, 100)
  const startDate = text(body?.travelDates?.start, 20)
  const endDate = text(body?.travelDates?.end, 20)
  const groupSize = Number(body.groupSize)
  const specialRequirements = text(body.specialRequirements, 2000)
  const preferredContact = text(body.preferredContact, 20) || 'email'

  if (!firstName || !lastName || !email || !phone || !nationality) {
    return NextResponse.json({ error: 'Please fill in all personal information fields.' }, { status: 400 })
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }
  if (!selectedPackage) {
    return NextResponse.json({ error: 'Please select a tour package.' }, { status: 400 })
  }
  if (!DATE_RE.test(startDate) || !DATE_RE.test(endDate)) {
    return NextResponse.json({ error: 'Please select valid travel dates.' }, { status: 400 })
  }
  if (new Date(endDate) < new Date(startDate)) {
    return NextResponse.json({ error: 'End date must be on or after the start date.' }, { status: 400 })
  }
  if (!Number.isInteger(groupSize) || groupSize < 1 || groupSize > 20) {
    return NextResponse.json({ error: 'Group size must be between 1 and 20.' }, { status: 400 })
  }

  try {
    const booking = await insertRow<{ id: string }>('bookings', {
      first_name: firstName,
      last_name: lastName,
      email,
      phone,
      nationality,
      package: selectedPackage,
      accommodation: accommodationType || null,
      start_date: startDate,
      end_date: endDate,
      group_size: groupSize,
      special_requirements: specialRequirements || null,
      airport_pickup: Boolean(body.airportPickup),
      guide: Boolean(body.guide),
      photography: Boolean(body.photography),
      transportation: Boolean(body.transportation),
      preferred_contact: preferredContact,
      newsletter: Boolean(body.newsletter),
    })

    return NextResponse.json(
      { id: booking.id, reference: `JH-${booking.id.slice(0, 8).toUpperCase()}` },
      { status: 201 }
    )
  } catch (error) {
    console.error('Failed to save booking:', error)
    return NextResponse.json({ error: 'Could not save your booking. Please try again.' }, { status: 500 })
  }
}
