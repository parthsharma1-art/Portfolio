import { NextResponse } from 'next/server'
import { getAdminConfigStatus, getAuthenticatedAdmin } from '@/app/lib/auth'
import { getStorageBackendName } from '@/app/lib/resume-store'

export const dynamic = 'force-dynamic'

export async function GET() {
  const { configured } = getAdminConfigStatus()
  const session = getAuthenticatedAdmin()

  return NextResponse.json(
    {
      configured,
      authenticated: Boolean(session),
      email: session?.email ?? null,
      storageBackend: getStorageBackendName(),
    },
    { headers: { 'Cache-Control': 'no-store' } }
  )
}
