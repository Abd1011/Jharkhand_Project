export const ADMIN_COOKIE = 'admin_session'
export const ADMIN_SESSION_SECONDS = 60 * 60 * 8 // 8 hours

const encoder = new TextEncoder()

function toHex(buffer: ArrayBuffer): string {
  return Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i)
  }
  return diff === 0
}

async function sign(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(value))
  return toHex(signature)
}

export function getAdminSecret(): string {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || ''
}

export async function createSessionToken(secret: string, maxAgeSeconds = ADMIN_SESSION_SECONDS): Promise<string> {
  const expires = Date.now() + maxAgeSeconds * 1000
  const signature = await sign(String(expires), secret)
  return `${expires}.${signature}`
}

export async function verifySessionToken(token: string | undefined, secret: string): Promise<boolean> {
  if (!token || !secret) return false
  const [expiresPart, signature] = token.split('.')
  if (!expiresPart || !signature) return false
  const expires = Number(expiresPart)
  if (!Number.isFinite(expires) || expires < Date.now()) return false
  const expected = await sign(expiresPart, secret)
  return safeEqual(signature, expected)
}

export function safeCompare(a: string, b: string): boolean {
  return safeEqual(a, b)
}
