'use client'

import { useState, FormEvent } from 'react'
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Send,
  Loader2,
  CheckCircle,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  Phone,
} from 'lucide-react'
import emailjs from '@emailjs/browser'

const SERVICE_ID = 'service_x9lwn58'
const TEMPLATE_ID = 'template_0i0hbzd'
const PUBLIC_KEY = 'SH8Vx9GOd2-_qKMf-'

interface FormData {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function Contact() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSending, setIsSending] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [statusMsg, setStatusMsg] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('parthsharma2640@gmail.com')
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = 'mailto:parthsharma2640@gmail.com'
    }
  }

  const validate = () => {
    const errs: FormErrors = {}
    if (!form.name.trim()) errs.name = 'Please enter your name.'
    if (!form.email.trim()) {
      errs.email = 'Please enter your email address.'
    } else if (!validateEmail(form.email)) {
      errs.email = 'Please enter a valid email format.'
    }
    if (!form.message.trim()) errs.message = 'Please enter your message.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSending(true)
    setStatus('idle')
    setStatusMsg('')

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          message: form.message,
        },
        PUBLIC_KEY
      )
      setStatus('success')
      setStatusMsg('Thanks for reaching out! I received your note and will reply soon.')
      setForm({ name: '', email: '', message: '' })
      setErrors({})
    } catch (error) {
      console.error('Email send error:', error)
      setStatus('error')
      setStatusMsg('Could not send directly right now. Please email me at parthsharma2640@gmail.com.')
    } finally {
      setIsSending(false)
    }
  }

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=parthsharma2640@gmail.com&su=Hello%20Parth%20-%20Full%20Stack%20Java%20Role`

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 border-t border-white/[0.07]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
            Contact
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 mb-2">
            Let&apos;s get in touch.
          </h2>
          <p className="text-zinc-400 max-w-xl text-sm sm:text-base">
            Hiring for a Full Stack Java Developer role or want to talk about a project? Send a note or reach out directly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Direct Details */}
          <div className="lg:col-span-5 space-y-4">
            <div className="surface-panel rounded-xl divide-y divide-white/[0.06]">
              <div className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={16} className="text-zinc-400 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-zinc-500">Email</p>
                    <a
                      href="mailto:parthsharma2640@gmail.com"
                      className="text-sm font-medium text-zinc-200 hover:text-sky-400 transition-colors truncate block"
                    >
                      parthsharma2640@gmail.com
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  title="Copy email"
                  className="p-2 rounded-lg hover:bg-white/[0.06] text-zinc-400 hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  {copiedEmail ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} />}
                </button>
              </div>

              <div className="p-4 flex items-center gap-3">
                <Phone size={16} className="text-zinc-400 shrink-0" />
                <div>
                  <p className="text-[11px] font-mono text-zinc-500">Phone</p>
                  <a
                    href="tel:+917817971083"
                    className="text-sm font-medium text-zinc-200 hover:text-sky-400 transition-colors"
                  >
                    +91-7817971083
                  </a>
                </div>
              </div>

              <div className="p-4 flex items-center gap-3">
                <MapPin size={16} className="text-zinc-400 shrink-0" />
                <div>
                  <p className="text-[11px] font-mono text-zinc-500">Location</p>
                  <p className="text-sm font-medium text-zinc-200">
                    Ghaziabad / Noida, Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com/in/parth-sharma-47a116292/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 rounded-lg border border-white/10 hover:border-white/25 text-zinc-200 hover:text-white text-xs font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Linkedin size={14} className="text-sky-400" />
                <span>LinkedIn</span>
                <ExternalLink size={12} className="opacity-60" />
              </a>

              <a
                href="https://github.com/parthsharma1-art"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 px-3 rounded-lg border border-white/10 hover:border-white/25 text-zinc-200 hover:text-white text-xs font-medium transition-colors flex items-center justify-center gap-2"
              >
                <Github size={14} />
                <span>GitHub</span>
                <ExternalLink size={12} className="opacity-60" />
              </a>
            </div>

            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full py-2.5 px-4 rounded-lg border border-white/10 hover:border-white/25 text-center text-xs text-zinc-300 hover:text-white transition-colors"
            >
              Compose directly in Gmail ↗
            </a>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="surface-panel rounded-xl p-6 sm:p-7">
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={(e) => {
                        setForm({ ...form, name: e.target.value })
                        if (errors.name) setErrors({ ...errors, name: undefined })
                      }}
                      placeholder="Your name"
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0a0b0e] text-sm text-zinc-100 border transition-colors focus:outline-none ${
                        errors.name
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-white/10 focus:border-sky-400'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-rose-400 mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono text-zinc-400 mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm({ ...form, email: e.target.value })
                        if (errors.email) setErrors({ ...errors, email: undefined })
                      }}
                      placeholder="you@company.com"
                      className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0a0b0e] text-sm text-zinc-100 border transition-colors focus:outline-none ${
                        errors.email
                          ? 'border-rose-500 focus:border-rose-400'
                          : 'border-white/10 focus:border-sky-400'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-rose-400 mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono text-zinc-400 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => {
                      setForm({ ...form, message: e.target.value })
                      if (errors.message) setErrors({ ...errors, message: undefined })
                    }}
                    placeholder="Tell me about the role or project..."
                    className={`w-full px-3.5 py-2.5 rounded-lg bg-[#0a0b0e] text-sm text-zinc-100 border transition-colors focus:outline-none resize-none ${
                      errors.message
                        ? 'border-rose-500 focus:border-rose-400'
                        : 'border-white/10 focus:border-sky-400'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-rose-400 mt-1">{errors.message}</p>
                  )}
                </div>

                {status !== 'idle' && (
                  <div
                    className={`p-3 rounded-lg text-xs flex items-center gap-2 border ${
                      status === 'success'
                        ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-300 border-rose-500/20'
                    }`}
                  >
                    {status === 'success' ? (
                      <CheckCircle size={15} className="shrink-0" />
                    ) : (
                      <AlertCircle size={15} className="shrink-0" />
                    )}
                    <span>{statusMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-2.5 px-5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm transition-colors cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isSending ? (
                    <>
                      <Loader2 size={15} className="animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
