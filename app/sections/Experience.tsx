'use client'

const experienceList = [
  {
    role: 'Junior Backend Developer',
    company: 'AetherAI Technologies LLC',
    period: 'Nov 2025 – Jul 2026',
    location: 'Remote, USA Startup',
    highlights: [
      'Built production REST APIs using Java 21, Spring Boot, and MongoDB for a US-based vehicle-rental platform.',
      'Implemented Google and Apple login using OAuth 2.0, Spring Security, and JWT with HTTP-only cookies and Redis refresh-token rotation.',
      'Built an onboarding lead flow that persists every step of a new user on the backend until the account is fully created.',
      'Developed the review and rating feature with REST APIs and input validation.',
      'Integrated Mailgun for emails and Gmail/Outlook synchronization that updates vehicle block dates automatically.',
      'Wrote Playwright end-to-end tests using Claude for signup, login, new user, and booking workflows (cancel, trip edit, draft, confirmed), including edge cases.',
      'Deployed backend services on AWS EC2, implemented file upload with S3, and monitored logs using CloudWatch.',
    ],
    tech: [
      'Java 21',
      'Spring Boot',
      'Spring Security',
      'MongoDB',
      'Redis',
      'OAuth 2.0 & JWT',
      'Mailgun',
      'Gmail / Outlook APIs',
      'Playwright',
      'AWS EC2 & S3',
      'CloudWatch',
    ],
  },
  {
    role: 'Backend Engineer Intern',
    company: 'AetherAI Technologies LLC',
    period: 'Jul 2025 – Nov 2025',
    location: 'Remote, USA Startup',
    note: 'Promoted to full-time in 4 months',
    highlights: [
      'Started as an intern and was promoted to Junior Backend Developer within four months.',
      'Contributed to Java 21 and Spring Boot REST APIs, third-party integrations, and bug fixes across the vehicle-rental backend.',
    ],
    tech: ['Java 21', 'Spring Boot', 'REST APIs', 'Git / GitHub', 'Postman', 'Jira'],
  },
]

const educationList = [
  {
    degree: 'B.Tech — Computer Science and Engineering',
    institution: 'IMS Engineering College, Ghaziabad, UP',
    period: '2022 – 2026',
    score: 'CGPA: 8.0 / 10',
    details: 'Coursework: OOP, Data Structures, DBMS, Operating Systems.',
  },
  {
    degree: 'Intermediate (Class XII – CBSE)',
    institution: 'Vidya Bhawan Public School, Baghpat, UP',
    period: '2021 – 2022',
    score: '89%',
    details: 'Physics, Chemistry, and Mathematics.',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 border-t border-white/[0.07]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
            Experience &amp; Education
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
            Where I&apos;ve worked and studied.
          </h2>
        </div>

        {/* Work Experience */}
        <div className="space-y-6 mb-14">
          {experienceList.map((exp) => (
            <div key={exp.role} className="surface-panel rounded-xl p-6 sm:p-7">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg font-bold text-zinc-100">
                      {exp.role}
                    </h3>
                    {exp.note && (
                      <span className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                        {exp.note}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-zinc-400 mt-0.5">
                    {exp.company} · <span className="text-zinc-500">{exp.location}</span>
                  </p>
                </div>
                <span className="text-xs font-mono text-zinc-400 shrink-0">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-2 mb-5">
                {exp.highlights.map((h, i) => (
                  <li key={i} className="text-sm text-zinc-300 flex items-start gap-2.5 leading-relaxed">
                    <span className="text-zinc-500 mt-0.5 shrink-0">—</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06]">
                {exp.tech.map((t) => (
                  <span
                    key={t}
                    className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-zinc-400 border border-white/[0.06]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education & Achievements Grid */}
        <div className="grid md:grid-cols-12 gap-6">
          <div className="md:col-span-7 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              Education
            </h3>
            {educationList.map((edu) => (
              <div key={edu.degree} className="surface-panel rounded-xl p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                  <h4 className="text-sm font-bold text-zinc-100">
                    {edu.degree}
                  </h4>
                  <span className="text-xs font-mono text-zinc-400">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs text-zinc-400 mb-2">
                  {edu.institution} · <span className="text-sky-400 font-mono">{edu.score}</span>
                </p>
                <p className="text-xs text-zinc-500">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>

          <div className="md:col-span-5 space-y-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-500">
              Achievements &amp; Certifications
            </h3>
            <div className="surface-panel rounded-xl p-5 space-y-3.5 text-xs text-zinc-300 leading-relaxed">
              <div>
                <p className="font-semibold text-zinc-100">Fast-Track Promotion</p>
                <p className="text-zinc-400 mt-0.5">
                  Promoted from Backend Engineer Intern to Junior Backend Developer at AetherAI Technologies within four months.
                </p>
              </div>
              <div className="pt-3 border-t border-white/[0.06]">
                <p className="font-semibold text-zinc-100">Java Programming &amp; Web Development</p>
                <p className="text-zinc-400 mt-0.5">
                  CETPA Infotech (2023)
                </p>
              </div>
              <div className="pt-3 border-t border-white/[0.06]">
                <p className="font-semibold text-zinc-100">DSA &amp; Problem Solving</p>
                <p className="text-zinc-400 mt-0.5">
                  Regular practice on LeetCode, GeeksforGeeks, and HackerRank.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
