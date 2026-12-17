import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { ADMIN_COOKIE, getAdminSecret, verifySessionToken } from '@/lib/adminAuth'
import { isDatabaseConfigured, selectRows } from '@/lib/supabase'

export async function GET() {
  const token = cookies().get(ADMIN_COOKIE)?.value
  const ok = await verifySessionToken(token, getAdminSecret())
  if (!ok) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 })
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ bookings: [] })
  }

  try {
    const bookings = await selectRows('bookings', 'select=*&order=created_at.desc&limit=100')
    return NextResponse.json({ bookings })
  } catch (error) {
    console.error('Failed to load bookings:', error)
    return NextResponse.json({ error: 'Could not load bookings.' }, { status: 500 })
  }
}
