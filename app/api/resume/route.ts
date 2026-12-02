import { NextRequest, NextResponse } from 'next/server'
import { getAuthenticatedAdmin } from '@/app/lib/auth'
import {
  getStorageBackendName,
  readResumeData,
  writeResumeData,
} from '@/app/lib/resume-store'

export const dynamic = 'force-dynamic'

function isValidResumeUrl(raw: string): { valid: boolean; reason?: string } {
  try {
    const parsed = new URL(raw.trim())
    const isHttps = parsed.protocol === 'https:'
    const isLocalDev = parsed.protocol === 'http:' && parsed.hostname === 'localhost'
    if (!isHttps && !isLocalDev) {
      return { valid: false, reason: 'Resume URL must use HTTPS (e.g. https://ik.imagekit.io/...).' }
    }
    return { valid: true }
  } catch {
    return { valid: false, reason: 'Please enter a valid URL.' }
  }
}

function deriveSafeFilename(url: string, providedFilename?: string): string {
  if (providedFilename && providedFilename.trim()) {
    const cleaned = providedFilename.trim().replace(/[^a-zA-Z0-9._-]/g, '_')
    return cleaned.endsWith('.pdf') ? cleaned : `${cleaned}.pdf`
  }
  try {
    const pathname = new URL(url).pathname
    const lastSegment = pathname.split('/').filter(Boolean).pop()
    if (lastSegment && lastSegment.toLowerCase().endsWith('.pdf')) {
      return lastSegment.replace(/[^a-zA-Z0-9._-]/g, '_')
    }
  } catch {
    // ignore
  }
  return 'Parth_Sharma_Full_Stack_Developer_Resume.pdf'
}

export async function GET() {
  const resume = await readResumeData()
  return NextResponse.json(
    {
      resume,
      storageBackend: getStorageBackendName(),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}

export async function PUT(req: NextRequest) {
  const admin = getAuthenticatedAdmin()
  if (!admin) {
    return NextResponse.json(
      { error: 'Unauthorized. Please sign in with your owner credentials first.' },
      { status: 401 }
    )
  }

  try {
    const body = (await req.json()) as {
      url?: string
      title?: string
      subtitle?: string
      filename?: string
    }

    const url = typeof body.url === 'string' ? body.url.trim() : ''
    const check = isValidResumeUrl(url)
    if (!check.valid) {
      return NextResponse.json({ error: check.reason }, { status: 400 })
    }

    const current = await readResumeData()
    const nextData = {
      url,
      title:
        typeof body.title === 'string' && body.title.trim()
          ? body.title.trim().slice(0, 80)
          : current.title,
      subtitle:
        typeof body.subtitle === 'string' && body.subtitle.trim()
          ? body.subtitle.trim().slice(0, 120)
          : current.subtitle,
      filename: deriveSafeFilename(url, body.filename),
      updatedAt: new Date().toISOString(),
    }

    const saved = await writeResumeData(nextData)
    if (!saved.ok) {
      return NextResponse.json({ error: saved.error }, { status: 500 })
    }

    return NextResponse.json({
      success: true,
      resume: nextData,
    })
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 })
  }
}
