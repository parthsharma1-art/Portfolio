'use client'

import { FormEvent, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Lock,
  Mail,
  KeyRound,
  Link2,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ExternalLink,
  LogOut,
  FileText,
  ShieldCheck,
} from 'lucide-react'
import { useResume } from '../context/ResumeContext'

interface SessionState {
  configured: boolean
  authenticated: boolean
  email: string | null
  storageBackend: string
}

export default function ResumeAdminModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const { resume, updateLocalResume, refreshResume } = useResume()

  const [session, setSession] = useState<SessionState | null>(null)
  const [checkingSession, setCheckingSession] = useState(false)

  // Login form state
  const [email, setEmail] = useState('parthsharma2640@gmail.com')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  // Resume update form state
  const [resumeUrl, setResumeUrl] = useState(resume.url)
  const [resumeTitle, setResumeTitle] = useState(resume.title)
  const [resumeFilename, setResumeFilename] = useState(resume.filename)
  const [isSaving, setIsSaving] = useState(false)

  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  useEffect(() => {
    if (!isOpen) return
    setFeedback(null)
    setResumeUrl(resume.url)
    setResumeTitle(resume.title)
    setResumeFilename(resume.filename)

    const checkSession = async () => {
      setCheckingSession(true)
      try {
        const res = await fetch('/api/admin/session', { cache: 'no-store' })
        if (res.ok) {
          const data = (await res.json()) as SessionState
          setSession(data)
        }
      } catch {
        setSession({
          configured: false,
          authenticated: false,
          email: null,
          storageBackend: 'unknown',
        })
      } finally {
        setCheckingSession(false)
      }
    }

    checkSession()
  }, [isOpen, resume.url, resume.title, resume.filename])

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault()
    setFeedback(null)
    setIsLoggingIn(true)

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = (await res.json()) as {
        authenticated?: boolean
        email?: string
        error?: string
      }

      if (!res.ok || !data.authenticated) {
        setFeedback({ type: 'error', text: data.error || 'Sign-in failed.' })
        return
      }

      setPassword('')
      setSession((prev) => ({
        configured: true,
        authenticated: true,
        email: data.email || email,
        storageBackend: prev?.storageBackend || 'local-file',
      }))
      setFeedback({ type: 'success', text: 'Signed in as portfolio owner.' })
    } catch {
      setFeedback({ type: 'error', text: 'Network error while verifying credentials.' })
    } finally {
      setIsLoggingIn(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' })
    setSession((prev) => (prev ? { ...prev, authenticated: false, email: null } : null))
    setFeedback(null)
  }

  const handleSaveResume = async (e: FormEvent) => {
    e.preventDefault()
    setFeedback(null)
    setIsSaving(true)

    try {
      const res = await fetch('/api/resume', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: resumeUrl.trim(),
          title: resumeTitle.trim(),
          filename: resumeFilename.trim(),
        }),
      })

      const data = (await res.json()) as {
        success?: boolean
        error?: string
        resume?: {
          url: string
          title: string
          subtitle: string
          filename: string
          updatedAt: string
        }
      }

      if (!res.ok || !data.success || !data.resume) {
        setFeedback({ type: 'error', text: data.error || 'Unable to update resume URL.' })
        return
      }

      updateLocalResume(data.resume)
      await refreshResume()
      setFeedback({
        type: 'success',
        text: 'Resume updated! All download and preview buttons across your portfolio now point to the new PDF.',
      })
    } catch {
      setFeedback({ type: 'error', text: 'Network error while saving resume URL.' })
    } finally {
      setIsSaving(false)
    }
  }

  const isImageKitUrl = resumeUrl.trim().startsWith('https://ik.imagekit.io/')

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[140] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            className="relative w-full max-w-lg rounded-xl bg-[#111318] border border-white/10 shadow-2xl overflow-hidden z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08] bg-surface/60">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-accent/15 text-accent flex items-center justify-center border border-accent/25">
                  <Lock size={16} />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-white">
                    Resume Manager (Owner Only)
                  </h2>
                  <p className="text-[11px] text-slate-400">
                    Update your live ImageKit resume link securely
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume manager"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              {checkingSession ? (
                <div className="py-10 flex flex-col items-center justify-center gap-2 text-slate-400 text-xs">
                  <Loader2 size={22} className="animate-spin text-accent" />
                  <span>Verifying session...</span>
                </div>
              ) : !session?.authenticated ? (
                /* Login Form */
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-start gap-2.5 text-xs text-slate-300">
                    <ShieldCheck size={16} className="text-accent shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      Sign in with your portfolio owner email and password to publish a new resume ImageKit URL.
                    </p>
                  </div>

                  {session && !session.configured && (
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-300 leading-relaxed">
                      Server setup needed: Add <code className="font-mono text-amber-200">ADMIN_EMAIL</code> and{' '}
                      <code className="font-mono text-amber-200">ADMIN_PASSWORD</code> in your{' '}
                      <code className="font-mono text-amber-200">.env.local</code> or Vercel Environment Variables.
                    </div>
                  )}

                  <div>
                    <label htmlFor="admin-email" className="block text-xs font-mono text-slate-400 mb-1.5">
                      Owner Email
                    </label>
                    <div className="relative">
                      <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        id="admin-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="parthsharma2640@gmail.com"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface/90 border border-white/10 focus:border-accent text-sm text-slate-100 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="admin-password" className="block text-xs font-mono text-slate-400 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <KeyRound size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        id="admin-password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter owner password"
                        className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-surface/90 border border-white/10 focus:border-accent text-sm text-slate-100 focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((p) => !p)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
                      >
                        {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                    </div>
                  </div>

                  {feedback && (
                    <div
                      className={`p-3 rounded-xl text-xs flex items-start gap-2 border ${
                        feedback.type === 'success'
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-300 border-rose-500/20'
                      }`}
                    >
                      {feedback.type === 'success' ? (
                        <CheckCircle2 size={15} className="shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle size={15} className="shrink-0 mt-0.5" />
                      )}
                      <span>{feedback.text}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoggingIn}
                    className="w-full py-2.5 px-4 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isLoggingIn ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Verifying...</span>
                      </>
                    ) : (
                      <>
                        <Lock size={15} />
                        <span>Unlock Resume Manager</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Authenticated Resume Editor */
                <form onSubmit={handleSaveResume} className="space-y-4">
                  <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs">
                    <div className="flex items-center gap-2 text-emerald-300 truncate">
                      <CheckCircle2 size={15} className="shrink-0" />
                      <span className="truncate">Signed in as {session.email}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="inline-flex items-center gap-1 text-slate-300 hover:text-white px-2 py-1 rounded-md hover:bg-white/10 transition-colors cursor-pointer shrink-0 ml-2"
                    >
                      <LogOut size={13} />
                      <span>Sign out</span>
                    </button>
                  </div>

                  {session.storageBackend === 'readonly-default' && (
                    <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-300 leading-relaxed">
                      Production persistence note: Set{' '}
                      <code className="font-mono text-amber-200">UPSTASH_REDIS_REST_URL</code> &amp;{' '}
                      <code className="font-mono text-amber-200">UPSTASH_REDIS_REST_TOKEN</code> (or{' '}
                      <code className="font-mono text-amber-200">GITHUB_GIST_ID</code> &amp;{' '}
                      <code className="font-mono text-amber-200">GITHUB_TOKEN</code>) in Vercel so saved updates persist for all visitors.
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label htmlFor="resume-url" className="text-xs font-mono text-slate-400">
                        New Resume ImageKit URL
                      </label>
                      {resumeUrl.trim().startsWith('https://') && (
                        <a
                          href={resumeUrl.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] text-accent hover:underline"
                        >
                          <span>Test link</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                    <div className="relative">
                      <Link2 size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
                      <input
                        id="resume-url"
                        type="url"
                        required
                        value={resumeUrl}
                        onChange={(e) => setResumeUrl(e.target.value)}
                        placeholder="https://ik.imagekit.io/xuh3db9z6/Parth_Sharma_Resume.pdf"
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-surface/90 border border-white/10 focus:border-accent text-xs sm:text-sm text-slate-100 font-mono focus:outline-none"
                      />
                    </div>
                    {!isImageKitUrl && resumeUrl.trim() !== '' && (
                      <p className="text-[11px] text-slate-400 mt-1">
                        Tip: Use your direct ImageKit PDF URL (e.g. <code className="text-accent">https://ik.imagekit.io/...</code>) for instant cross-origin downloads.
                      </p>
                    )}
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="resume-title" className="block text-xs font-mono text-slate-400 mb-1.5">
                        Display Title
                      </label>
                      <div className="relative">
                        <FileText size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input
                          id="resume-title"
                          type="text"
                          value={resumeTitle}
                          onChange={(e) => setResumeTitle(e.target.value)}
                          placeholder="Full Stack Java Developer Resume"
                          className="w-full pl-9 pr-3 py-2 rounded-xl bg-surface/90 border border-white/10 focus:border-accent text-xs text-slate-100 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="resume-filename" className="block text-xs font-mono text-slate-400 mb-1.5">
                        Download Filename
                      </label>
                      <input
                        id="resume-filename"
                        type="text"
                        value={resumeFilename}
                        onChange={(e) => setResumeFilename(e.target.value)}
                        placeholder="Parth_Sharma_Resume.pdf"
                        className="w-full px-3 py-2 rounded-xl bg-surface/90 border border-white/10 focus:border-accent text-xs font-mono text-slate-100 focus:outline-none"
                      />
                    </div>
                  </div>

                  {feedback && (
                    <div
                      className={`p-3 rounded-xl text-xs flex items-start gap-2 border ${
                        feedback.type === 'success'
                          ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                          : 'bg-rose-500/10 text-rose-300 border-rose-500/20'
                      }`}
                    >
                      {feedback.type === 'success' ? (
                        <CheckCircle2 size={15} className="shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle size={15} className="shrink-0 mt-0.5" />
                      )}
                      <span>{feedback.text}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSaving}
                    className="w-full py-2.5 px-4 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {isSaving ? (
                      <>
                        <Loader2 size={15} className="animate-spin" />
                        <span>Publishing New Resume...</span>
                      </>
                    ) : (
                      <span>Save &amp; Publish Resume URL</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
