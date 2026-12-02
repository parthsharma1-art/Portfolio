'use client'

import { useState } from 'react'

type FilterKey = 'all' | 'backend' | 'frontend' | 'data-security' | 'cloud-testing'

interface SkillRow {
  id: string
  filter: FilterKey
  category: string
  skills: string[]
}

const skillRows: SkillRow[] = [
  {
    id: 'languages-frontend',
    filter: 'frontend',
    category: 'Languages & Frontend',
    skills: ['Java 21', 'SQL', 'JavaScript (ES6+)', 'React.js', 'Next.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Vite'],
  },
  {
    id: 'backend',
    filter: 'backend',
    category: 'Backend Frameworks',
    skills: ['Spring Boot', 'Spring MVC', 'Spring Data JPA', 'Hibernate', 'Spring Security', 'Spring AI', 'REST APIs'],
  },
  {
    id: 'concepts',
    filter: 'backend',
    category: 'Core Concepts',
    skills: ['Core Java', 'OOP', 'Collections', 'Exception Handling', 'Data Structures & Algorithms', 'DBMS', 'Operating Systems'],
  },
  {
    id: 'databases',
    filter: 'data-security',
    category: 'Databases & Caching',
    skills: ['MongoDB', 'MongoDB Atlas', 'MongoDB GridFS', 'MySQL', 'Redis (Caching)', 'Vector Search'],
  },
  {
    id: 'security',
    filter: 'data-security',
    category: 'Security & Auth',
    skills: ['JWT', 'OAuth 2.0 (Google & Apple)', 'RBAC', 'Refresh-Token Rotation', 'HTTP-Only Cookies', 'Rate Limiting (Bucket4j)', 'HMAC SHA-256 Webhooks'],
  },
  {
    id: 'cloud',
    filter: 'cloud-testing',
    category: 'Cloud & DevOps',
    skills: ['AWS EC2', 'AWS S3', 'AWS CloudWatch', 'Route 53', 'IAM', 'RDS', 'Lambda', 'Docker (Basic)', 'GitHub Actions (CI/CD)'],
  },
  {
    id: 'tools-testing',
    filter: 'cloud-testing',
    category: 'Testing & Tooling',
    skills: ['JUnit', 'Playwright', 'Git & GitHub', 'Maven', 'Postman', 'Jira', 'Claude', 'Cursor', 'Antigravity IDE'],
  },
]

const filterTabs: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'backend', label: 'Java & Backend' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'data-security', label: 'Data & Security' },
  { key: 'cloud-testing', label: 'AWS, Testing & Tools' },
]

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')

  const visibleRows =
    activeFilter === 'all'
      ? skillRows
      : skillRows.filter((row) => row.filter === activeFilter)

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 border-t border-white/[0.07]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
              Skills
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
              Tools and technologies I work with.
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5">
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.key
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                    isActive
                      ? 'bg-zinc-100 text-zinc-950 border-zinc-100 font-semibold'
                      : 'bg-transparent text-zinc-400 border-white/[0.08] hover:text-zinc-200 hover:border-white/20'
                  }`}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean Specification Matrix */}
        <div className="surface-panel rounded-xl divide-y divide-white/[0.06]">
          {visibleRows.map((row) => (
            <div
              key={row.id}
              className="p-5 sm:px-6 sm:py-5 grid md:grid-cols-12 gap-3 md:gap-6 items-start"
            >
              <div className="md:col-span-4">
                <h3 className="text-sm font-semibold text-zinc-200">
                  {row.category}
                </h3>
              </div>
              <div className="md:col-span-8 flex flex-wrap gap-2">
                {row.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.03] text-zinc-300 border border-white/[0.07]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
