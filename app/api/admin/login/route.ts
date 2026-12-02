import { NextRequest, NextResponse } from 'next/server'
import {
  SESSION_COOKIE_NAME,
  checkRateLimit,
  clearFailedAttempts,
  getAdminConfigStatus,
  recordFailedAttempt,
  signSessionToken,
  verifyAdminCredentials,
} from '@/app/lib/auth'

export async function POST(req: NextRequest) {
  const { configured } = getAdminConfigStatus()
  if (!configured) {
    return NextResponse.json(
      {
        error:
          'Admin authentication is not configured yet. Please set ADMIN_EMAIL and ADMIN_PASSWORD in your environment variables.',
      },
      { status: 503 }
    )
  }

  const clientIp =
    req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    req.headers.get('x-real-ip') ||
    'unknown'

  const rate = checkRateLimit(clientIp)
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed sign-in attempts. Please wait ${rate.retryAfterSec ?? 60} seconds and try again.`,
      },
      { status: 429 }
    )
  }

  try {
    const body = (await req.json()) as { email?: string; password?: string }
    const email = typeof body.email === 'string' ? body.email : ''
    const password = typeof body.password === 'string' ? body.password : ''

    if (!email.trim() || !password) {
      return NextResponse.json(
        { error: 'Please enter both your email address and password.' },
        { status: 400 }
      )
    }

    const valid = verifyAdminCredentials(email, password)
    if (!valid) {
      recordFailedAttempt(clientIp)
      return NextResponse.json(
        { error: 'Invalid email or password.' },
        { status: 401 }
      )
    }

    clearFailedAttempts(clientIp)
    const token = signSessionToken(email)

    const response = NextResponse.json({
      authenticated: true,
      email: email.trim().toLowerCase(),
    })

    response.cookies.set(SESSION_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
      maxAge: 60 * 60 * 24,
    })

    return response
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 })
  }
}
