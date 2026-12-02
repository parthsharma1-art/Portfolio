'use client'

const habits = [
  {
    num: '01',
    title: 'Readable, maintainable code',
    desc: 'Keeping controllers, services, and React components cleanly separated so anyone on the team can jump in and ship safely.',
  },
  {
    num: '02',
    title: 'Predictable API contracts',
    desc: 'Consistent request validation, clear error responses, and thoughtful status codes keep frontend and backend in sync.',
  },
  {
    num: '03',
    title: 'Security built in early',
    desc: 'Enforcing RBAC, stateless JWT checks, OAuth 2.0 flows, and Bucket4j rate limiting before features reach production.',
  },
  {
    num: '04',
    title: 'Data integrity first',
    desc: 'Using BigDecimal for money, atomic sequences, and proper transaction boundaries so concurrent writes never corrupt state.',
  },
  {
    num: '05',
    title: 'Pragmatic performance',
    desc: 'Using Redis caching where lookups repeat and keeping frontend bundles lean so apps feel snappy on slower networks.',
  },
  {
    num: '06',
    title: 'Tested before release',
    desc: 'Writing JUnit tests for core business rules and Playwright E2E flows for critical user journeys inside CI pipelines.',
  },
]

export default function EngineeringPrinciples() {
  return (
    <section id="principles" className="py-20 px-4 sm:px-6 border-t border-white/[0.07]">
      <div className="max-w-5xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-mono uppercase tracking-wider text-sky-400 mb-2">
              How I Work
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-100 mb-3">
              Engineering habits I stick to.
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Practical defaults across Java services, databases, and frontend UI.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-white/[0.07] border-t border-b border-white/[0.07]">
            {habits.map((h) => (
              <div key={h.num} className="py-4 sm:py-5 flex items-start gap-4 sm:gap-6">
                <span className="text-xs font-mono text-zinc-500 pt-0.5 shrink-0">
                  {h.num}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-zinc-100 mb-1">
                    {h.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {h.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
