'use client'

import { useState } from 'react'
import {
  MapPin,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react'
import { downloadResumeFile } from '../config/resumes'
import { useResume } from '../context/ResumeContext'

const quickFacts = [
  { label: 'Role', value: 'Full Stack Java Developer' },
  { label: 'Core Stack', value: 'Java 21 · Spring Boot · React.js' },
  { label: 'Data & Cache', value: 'MongoDB · MySQL · Redis' },
  { label: 'Cloud & CI/CD', value: 'AWS (EC2, S3) · GitHub Actions' },
  { label: 'Startup Exp', value: '1 yr at AetherAI (promoted in 4 mos)' },
  { label: 'Education', value: 'B.Tech CSE · 8.0 CGPA (2026)' },
]

export default function Hero() {
  const { resume } = useResume()
  const [isDownloading, setIsDownloading] = useState(false)

  const handleDownload = async () => {
    setIsDownloading(true)
    await downloadResumeFile(resume.url, resume.filename)
    setIsDownloading(false)
  }

  return (
    <section id="home" className="pt-16 pb-20 sm:pt-24 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-7">
            {/* Identity + Availability */}
            <div className="flex flex-wrap items-center gap-4 mb-7">
              <img
                src="https://ik.imagekit.io/xuh3db9z6/ParthSharma_Photo%20(19KB).jpeg?updatedAt=1791285214088"
                alt="Parth Sharma"
                className="w-12 h-12 rounded-full object-cover border border-white/15 bg-zinc-900"
              />
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-sm font-semibold text-zinc-100">
                    Parth Sharma
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    Open to opportunities
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400 mt-1">
                  <MapPin size={12} className="text-zinc-500" />
                  <span>Ghaziabad / Noida, Uttar Pradesh, India</span>
                </div>
              </div>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-50 leading-[1.12] mb-5">
              Full Stack Java Developer shipping dependable APIs &amp; clean React apps.
            </h1>

            {/* Intro */}
            <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-2xl mb-8">
              I spent the past year building Java 21 and Spring Boot services for a US vehicle-rental startup — promoted from intern to full-time in four months. I enjoy owning features end to end, from database modeling and OAuth security to React interfaces and AWS deployments.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 mb-8">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 font-semibold text-sm transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight size={15} />
              </a>

              <button
                type="button"
                onClick={handleDownload}
                disabled={isDownloading}
                aria-label={resume.downloadLabel}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/15 hover:border-white/30 bg-white/[0.03] hover:bg-white/[0.06] text-zinc-100 font-medium text-sm transition-colors cursor-pointer disabled:opacity-50"
              >
                <Download size={15} className="text-sky-400" />
                <span>{isDownloading ? 'Downloading...' : 'Download Resume'}</span>
              </button>
            </div>

            {/* Direct Links */}
            <div className="flex flex-wrap items-center gap-5 text-sm text-zinc-400">
              <a
                href="https://github.com/parthsharma1-art"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
              >
                <Github size={15} />
                <span>github.com/parthsharma1-art</span>
              </a>
              <a
                href="https://linkedin.com/in/parth-sharma-47a116292/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
              >
                <Linkedin size={15} />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:parthsharma2640@gmail.com"
                className="inline-flex items-center gap-1.5 hover:text-zinc-100 transition-colors"
              >
                <Mail size={15} />
                <span>parthsharma2640@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Editorial Quick Facts Panel */}
          <div className="lg:col-span-5">
            <div className="surface-panel rounded-xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-white/[0.07] flex items-center justify-between bg-white/[0.02]">
                <span className="text-xs font-mono text-zinc-400">
                  developer-summary.txt
                </span>
                <span className="text-[11px] font-mono text-zinc-500">
                  2026
                </span>
              </div>
              <dl className="divide-y divide-white/[0.06]">
                {quickFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="px-5 py-3 flex items-baseline justify-between gap-4 text-xs"
                  >
                    <dt className="font-mono text-zinc-500 shrink-0">
                      {fact.label}
                    </dt>
                    <dd className="text-zinc-200 font-medium text-right">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
