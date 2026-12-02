import fs from 'fs/promises'
import path from 'path'

export interface ResumeData {
  url: string
  title: string
  subtitle: string
  filename: string
  updatedAt: string
}

export const DEFAULT_RESUME_DATA: ResumeData = {
  url:
    process.env.NEXT_PUBLIC_SOFTWARE_DEVELOPER_RESUME_URL ||
    'https://ik.imagekit.io/xuh3db9z6/Parth_Sharma_Software_Developer_Resume.pdf',
  title: 'Full Stack Java Developer Resume',
  subtitle: 'Java 21 · Spring Boot · React.js · MongoDB · Redis · AWS',
  filename: 'Parth_Sharma_Software_Developer_Resume.pdf',
  updatedAt: '2026-12-02T00:00:00.000Z',
}

const REDIS_KEY = 'portfolio:resume_data'
const GIST_FILENAME = 'portfolio-resume-config.json'
const LOCAL_FILE_PATH = path.join(process.cwd(), 'data', 'resume-config.json')

export function getStorageBackendName(): 'upstash-redis' | 'github-gist' | 'local-file' | 'readonly-default' {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    return 'upstash-redis'
  }
  if (process.env.GITHUB_GIST_ID && process.env.GITHUB_TOKEN) {
    return 'github-gist'
  }
  if (!process.env.VERCEL && !process.env.NETLIFY) {
    return 'local-file'
  }
  return 'readonly-default'
}

export async function readResumeData(): Promise<ResumeData> {
  const backend = getStorageBackendName()

  if (backend === 'upstash-redis') {
    try {
      const baseUrl = process.env.UPSTASH_REDIS_REST_URL!.replace(/\/+$/, '')
      const res = await fetch(`${baseUrl}/get/${REDIS_KEY}`, {
        headers: {
          Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
        },
        cache: 'no-store',
      })
      if (res.ok) {
        const json = (await res.json()) as { result?: string | null }
        if (json.result) {
          const parsed = JSON.parse(json.result) as Partial<ResumeData>
          if (parsed.url) {
            return { ...DEFAULT_RESUME_DATA, ...parsed }
          }
        }
      }
    } catch (err) {
      console.error('Upstash Redis read error:', err)
    }
  }

  if (backend === 'github-gist') {
    try {
      const res = await fetch(`https://api.github.com/gists/${process.env.GITHUB_GIST_ID}`, {
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          Accept: 'application/vnd.github+json',
        },
        cache: 'no-store',
      })
      if (res.ok) {
        const gist = (await res.json()) as {
          files?: Record<string, { content?: string }>
        }
        const raw = gist.files?.[GIST_FILENAME]?.content
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<ResumeData>
          if (parsed.url) {
            return { ...DEFAULT_RESUME_DATA, ...parsed }
          }
        }
      }
    } catch (err) {
      console.error('GitHub Gist read error:', err)
    }
  }

  if (backend === 'local-file') {
    try {
      const raw = await fs.readFile(LOCAL_FILE_PATH, 'utf8')
      const parsed = JSON.parse(raw) as Partial<ResumeData>
      if (parsed.url) {
        return { ...DEFAULT_RESUME_DATA, ...parsed }
      }
    } catch {
      // No local override file yet; fall back to default
    }
  }

  return DEFAULT_RESUME_DATA
}

export async function writeResumeData(nextData: ResumeData): Promise<{ ok: boolean; error?: string }> {
  const backend = getStorageBackendName()

  if (backend === 'upstash-redis') {
    try {
      const baseUrl = process.env.UPSTASH_REDIS_REST_URL!.replace(/\/+$/, '')
      const res = await fetch(`${baseUrl}/set/${REDIS_KEY}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(nextData),
      })
      if (!res.ok) {
        return { ok: false, error: `Upstash Redis responded with HTTP ${res.status}.` }
      }
      return { ok: true }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to persist to Upstash Redis.',
      }
    }
  }

  if (backend === 'github-gist') {
    try {
      const res = await fetch(`https://api.github.com/gists/${process.env.GITHUB_GIST_ID}`, {
        method: 'PATCH',
        headers: {
          Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          Accept: 'application/vnd.github+json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify(nextData, null, 2),
            },
          },
        }),
      })
      if (!res.ok) {
        return { ok: false, error: `GitHub Gist API responded with HTTP ${res.status}.` }
      }
      return { ok: true }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to persist to GitHub Gist.',
      }
    }
  }

  if (backend === 'local-file') {
    try {
      await fs.mkdir(path.dirname(LOCAL_FILE_PATH), { recursive: true })
      await fs.writeFile(LOCAL_FILE_PATH, JSON.stringify(nextData, null, 2), 'utf8')
      return { ok: true }
    } catch (err) {
      return {
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to write local resume config.',
      }
    }
  }

  return {
    ok: false,
    error:
      'Persistent storage is not configured for production serverless hosting. Add UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN (or GITHUB_GIST_ID & GITHUB_TOKEN) in your deployment environment variables.',
  }
}
