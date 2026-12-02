'use client'

import { ArrowUp, Github, Linkedin, Mail, Lock } from 'lucide-react'
import { useResume } from '../context/ResumeContext'

export default function Footer() {
  const { openAdminModal } = useResume()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="border-t border-white/[0.07] bg-[#0a0b0e] py-12 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-sm font-semibold text-zinc-100">
            Parth Sharma <span className="text-zinc-500 font-normal">· Full Stack Java Developer</span>
          </p>
          <p className="text-xs text-zinc-500">
            &copy; {new Date().getFullYear()} Parth Sharma. Built with Next.js &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
          <a
            href="https://github.com/parthsharma1-art"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Github size={14} />
            <span>GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/parth-sharma-47a116292/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Linkedin size={14} />
            <span>LinkedIn</span>
          </a>
          <a
            href="mailto:parthsharma2640@gmail.com"
            className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
          >
            <Mail size={14} />
            <span>Email</span>
          </a>
          <button
            type="button"
            onClick={openAdminModal}
            className="inline-flex items-center gap-1 text-zinc-500 hover:text-zinc-200 transition-colors cursor-pointer"
          >
            <Lock size={12} />
            <span>Owner</span>
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-white/10 hover:border-white/25 text-zinc-300 hover:text-white transition-colors cursor-pointer"
          >
            <span>Top</span>
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </footer>
  )
}
