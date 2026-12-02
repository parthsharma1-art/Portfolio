'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Github, CheckCircle2, Server } from 'lucide-react'

export interface ProjectData {
  id: string
  title: string
  subtitle: string
  badge: string
  metrics?: string[]
  isProfessional: boolean
  description: string
  contributions: string[]
  technologies: string[]
  githubUrl?: string | null
  demoUrl?: string | null
  architectureSummary: string
  challenges: { problem: string; solution: string }[]
  keyOutcomes: string[]
}

export default function ProjectCaseStudyModal({
  project,
  onClose,
}: {
  project: ProjectData | null
  onClose: () => void
}) {
  if (!project) return null

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 10 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-3xl rounded-xl bg-[#111318] border border-white/10 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[88vh]"
        >
          {/* Header */}
          <div className="flex items-start justify-between p-6 border-b border-white/[0.08]">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[11px] font-mono text-sky-400">
                  {project.badge}
                </span>
                {project.metrics?.map((m) => (
                  <span
                    key={m}
                    className="text-[11px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07]"
                  >
                    {m}
                  </span>
                ))}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-zinc-100 tracking-tight">
                {project.title}
              </h2>
              <p className="text-xs text-zinc-400 mt-1">{project.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto space-y-6 text-sm text-zinc-300">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                Overview
              </h3>
              <p className="leading-relaxed text-zinc-300">{project.description}</p>
            </div>

            {project.keyOutcomes && project.keyOutcomes.length > 0 && (
              <div className="p-4 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                <h3 className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2.5">
                  Key Outcomes
                </h3>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {project.keyOutcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-zinc-200 leading-relaxed">
                      <span className="text-sky-400 font-bold">•</span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                What I Built ({project.contributions.length} Highlights)
              </h3>
              <ul className="grid sm:grid-cols-2 gap-2.5">
                {project.contributions.map((c, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 p-3 rounded-lg bg-[#0a0b0e] border border-white/[0.06]"
                  >
                    <CheckCircle2 size={14} className="text-sky-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-zinc-300 leading-relaxed">{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-lg bg-[#0a0b0e] border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-2 text-zinc-200">
                <Server size={15} className="text-sky-400" />
                <h3 className="text-xs font-mono uppercase tracking-wider">
                  Architecture &amp; Flow
                </h3>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                {project.architectureSummary}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-3">
                Challenges Solved
              </h3>
              <div className="space-y-2.5">
                {project.challenges.map((ch, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-[#0a0b0e] border border-white/[0.06] space-y-1.5"
                  >
                    <p className="text-xs text-zinc-300">
                      <span className="font-mono text-rose-400 mr-1.5">Problem:</span>
                      {ch.problem}
                    </p>
                    <p className="text-xs text-zinc-300">
                      <span className="font-mono text-emerald-400 mr-1.5">Solution:</span>
                      {ch.solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                Stack
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded bg-white/[0.04] border border-white/[0.07] text-zinc-300 font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-white/[0.08] flex items-center justify-between gap-3 bg-[#0a0b0e]/60">
            <div className="flex items-center gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/25 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
                >
                  <Github size={14} />
                  <span>Source Code</span>
                </a>
              )}
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors"
                >
                  <ExternalLink size={14} />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="text-xs text-zinc-400 hover:text-zinc-200 px-3 py-1.5 rounded-lg hover:bg-white/[0.05] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
