import crypto from 'crypto'
import { cookies } from 'next/headers'

export const SESSION_COOKIE_NAME = 'portfolio_admin_session'
const SESSION_TTL_SECONDS = 60 * 60 * 24 // 24 hours

interface SessionPayload {
  email: string
  exp: number
}

// Simple per-instance failed login tracker to slow down brute-force attempts
const failedAttempts = new Map<string, { count: number; resetAt: number }>()
const MAX_ATTEMPTS = 8
const WINDOW_MS = 15 * 60 * 1000

export function checkRateLimit(clientKey: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now()
  const record = failedAttempts.get(clientKey)
  if (!record || record.resetAt <= now) {
    return { allowed: true }
  }
  if (record.count >= MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((record.resetAt - now) / 1000) }
  }
  return { allowed: true }
}

export function recordFailedAttempt(clientKey: string) {
  const now = Date.now()
  const record = failedAttempts.get(clientKey)
  if (!record || record.resetAt <= now) {
    failedAttempts.set(clientKey, { count: 1, resetAt: now + WINDOW_MS })
  } else {
    record.count += 1
  }
}

export function clearFailedAttempts(clientKey: string) {
  failedAttempts.delete(clientKey)
}

export function getAdminConfigStatus(): { configured: boolean; email: string } {
  const email = (process.env.ADMIN_EMAIL || 'parthsharma2640@gmail.com').trim().toLowerCase()
  const hasPassword = Boolean(process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD_HASH)
  return { configured: hasPassword && Boolean(email), email }
}

function safeEqualStrings(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(a).digest()
  const hashB = crypto.createHash('sha256').update(b).digest()
  return crypto.timingSafeEqual(hashA, hashB)
}

export function verifyAdminCredentials(email: string, password: string): boolean {
  const { configured, email: expectedEmail } = getAdminConfigStatus()
  if (!configured) return false

  const normalizedInputEmail = email.trim().toLowerCase()
  if (!safeEqualStrings(normalizedInputEmail, expectedEmail)) {
    return false
  }

  const passwordHash = process.env.ADMIN_PASSWORD_HASH
  if (passwordHash && passwordHash.startsWith('scrypt:')) {
    const parts = passwordHash.split(':')
    if (parts.length !== 3) return false
    const [, salt, storedHex] = parts
    const derived = crypto.scryptSync(password, salt, 64)
    const storedBuf = Buffer.from(storedHex, 'hex')
    if (derived.length !== storedBuf.length) return false
    return crypto.timingSafeEqual(derived, storedBuf)
  }

  const expectedPassword = process.env.ADMIN_PASSWORD || ''
  if (!expectedPassword) return false
  return safeEqualStrings(password, expectedPassword)
}

function getSigningSecret(): string {
  const raw =
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_PASSWORD_HASH ||
    process.env.ADMIN_PASSWORD ||
    ''
  return crypto.createHash('sha256').update(`portfolio-session:${raw}`).digest('hex')
}

export function signSessionToken(email: string): string {
  const payload: SessionPayload = {
    email: email.trim().toLowerCase(),
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  }
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url')
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url')
  return `${encoded}.${sig}`
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null
  const { configured, email: expectedEmail } = getAdminConfigStatus()
  if (!configured) return null

  const parts = token.split('.')
  if (parts.length !== 2) return null
  const [encoded, sig] = parts

  const expectedSig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encoded)
    .digest('base64url')

  if (!safeEqualStrings(sig, expectedSig)) return null

  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionPayload
    if (!payload.email || !payload.exp) return null
    if (payload.exp < Math.floor(Date.now() / 1000)) return null
    if (!safeEqualStrings(payload.email.toLowerCase(), expectedEmail)) return null
    return payload
  } catch {
    return null
  }
}

export function getAuthenticatedAdmin(): SessionPayload | null {
  const cookieStore = cookies()
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value
  return verifySessionToken(token)
}
