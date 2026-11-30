import Link from 'next/link'

import { ScopeLink } from '@/components/booking/ScopeLink'
import { buttonClasses } from '@/components/ui/button-classes'
import { Container } from '@/components/ui/Container'

import { HOME_PROOF_ENABLED } from './flags'
import { Eyebrow, FOOTNOTE, OWNERSHIP } from './Mark'
import { Strike } from './Strike'

/* ───────────── Terms ───────────── */

const TERMS = [
  ['The job', 'Your problem, not our pitch.', 'We build what you ask for, scoped in writing.'],
  ['The time', 'Fast.', 'Live in 10 working days*, not a six-month programme.'],
  ['The effort', 'Done for you.', 'We build, host and maintain it. Your team just uses it.'],
  ['The upkeep', 'It keeps working.', 'Agent Care catches drift and keeps improving it.'],
  ['The cost', 'Clear cost.', 'Fixed price to build, monthly per agent to run. No day rates.'],
] as const

export function Terms() {
  return (
    <section className="ffh-section-pad bg-paper text-ink" aria-labelledby="terms-title">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow tone="light">Why firms choose this</Eyebrow>
            <h2 id="terms-title" className="ffh-h2-long mt-5">
              <span className="ffh-line">
                No <Strike>diagnosis phase</Strike>.
              </span>{' '}
              <span className="ffh-line">
                No <Strike delay={450}>decks</Strike>.
              </span>{' '}
              <span className="ffh-line">
                A working <span className="text-accent">agent.</span>
              </span>
            </h2>
            <p className="text-lede mt-7 max-w-[40ch] text-slate">
              You don&apos;t pay us to tell you what is wrong. You tell us what you need, and we
              build it, run it and keep it improving.
            </p>
          </div>
          <div>
            <dl className="ffh-terms">
              {TERMS.map(([key, title, body]) => (
                <div key={key} className="ffh-term">
                  <dt>
                    <span className="ffh-mono block text-mist-d">{key}</span>
                    <span className="ffh-term-title">{title}</span>
                  </dt>
                  <dd>{body}</dd>
                </div>
              ))}
            </dl>
            <p className="ffh-footnote mt-6 max-w-[52ch] text-mist-d">* {FOOTNOTE}</p>
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ───────────── Security ───────────── */

const SPEC = [
  ['Ownership', 'Your data, processes and outputs are yours.'],
  [
    'Hosting',
    'We host and run your agents on our platform so we can monitor and improve them. If you build on Microsoft Copilot Studio, the agent runs inside your own Microsoft 365.',
  ],
  ['Separation', 'Your data is kept separate from every other client.'],
  ['Leaving', 'Your data, processes and outputs are exportable when you leave.'],
  ['Certification', 'Cyber Essentials certified (November 2026).'],
] as const

export function Security() {
  return (
    <section id="security" className="ffh-section-pad bg-ink text-paper" aria-labelledby="security-title">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="flex flex-col">
            <Eyebrow>Security and data</Eyebrow>
            <h2 id="security-title" className="text-section mt-5 max-w-[12ch]">
              Your data stays <span className="text-accent">yours.</span>
            </h2>
            <blockquote className="ffh-own mt-10">
              <p>{OWNERSHIP}</p>
            </blockquote>
            <Link
              href="/privacy"
              prefetch={false}
              className="mt-8 inline-flex w-fit items-center gap-2 text-paper underline decoration-white/30 underline-offset-[6px] transition-colors hover:decoration-white"
            >
              How we handle your data <span aria-hidden="true">→</span>
            </Link>
          </div>
          <dl className="ffh-spec">
            {SPEC.map(([key, value]) => (
              <div key={key}>
                <dt className="ffh-mono">{key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  )
}

/* ───────────── Proof and fit ───────────── */

function HomeFit() {
  return (
    <div id="fit">
      <Eyebrow tone="light">Who it is for</Eyebrow>
      <h3 id="fit-title" className="text-sub mt-5 max-w-[22ch]">
        Owner-led services firms of about 20 to 200 people. UK first.
      </h3>
      <ul className="ffh-fit mt-6">
        <li>Agencies and consultancies</li>
        <li>Professional and managed services firms</li>
        <li>Legal and finance, including trusts and regulated professional services</li>
      </ul>
      <h3 className="mt-12 text-[1.125rem] font-semibold tracking-[-0.015em]">Where we draw the line</h3>
      <ul className="ffh-fit is-not mt-4">
        <li>SaaS or product-core businesses</li>
        <li>Teams under about 10 people</li>
        <li>Anyone buying a chatbot licence or day-rate developers</li>
      </ul>
    </div>
  )
}

const BEFORE_AGENTS = [
  {
    title: 'Energy services firm.',
    body: "Their CRM, spreadsheets and inbox didn't match how they sold or delivered work. We built one system around their process, so pipeline, costings and who owns each job now sit in one place.",
    href: '/proof/energy-utilities.pdf',
  },
  {
    title: 'Mental health platform.',
    body: "Their prototype couldn't carry the product. We rebuilt it with matching, video sessions, payments and partner portals, and the founders went on to secure funding.",
    href: '/proof/healthcare.pdf',
  },
] as const

function BeforeAgentsStrip() {
  return (
    <div className="ffh-before-agents mt-10">
      <p className="ffh-mono text-mist-d">Before agents</p>
      <p className="mt-3 max-w-[52ch] text-[0.9375rem] leading-relaxed text-slate">
        We have been building software for growing businesses for more than a decade. Two of those
        engagements, written up:
      </p>
      <ul className="mt-6 space-y-5">
        {BEFORE_AGENTS.map((row) => (
          <li key={row.href} className="ffh-before-row">
            <p className="text-[0.9375rem] leading-relaxed text-slate">
              <span className="font-semibold text-ink">{row.title}</span> {row.body}{' '}
              <Link
                href={row.href}
                prefetch={false}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline decoration-accent/35 underline-offset-[5px] transition-colors hover:decoration-accent"
              >
                Read the case
              </Link>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** In-build case study; gated by {@link HOME_PROOF_ENABLED} on the parent. */
function HomeProofCase() {
  return (
    <div>
      <Eyebrow tone="light">Proof</Eyebrow>
      <h2 id="proof-title" className="text-section mt-5 max-w-[12ch]">
        Proof, not <span className="text-accent">promises.</span>
      </h2>
      <p className="text-lede mt-6 max-w-[46ch] text-slate">
        What we are building now, and what we have built before. We publish results once they are
        measured, not before.
      </p>
      <article className="ffh-case mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="ffh-mono text-mist-d">Legal services</span>
          <span className="ffh-tag ffh-tag-light">In build</span>
        </div>
        <p className="mt-5 text-[1.5rem] font-semibold leading-tight tracking-[-0.025em]">
          A management insights agent for a UK legal services firm
        </p>
        <dl className="ffh-case-grid">
          <div>
            <dt>The problem they brought</dt>
            <dd>
              Management information sat in four places: call recordings, the CRM, a SQL data
              warehouse and email. Getting a straight answer meant going to each one, and the existing
              dashboards were hard to keep up to date.
            </dd>
          </div>
          <div>
            <dt>The agent</dt>
            <dd>
              One agent that approved managers can ask for insights and reports in plain English.
              Behind it sit defined skills, such as client summaries, pipeline reporting and call
              insights.
            </dd>
          </div>
          <div>
            <dt>How it is built</dt>
            <dd>
              Built with their IT team inside their own Microsoft 365, using the data connections they
              already had. The agent, the data and the know-how stay with them.
            </dd>
          </div>
          <div>
            <dt>Where it is now</dt>
            <dd>
              Build started in November 2026. The agent is connected to their data and the first
              reports are being built and tested with the team. We will add results here once they
              have used it.
            </dd>
          </div>
        </dl>
      </article>
      <BeforeAgentsStrip />
    </div>
  )
}

export function ProofAndFit() {
  if (!HOME_PROOF_ENABLED) {
    return (
      <section id="proof" className="ffh-section-pad bg-paper text-ink" aria-labelledby="fit-title">
        <Container>
          <HomeFit />
        </Container>
      </section>
    )
  }

  return (
    <section id="proof" className="ffh-section-pad bg-paper text-ink" aria-labelledby="proof-title">
      <Container>
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-20">
          <HomeProofCase />
          <div className="lg:pt-3">
            <HomeFit />
          </div>
        </div>
      </Container>
    </section>
  )
}

/* ───────────── Close ───────────── */

export function Close() {
  return (
    <section id="close" className="ffh-close" aria-labelledby="close-title">
      <Container className="relative py-28 md:py-40">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
          <div>
            <h2 id="close-title" className="ffh-close-title max-w-[12ch]">
              Got a problem an agent should <span className="text-accent">solve?</span>
            </h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ScopeLink className={buttonClasses('primary')}>Scope your agent</ScopeLink>
            </div>
            <p className="mt-5 max-w-[40ch] text-mist">
              If an agent is the wrong answer, we&apos;ll tell you on the call.
            </p>
          </div>
          <div className="ffh-call">
            <p className="ffh-mono pb-1 pt-5 text-mist">On the scoping call</p>
            <ol>
              <li>You tell us the problem or process you want an agent to take on.</li>
              <li>We tell you what the agent would do, what it connects to and what stays with a person.</li>
              <li>We tell you whether 10 working days is realistic.</li>
            </ol>
          </div>
        </div>
      </Container>
    </section>
  )
}
