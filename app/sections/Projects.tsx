'use client'

import { useState } from 'react'
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react'
import ProjectCaseStudyModal, { ProjectData } from '../components/ProjectCaseStudyModal'

const projectsData: ProjectData[] = [
  {
    id: 'ai-recruitment-platform',
    title: 'AI-Powered End-to-End Recruitment SaaS',
    subtitle: 'Full-stack platform with 88 REST APIs, Spring AI MCP server, Redis & React 18',
    badge: 'Full-Stack SaaS',
    metrics: ['88 REST APIs', '20 Controllers', '20 JUnit Tests'],
    isProfessional: false,
    description:
      'Built a complete recruitment platform with dedicated portals for candidates, recruiters, and admins. It pairs a Java 21 and Spring Boot backend (88 REST APIs across 20 controllers) with React 18 on the frontend, Gemini-powered resume screening, real-time chat, and verified Razorpay subscription billing.',
    contributions: [
      'Designed and shipped 88 REST APIs across 20 controllers with dedicated candidate, recruiter, and admin roles.',
      'Built a native Spring AI Model Context Protocol (MCP) server over SSE (CandidateMcpTools, JobMcpTools) so LLM agents can search applicants and trigger hiring workflows.',
      'Created an ATS resume parser and semantic matcher using Google Gemini API and vector embeddings for PDF and DOCX resumes.',
      'Added an automated technical test generator and multi-turn AI interview simulator with live rubric scoring.',
      'Secured endpoints with Spring Security 6, stateless JWT, role-based access control, Google OAuth 2.0, Bucket4j rate limiting, and reCAPTCHA Enterprise.',
      'Cut session validation latency by 50% with Upstash Redis caching and an in-memory JVM fallback for high auth availability.',
      'Integrated Supabase Realtime WebSockets with custom backend-minted JWTs and Row-Level Security for live candidate-recruiter chat.',
      'Implemented Razorpay checkout and cryptographically verified HMAC SHA-256 webhooks for recruiter subscription tiers.',
      'Set up @Scheduled async cron jobs for batch shortlisting and microservice keep-alive pings, plus Brevo emails and New Relic APM monitoring.',
      'Wrote 20 JUnit tests wired into GitHub Actions CI/CD with Dockerized deployments on Render, Vercel, and AWS.',
    ],
    technologies: [
      'Java 21',
      'Spring Boot 3',
      'React 18',
      'Spring AI & MCP',
      'MongoDB GridFS',
      'Redis',
      'Spring Security 6',
      'Bucket4j',
      'Supabase WebSockets',
      'Razorpay',
      'JUnit 5',
      'GitHub Actions',
    ],
    githubUrl: 'https://github.com/parthsharma1-art/AiBasedEndtoEndRecruitmentSystemBackend',
    demoUrl: 'https://ai-based-endto-end-recruitment-syst.vercel.app/',
    architectureSummary:
      'Stateless Spring Boot (Java 21) backend serving 88 REST endpoints and an SSE-based Spring AI MCP server, paired with React 18 portals. Uses Redis for fast session checks and Bucket4j rate limiting, MongoDB GridFS for resume files, and Supabase WebSockets for real-time updates.',
    challenges: [
      {
        problem: 'Repeated database lookups for JWT session checks and API rate limiting slowed down high-traffic endpoints.',
        solution: 'Added Upstash Redis caching with TTL expiry and an in-memory JVM fallback, cutting session validation time by 50%.',
      },
      {
        problem: 'Subscription upgrades via Razorpay needed strict protection against spoofed or replayed webhook events.',
        solution: 'Verified raw webhook payloads with HMAC SHA-256 signatures before updating recruiter plan limits.',
      },
      {
        problem: 'Container cold starts caused noticeable delays during automated screening runs.',
        solution: 'Engineered asynchronous @Scheduled cron batch processors and keep-alive pings to keep response times consistent.',
      },
    ],
    keyOutcomes: [
      '88 REST APIs across 20 controllers supporting 3 user roles',
      '50% faster session validation via Redis caching + Bucket4j rate limiting',
      '20 automated JUnit tests running on every GitHub Actions CI/CD push',
      'End-to-end Razorpay subscription billing with verified webhooks',
    ],
  },
  {
    id: 'milk-management-system',
    title: 'Milk Management System',
    subtitle: 'Bilingual dairy billing, handwritten OCR & PWA platform with 67 REST APIs',
    badge: 'Full-Stack + Mobile PWA',
    metrics: ['67 REST APIs', '14 Controllers', '11 Collections'],
    isProfessional: false,
    description:
      'Developed a bilingual (Hindi & English) dairy operations platform that replaces paper registers with digital shift tracking, automated monthly billing, and customer passbooks. Built with 67 REST APIs across 14 controllers and 11 MongoDB collections, plus a React 18 PWA packaged as an Android APK.',
    contributions: [
      'Architected 67 REST APIs across 14 controllers and 11 MongoDB collections to digitize daily milk collection, pricing, and customer ledgers.',
      'Built an automated monthly billing engine using BigDecimal precision for historical rates, carried-forward balances, partial payments, and bilingual PDF invoices.',
      'Engineered an OCR pipeline with Google Gemini Vision and Tesseract OCR to digitize handwritten Hindi and English registers with human-in-the-loop verification.',
      'Added bilingual Hindi/English customer search with Devanagari transliteration and phonetic fallback.',
      'Implemented morning and evening split-shift procurement tracking, date-effective Cow/Buffalo rates, and automated absent/present notes.',
      'Packaged the React 18 Vite app as a cross-platform PWA and Capacitor Android APK with offline caching under 650 KB gzip.',
      'Built 1-on-1 admin-customer support chat with unread badges, quick replies, and message search.',
      'Secured Admin and Customer portals using Spring Security 6, stateless JWT, BCrypt hashing, and atomic MongoDB sequence generators.',
      'Deployed on AWS EC2 using GitHub Actions for automated deployment and wrote 12 JUnit tests.',
    ],
    technologies: [
      'Java 21',
      'Spring Boot 3',
      'React 18',
      'Vite',
      'MongoDB Atlas',
      'Gemini Vision & OCR',
      'Capacitor Android APK',
      'Spring Security 6',
      'AWS EC2 & S3',
      'GitHub Actions',
      'JUnit 5',
    ],
    githubUrl: 'https://github.com/parthsharma1-art/MilkManagementSystem-Frontend',
    demoUrl: 'https://milk-management-system1.vercel.app/',
    architectureSummary:
      'Spring Boot 3 backend backed by 11 MongoDB Atlas collections, atomic ID sequence generators, and BigDecimal accounting. Connected to a Vite + React 18 PWA and Capacitor Android build, deployed automatically to AWS EC2 via GitHub Actions.',
    challenges: [
      {
        problem: 'Handwritten dairy registers mix Hindi and English text and often contain messy ink or corrections.',
        solution: 'Combined Gemini Vision API and Tesseract OCR with a human-in-the-loop review screen before committing entries to the ledger.',
      },
      {
        problem: 'Monthly invoices with changing historical milk prices, cash advances, and partial payments are prone to rounding errors.',
        solution: 'Built the billing calculator strictly with Java BigDecimal and historical rate snapshots so every rupee reconciles cleanly.',
      },
      {
        problem: 'Rural dairy operators need fast lookups on slow mobile connections.',
        solution: 'Added bilingual phonetic search, Vite bundle splitting (<650 KB gzip), and PWA service worker caching.',
      },
    ],
    keyOutcomes: [
      '67 REST APIs across 14 controllers and 11 MongoDB collections',
      'Automated bilingual PDF invoices with historical rates and carried balances',
      '12 JUnit tests with automated GitHub Actions deployment to AWS EC2',
      'Works on Web, PWA, and Android APK via Capacitor',
    ],
  },
  {
    id: 'url-based-rag-system',
    title: 'URL-Based RAG System',
    subtitle: 'Retrieval-Augmented Generation using Java, Spring AI & MongoDB Atlas Vector Search',
    badge: 'AI & Vector Search',
    metrics: ['Spring AI', 'Vector Search'],
    isProfessional: false,
    description:
      'A Retrieval-Augmented Generation backend that fetches web pages, splits them into overlapping chunks, generates vector embeddings, and indexes them in MongoDB Atlas Vector Search so users can ask natural-language questions grounded directly in the source pages.',
    contributions: [
      'Built a Java and Spring AI ingestion pipeline that scrapes web pages and splits content into overlapping token chunks.',
      'Generated embeddings and stored them in MongoDB Atlas Vector Search for fast cosine similarity retrieval.',
      'Exposed clean REST APIs for URL ingestion and grounded Q&A responses.',
      'Applied similarity thresholding to pass only the most relevant source chunks into the LLM prompt, cutting down hallucinations.',
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'Spring AI',
      'MongoDB Atlas Vector Search',
      'REST APIs',
      'Embeddings',
    ],
    githubUrl: 'https://github.com/parthsharma1-art/URL-based-RAG-system',
    demoUrl: null,
    architectureSummary:
      'Spring AI ingestion and query service: incoming URLs are parsed, chunked with overlap to preserve context, embedded, and indexed in MongoDB Atlas Vector Search for top-k semantic retrieval.',
    challenges: [
      {
        problem: 'Splitting long web pages at fixed boundaries often cuts mid-sentence and breaks context.',
        solution: 'Implemented overlapping token chunking so adjacent segments retain full semantic continuity.',
      },
      {
        problem: 'Keeping LLM answers strictly tied to the ingested webpage instead of generic model knowledge.',
        solution: 'Filtered vector matches with a similarity threshold before assembling the grounded context prompt.',
      },
    ],
    keyOutcomes: [
      'Sub-second semantic retrieval using MongoDB Atlas Vector Search',
      'Grounded Q&A answers referencing ingested URL content',
      'Modular Spring AI service design ready for any LLM provider',
    ],
  },
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectData | null>(null)

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 border-t border-white/[0.07]">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
              Projects
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
              Selected work I&apos;ve built end to end.
            </h2>
          </div>
          <a
            href="https://github.com/parthsharma1-art"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-zinc-100 transition-colors"
          >
            <span>All repositories on GitHub</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Clean Project Stack */}
        <div className="space-y-6">
          {projectsData.map((project) => (
            <article
              key={project.id}
              className="surface-panel rounded-xl p-6 sm:p-7"
            >
              {/* Top Meta + Links */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-sky-400">
                    {project.badge}
                  </span>
                  {project.metrics?.map((metric) => (
                    <span
                      key={metric}
                      className="text-[11px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07]"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/25 text-xs text-zinc-300 hover:text-white transition-colors"
                    >
                      <Github size={13} />
                      <span>Code</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-semibold transition-colors"
                    >
                      <ExternalLink size={13} />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Title & Description */}
              <h3 className="text-xl sm:text-2xl font-bold text-zinc-100 mb-2">
                {project.title}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-5 max-w-3xl">
                {project.description}
              </p>

              {/* Highlights */}
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2 mb-6">
                {project.contributions.slice(0, 4).map((c, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-xs text-zinc-300 leading-relaxed"
                  >
                    <span className="text-zinc-500 mt-0.5 shrink-0">—</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              {/* Bottom Bar: Stack + Case Study Trigger */}
              <div className="pt-4 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 8).map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-zinc-400 border border-white/[0.06]"
                    >
                      {t}
                    </span>
                  ))}
                  {project.technologies.length > 8 && (
                    <span className="text-[11px] font-mono px-2 py-0.5 text-zinc-500">
                      +{project.technologies.length - 8} more
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  <span>Read case study ({project.contributions.length} points)</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
