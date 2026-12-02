'use client'

const stats = [
  { figure: '1 Year', label: 'US startup production experience at AetherAI' },
  { figure: '4 Months', label: 'Time from intern to full-time promotion' },
  { figure: '155+ APIs', label: 'Built across Recruitment & Dairy SaaS apps' },
  { figure: '8.0 / 10', label: 'B.Tech CSE CGPA at IMS Engineering College' },
]

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 border-t border-white/[0.07]">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Heading */}
          <div className="lg:col-span-4">
            <p className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
              About
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100">
              A bit about my work and background.
            </h2>
          </div>

          {/* Right Narrative + Plain Metrics */}
          <div className="lg:col-span-8 space-y-6">
            <div className="space-y-4 text-zinc-300 text-[15px] leading-relaxed">
              <p>
                I started at <strong className="text-white font-semibold">AetherAI Technologies</strong> as a Backend Engineer Intern in July 2025 and moved into a full-time <strong className="text-white font-semibold">Junior Backend Developer</strong> role four months later. Working remotely with a US team, I built Java 21 and Spring Boot REST APIs for a vehicle-rental platform, wired up Google and Apple OAuth 2.0 login with Redis refresh-token rotation, and automated availability sync with Gmail, Outlook, and Mailgun.
              </p>
              <p>
                Alongside startup work, I enjoy building full-stack products from scratch with React.js on the frontend and Spring Boot on the backend. My two biggest personal builds — an <strong className="text-white font-semibold">88-API AI Recruitment SaaS</strong> and a <strong className="text-white font-semibold">67-API bilingual Milk Management System</strong> — taught me how to balance clean API design, payment/invoice accuracy, automated JUnit &amp; Playwright tests, and CI/CD deployments on AWS.
              </p>
              <p className="text-zinc-400">
                I completed my B.Tech in Computer Science and Engineering in 2026 and I&apos;m actively looking for a <span className="text-sky-400 font-medium">Full Stack Java Developer</span> or <span className="text-sky-400 font-medium">Software Developer</span> role.
              </p>
            </div>

            {/* Clean Typographic Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/[0.07]">
              {stats.map((s) => (
                <div key={s.figure}>
                  <p className="text-xl sm:text-2xl font-bold text-zinc-100 tracking-tight">
                    {s.figure}
                  </p>
                  <p className="text-xs text-zinc-400 mt-1 leading-snug">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
