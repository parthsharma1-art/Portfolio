'use client'

import { useState } from 'react'
import {
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Check,
  Lock,
} from 'lucide-react'
import { downloadResumeFile } from '../config/resumes'
import { useResume } from '../context/ResumeContext'

export default function Resume() {
  const { resume, openAdminModal } = useResume()
  const [isDownloading, setIsDownloading] = useState(false)
  const [statusMessage, setStatusMessage] = useState<{ text: string; isError?: boolean } | null>(null)

  const hasValidUrl = Boolean(resume.url && resume.url.trim() !== '')

  const handleDownload = async () => {
    if (!hasValidUrl) {
      setStatusMessage({ text: 'Resume URL is currently unavailable.', isError: true })
      return
    }

    setIsDownloading(true)
    setStatusMessage(null)

    const result = await downloadResumeFile(resume.url, resume.filename)
    setIsDownloading(false)

    if (result.success) {
      setStatusMessage({ text: `Downloaded ${resume.filename}`, isError: false })
    } else if (result.fallbackOpened) {
      setStatusMessage({ text: 'Opened PDF in a new tab.', isError: false })
    } else {
      setStatusMessage({ text: result.error || 'Unable to download file.', isError: true })
    }

    setTimeout(() => {
      setStatusMessage(null)
    }, 4500)
  }

  return (
    <section id="resume" className="py-20 px-4 sm:px-6 border-t border-white/[0.07]">
      <div className="max-w-5xl mx-auto">
        <div className="surface-panel rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Left Copy */}
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2.5">
              <FileText size={16} className="text-sky-400 shrink-0" />
              <span className="text-xs font-mono uppercase tracking-wider text-sky-400">
                Resume
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-zinc-100">
              {resume.title}
            </h2>
            <p className="text-xs font-mono text-zinc-400">
              {resume.subtitle || 'Java 21 · Spring Boot · React.js · MongoDB · Redis · AWS'}
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed pt-1">
              {resume.description}
            </p>

            {statusMessage && (
              <div
                className={`text-xs mt-3 px-3 py-2 rounded-lg inline-flex items-center gap-2 border ${
                  statusMessage.isError
                    ? 'bg-rose-500/10 text-rose-300 border-rose-500/20'
                    : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                }`}
                role="status"
              >
                {!statusMessage.isError && <Check size={14} className="shrink-0" />}
                <span>{statusMessage.text}</span>
              </div>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex flex-col gap-2.5 sm:min-w-[230px]">
            <button
              type="button"
              onClick={handleDownload}
              disabled={!hasValidUrl || isDownloading}
              aria-label={resume.downloadLabel}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              {isDownloading ? (
                <>
                  <Loader2 size={15} className="animate-spin" />
                  <span>Downloading...</span>
                </>
              ) : (
                <>
                  <Download size={15} />
                  <span>{resume.downloadLabel}</span>
                </>
              )}
            </button>

            {hasValidUrl && (
              <a
                href={resume.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 hover:border-white/30 text-zinc-200 hover:text-white text-sm font-medium transition-colors"
              >
                <span>{resume.viewLabel}</span>
                <ExternalLink size={14} className="opacity-70" />
              </a>
            )}

            <button
              type="button"
              onClick={openAdminModal}
              title="Owner Login: Update Resume ImageKit URL"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
            >
              <Lock size={12} />
              <span>Owner Update</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
