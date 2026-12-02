export interface ResumeConfig {
  id: 'software-developer' | 'software-engineer' | 'java-backend'
  title: string
  subtitle?: string
  targetRoles: string
  description: string
  url: string
  filename: string
  downloadLabel: string
  viewLabel: string
  isPrimary: boolean
  badge?: string
  updatedAt?: string
}

export const SOFTWARE_DEVELOPER_RESUME_URL: string =
  process.env.NEXT_PUBLIC_SOFTWARE_DEVELOPER_RESUME_URL ||
  'https://ik.imagekit.io/xuh3db9z6/Parth_Sharma_Software_Developer_Resume.pdf'

export const PRIMARY_RESUME: ResumeConfig = {
  id: 'software-developer',
  title: 'Full Stack Java Developer Resume',
  subtitle: 'Java 21 · Spring Boot · React.js · MongoDB · Redis · AWS',
  targetRoles: 'For Full Stack Java Developer, Java Backend Engineer, and Software Developer positions.',
  description:
    'Covers my production work at AetherAI Technologies, 88-API AI Recruitment SaaS, 67-API Milk Management System, AWS deployments, and B.Tech CSE background.',
  url: SOFTWARE_DEVELOPER_RESUME_URL,
  filename: 'Parth_Sharma_Software_Developer_Resume.pdf',
  downloadLabel: 'Download Resume (PDF)',
  viewLabel: 'View in Browser',
  isPrimary: true,
  badge: 'Latest CV',
}

export const RESUME_CONFIGS: ResumeConfig[] = [PRIMARY_RESUME]

/**
 * Triggers a download for a resume PDF file with the suggested filename.
 * Attempts fetching the PDF blob to ensure the designated filename is honored cross-origin.
 * Gracefully falls back to opening the PDF in a new tab with an attachment directive if blocked.
 */
export async function downloadResumeFile(
  url: string,
  filename: string
): Promise<{ success: boolean; fallbackOpened: boolean; error?: string }> {
  if (!url || typeof window === 'undefined') {
    return { success: false, fallbackOpened: false, error: 'Resume URL is not available.' }
  }

  try {
    const response = await fetch(url)
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: Failed to fetch resume PDF`)
    }
    const blob = await response.blob()
    const blobUrl = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    setTimeout(() => {
      window.URL.revokeObjectURL(blobUrl)
    }, 1500)
    return { success: true, fallbackOpened: false }
  } catch {
    const fallbackUrl = url.includes('?') ? `${url}&ik-attachment=true` : `${url}?ik-attachment=true`
    window.open(fallbackUrl, '_blank', 'noopener,noreferrer')
    return { success: false, fallbackOpened: true }
  }
}
