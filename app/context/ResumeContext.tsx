'use client'

import { createContext, useCallback, useContext, useEffect, useState, ReactNode } from 'react'
import { PRIMARY_RESUME, ResumeConfig } from '../config/resumes'
import ResumeAdminModal from '../components/ResumeAdminModal'

interface ResumeContextValue {
  resume: ResumeConfig
  isLoading: boolean
  refreshResume: () => Promise<void>
  updateLocalResume: (next: Partial<ResumeConfig>) => void
  openAdminModal: () => void
  closeAdminModal: () => void
}

const ResumeContext = createContext<ResumeContextValue | null>(null)

export function ResumeProvider({ children }: { children: ReactNode }) {
  const [resume, setResume] = useState<ResumeConfig>(PRIMARY_RESUME)
  const [isLoading, setIsLoading] = useState(true)
  const [isAdminOpen, setIsAdminOpen] = useState(false)

  const refreshResume = useCallback(async () => {
    try {
      const res = await fetch('/api/resume', { cache: 'no-store' })
      if (!res.ok) return
      const data = (await res.json()) as {
        resume?: {
          url?: string
          title?: string
          subtitle?: string
          filename?: string
          updatedAt?: string
        }
      }
      if (data.resume?.url) {
        setResume((prev) => ({
          ...prev,
          url: data.resume!.url!,
          title: data.resume!.title || prev.title,
          subtitle: data.resume!.subtitle || prev.subtitle,
          filename: data.resume!.filename || prev.filename,
          updatedAt: data.resume!.updatedAt || prev.updatedAt,
        }))
      }
    } catch {
      // Fall back silently to static default
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    refreshResume()
  }, [refreshResume])

  const updateLocalResume = useCallback((next: Partial<ResumeConfig>) => {
    setResume((prev) => ({ ...prev, ...next }))
  }, [])

  const openAdminModal = useCallback(() => setIsAdminOpen(true), [])
  const closeAdminModal = useCallback(() => setIsAdminOpen(false), [])

  return (
    <ResumeContext.Provider
      value={{
        resume,
        isLoading,
        refreshResume,
        updateLocalResume,
        openAdminModal,
        closeAdminModal,
      }}
    >
      {children}
      <ResumeAdminModal isOpen={isAdminOpen} onClose={closeAdminModal} />
    </ResumeContext.Provider>
  )
}

export function useResume() {
  const ctx = useContext(ResumeContext)
  if (!ctx) {
    throw new Error('useResume must be used within a ResumeProvider')
  }
  return ctx
}
