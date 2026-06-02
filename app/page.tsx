const services = [
  {
    title: 'Framer Websites',
    description:
      'Marketing sites and landing pages designed and built in Framer. Fast, responsive, and ready to convert.',
  },
  {
    title: 'Design + Development',
    description:
      'Design and development handled solo — from first sketch to live site. No handoffs, no agency overhead.',
  },
  {
    title: 'Ongoing Support',
    description:
      'Updates, new pages, and maintenance post-launch. Your site stays current after it ships.',
  },
]

const steps = [
  { n: '01', title: 'Discovery', description: 'We align on goals, audience, and scope.' },
  { n: '02', title: 'Design', description: 'Clean, conversion-focused screens.' },
  { n: '03', title: 'Build', description: 'Fast, responsive, production-ready.' },
  { n: '04', title: 'Launch', description: 'Ship, measure, iterate.' },
]

const faqs = [
  {
    q: 'What do you build?',
    a: 'Marketing sites, landing pages, and product UIs for SaaS, fintech, and AI startups.',
  },
  {
    q: 'How fast can you ship?',
    a: 'Most projects ship in 1–3 weeks.',
  },
  {
    q: "What's your stack?",
    a: 'Framer, Next.js, and Tailwind. Design and development handled solo.',
  },
  {
    q: 'Do you work with global clients?',
    a: 'Yes — I work with founders worldwide, billing in USD.',
  },
  {
    q: 'How do we start?',
    a: "Book a 15-min call and we'll scope it together.",
  },
]

const sectionClass = 'mb-16'
const h2Class = 'mb-6 text-xl font-semibold tracking-tighter'
const mutedText = 'text-neutral-600 dark:text-neutral-400'
const bodyText = 'text-neutral-800 dark:text-neutral-200'
const linkClass = `underline underline-offset-4 ${bodyText}`

export default function Page() {
  return (
    <div>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className={sectionClass}>
        <div className="flex items-center gap-2 mb-8">
          <span className="inline-block size-2 rounded-full bg-green-500" />
          <span className={`text-sm ${mutedText}`}>Available for new projects</span>
        </div>

        <h1 className="mb-4 text-4xl font-semibold tracking-tighter">
          Dinkar Sable
        </h1>

        <p className={`mb-2 font-medium tracking-tight ${bodyText}`}>
          Designer &amp; Framer Expert
        </p>

        <p className={`mb-8 leading-relaxed ${mutedText}`}>
          Design engineer shipping fast, founder-friendly websites end to end —
          design, build, launch. SaaS, fintech, and AI startups.
        </p>

        <a
          href="https://cal.com/dinkar"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Book a 15-min call →
        </a>
      </section>

      {/* ── Work ─────────────────────────────────────────── */}
      <section id="work" className={sectionClass}>
        <h2 className={h2Class}>Work</h2>

        <p className={`mb-4 leading-relaxed ${mutedText}`}>
          30+ sites shipped in 2025. View my full portfolio on Contra.
        </p>

        <a
          href="https://contra.com/dinkarhere"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          contra.com/dinkarhere →
        </a>

        <p className={`mt-6 text-sm leading-relaxed ${mutedText}`}>
          Working under NDA? Projects like BluePill AI, Aligre, and USLK Foundation
          are protected by client agreements.{' '}
          <a href="mailto:hey@dinkarsable.com" className="underline underline-offset-4">
            Email hey@dinkarsable.com
          </a>{' '}
          to request access.
        </p>
      </section>

      {/* ── Services ─────────────────────────────────────── */}
      <section id="services" className={sectionClass}>
        <h2 className={h2Class}>Services</h2>

        <div className="space-y-6">
          {services.map((s) => (
            <div key={s.title}>
              <p className={`font-medium mb-1 ${bodyText}`}>{s.title}</p>
              <p className={`text-sm leading-relaxed ${mutedText}`}>{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────── */}
      <section className={sectionClass}>
        <h2 className={h2Class}>How it works</h2>

        <ol className="space-y-4">
          {steps.map((s) => (
            <li key={s.n} className="flex gap-4">
              <span className={`font-mono text-sm tabular-nums mt-0.5 ${mutedText}`}>
                {s.n}
              </span>
              <div>
                <p className={`font-medium mb-0.5 ${bodyText}`}>{s.title}</p>
                <p className={`text-sm ${mutedText}`}>{s.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Testimonial ──────────────────────────────────── */}
      <section className={sectionClass}>
        <blockquote className="border-l-2 border-neutral-300 dark:border-neutral-700 pl-4">
          <p className={`leading-relaxed italic mb-2 ${bodyText}`}>
            &ldquo;Dinkar shipped our site fast and made it look serious. Clean,
            responsive, exactly what we needed.&rdquo;
          </p>
          <footer className={`text-sm ${mutedText}`}>
            — Founder, AI SaaS startup
          </footer>
        </blockquote>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section id="faq" className={sectionClass}>
        <h2 className={h2Class}>FAQ</h2>

        <div className="divide-y divide-neutral-200 dark:divide-neutral-800">
          {faqs.map((faq) => (
            <details key={faq.q} className="group py-1">
              <summary
                className={`cursor-pointer list-none flex items-center justify-between py-2 text-sm font-medium ${bodyText} select-none`}
              >
                {faq.q}
                <span className={`ml-4 flex-shrink-0 ${mutedText} group-open:rotate-45 transition-transform`}>
                  +
                </span>
              </summary>
              <p className={`pb-3 text-sm leading-relaxed ${mutedText}`}>
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="mb-16 pt-4 border-t border-neutral-200 dark:border-neutral-800">
        <p className={`mb-3 text-sm ${mutedText}`}>Ready to start a project?</p>
        <a
          href="https://cal.com/dinkar"
          target="_blank"
          rel="noopener noreferrer"
          className={`text-lg font-semibold tracking-tight ${linkClass}`}
        >
          Book a 15-min call →
        </a>
      </section>

    </div>
  )
}
