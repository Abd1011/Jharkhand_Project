// Minimal server-side Supabase REST client.
// Uses only fetch, so no extra packages are needed on Vercel.

function getConfig() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  return { url, key }
}

export function isDatabaseConfigured(): boolean {
  const { url, key } = getConfig()
  return Boolean(url && key)
}

async function request(path: string, init: RequestInit = {}): Promise<Response> {
  const { url, key } = getConfig()
  if (!url || !key) {
    throw new Error('Database is not configured. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.')
  }

  const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/${path}`, {
    ...init,
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      ...(init.headers || {}),
    },
    cache: 'no-store',
  })

  if (!res.ok) {
    const detail = await res.text().catch(() => '')
    throw new Error(`Supabase request failed (${res.status}): ${detail.slice(0, 300)}`)
  }

  return res
}

export async function insertRow<T>(table: string, row: Record<string, unknown>): Promise<T> {
  const res = await request(table, {
    method: 'POST',
    headers: { Prefer: 'return=representation' },
    body: JSON.stringify(row),
  })
  const data = await res.json()
  return (Array.isArray(data) ? data[0] : data) as T
}

export async function selectRows<T>(table: string, query: string): Promise<T[]> {
  const res = await request(`${table}?${query}`, { method: 'GET' })
  return (await res.json()) as T[]
}

// Insert a row and ignore it when a unique column already has the same value
export async function insertIgnoreDuplicate(
  table: string,
  row: Record<string, unknown>,
  conflictColumn: string
): Promise<void> {
  await request(`${table}?on_conflict=${encodeURIComponent(conflictColumn)}`, {
    method: 'POST',
    headers: { Prefer: 'resolution=ignore-duplicates,return=minimal' },
    body: JSON.stringify(row),
  })
}
