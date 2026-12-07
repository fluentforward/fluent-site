import { type Metadata } from 'next'

import { PartnersFaqSection } from '@/components/partners/PartnersFaqSection'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { AccentPhrase, Heading, Lede } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import {
  ctoAudience,
  ctoCalUrl,
  ctoCta,
  ctoFaq,
  ctoHero,
  ctoHowItWorks,
  ctoModelCompare,
  ctoPageMeta,
  ctoTerms,
  ctoTierCompare,
  ctoTiers,
  ctoWiderOffer,
} from '@/content/cto'
import clsx from 'clsx'

const { title, description } = ctoPageMeta

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, url: '/cto' },
  twitter: { title, description },
}

function TierCompareTable() {
  return (
    <div className="mt-10 overflow-x-auto">
      <table className="w-full min-w-[32rem] border-collapse text-left text-[0.9375rem] leading-[1.72]">
        <caption className="sr-only">
          Compare Fractional Technical Leadership and Scale
        </caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="py-4 pr-4 font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
              Included
            </th>
            <th scope="col" className="py-4 px-4 font-display text-[1rem] font-medium text-ink">
              Technical leadership
            </th>
            <th scope="col" className="py-4 pl-4 font-display text-[1rem] font-medium text-ink">
              Scale
            </th>
          </tr>
        </thead>
        <tbody>
          {ctoTierCompare.rows.map((row) => (
            <tr key={row.label} className="border-b border-line">
              <th scope="row" className="py-4 pr-4 font-medium text-ink">
                {row.label}
              </th>
              <td className="py-4 px-4 text-slate">{row.advisory}</td>
              <td className="py-4 pl-4 text-slate">{row.partner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function ModelCompareTable() {
  return (
    <div className="mt-10 overflow-x-auto">
      <table className="w-full min-w-[40rem] border-collapse text-left text-[0.9375rem] leading-[1.72]">
        <caption className="sr-only">{ctoModelCompare.heading}</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="py-4 pr-4 font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
              Topic
            </th>
            {ctoModelCompare.columns.map((col) => (
              <th key={col} scope="col" className="py-4 px-3 font-display text-[0.9375rem] font-medium text-ink">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ctoModelCompare.rows.map((row) => (
            <tr key={row.label} className="border-b border-line">
              <th scope="row" className="max-w-[11rem] py-4 pr-4 font-medium text-ink">
                {row.label}
              </th>
              {row.values.map((value, index) => (
                <td key={ctoModelCompare.columns[index]} className="py-4 px-3 align-top text-slate">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function CtoPage() {
  return (
    <>
      <Section
        tone="ink"
        className="hero-ambient overflow-hidden pt-12 pb-12 md:pt-16 md:pb-20"
      >
        <Reveal className="relative max-w-4xl">
          <Eyebrow tone="dark">{ctoHero.eyebrow}</Eyebrow>
          <Heading as="h1" size="display-sm" tone="dark" className="mt-5 md:mt-6">
            Fractional AI-led CTO, <AccentPhrase>as a service.</AccentPhrase>
          </Heading>
          <Lede tone="dark" className="mt-6 max-w-prose md:mt-7">
            {ctoHero.lede}
          </Lede>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button href={ctoCalUrl} variant="onDark">
              {ctoCta.button}
            </Button>
          </div>
        </Reveal>
      </Section>

      <Section tone="paper" border size="compact" id="who-its-for">
        <Reveal className="max-w-3xl">
          <Eyebrow>{ctoAudience.eyebrow}</Eyebrow>
          <Heading as="h2" className="mt-6">
            {ctoAudience.heading}
          </Heading>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <Reveal delay={40}>
            <Card className="h-full">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">A good fit</p>
              <ul className="mt-5 flex flex-col gap-3 text-[0.9375rem] leading-[1.72] text-slate">
                {ctoAudience.goodFit.map((line) => (
                  <li key={line} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={80}>
            <Card className="h-full border-line bg-paper-2/60">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">Less suited</p>
              <ul className="mt-5 flex flex-col gap-3 text-[0.9375rem] leading-[1.72] text-slate">
                {ctoAudience.lessSuited.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section tone="muted" border id="tiers" size="compact">
        <Reveal className="max-w-3xl">
          <Eyebrow>Tiers</Eyebrow>
          <Heading as="h2" className="mt-6">
            Monthly leadership. <AccentPhrase>Priced clearly.</AccentPhrase>
          </Heading>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {ctoTiers.map((tier, index) => (
            <Reveal key={tier.id} delay={index * 60}>
              <Card
                hover
                className={clsx(
                  'flex h-full flex-col',
                  tier.premium && 'border-accent ring-1 ring-accent/25 shadow-card',
                )}
              >
                <p
                  className={clsx(
                    'font-mono text-[12px] uppercase tracking-[0.08em]',
                    tier.premium ? 'text-accent' : 'text-mist-d',
                  )}
                >
                  {tier.premium ? 'Deeper cadence' : tier.name}
                </p>
                <h3 className="mt-4 font-display text-[1.25rem] font-medium tracking-[-0.015em] text-ink">
                  {tier.name}
                </h3>
                <p className="mt-3 text-[0.9375rem] leading-[1.72] text-slate">{tier.summary}</p>
                <p className="mt-6 font-display text-[2rem] font-medium tracking-[-0.03em] text-ink">
                  {tier.price}
                  <span className="ml-2 font-mono text-[12px] font-normal uppercase tracking-[0.06em] text-mist-d">
                    {tier.priceNote}
                  </span>
                </p>
                <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-line pt-6 text-[0.9375rem] leading-[1.72] text-slate">
                  {tier.features.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="paper" border size="compact">
        <Reveal className="max-w-3xl">
          <Eyebrow>{ctoTierCompare.eyebrow}</Eyebrow>
          <Heading as="h2" className="mt-6">
            {ctoTierCompare.heading}
          </Heading>
        </Reveal>
        <Reveal delay={60}>
          <TierCompareTable />
        </Reveal>
      </Section>

      <Section tone="muted" border size="compact">
        <Reveal className="max-w-3xl">
          <Eyebrow>{ctoModelCompare.eyebrow}</Eyebrow>
          <Heading as="h2" className="mt-6">
            {ctoModelCompare.heading}
          </Heading>
          <p className="mt-6 text-[0.9375rem] leading-[1.72] text-slate">{ctoModelCompare.intro}</p>
        </Reveal>
        <Reveal delay={60}>
          <ModelCompareTable />
        </Reveal>
      </Section>

      <Section tone="paper" border id="how-it-works" size="compact">
        <Reveal className="max-w-3xl">
          <Eyebrow>{ctoHowItWorks.eyebrow}</Eyebrow>
          <Heading as="h2" className="mt-6">
            {ctoHowItWorks.heading}
          </Heading>
        </Reveal>
        <ol className="mt-12 border-t border-line">
          {ctoHowItWorks.steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 50}>
              <li className="grid gap-4 border-b border-line py-8 md:grid-cols-[4rem_1fr] md:gap-8">
                <span className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-[1.125rem] font-medium tracking-[-0.015em] text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-prose text-[0.9375rem] leading-[1.72] text-slate">{step.body}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="muted" border size="compact">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>{ctoTerms.eyebrow}</Eyebrow>
            <Heading as="h2" size="sub" className="mt-6">
              {ctoTerms.heading}
            </Heading>
            <ul className="mt-6 flex flex-col gap-3 text-[0.9375rem] leading-[1.72] text-slate">
              {ctoTerms.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80}>
            <Card tone="dark" className="h-full border-line-dark">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist">
                Wider FluentForward offer
              </p>
              <p className="mt-4 text-[1.0625rem] leading-[1.6] text-paper">{ctoWiderOffer.body}</p>
              <p className="mt-4 text-[0.9375rem] leading-[1.72] text-mist">{ctoWiderOffer.ownership}</p>
            </Card>
          </Reveal>
        </div>
      </Section>

      <PartnersFaqSection eyebrow={ctoFaq.eyebrow} heading={ctoFaq.heading} items={ctoFaq.items} />

      <Section tone="muted" border id="book" size="compact">
        <Reveal className="max-w-3xl">
          <Eyebrow>{ctoCta.eyebrow}</Eyebrow>
          <Heading as="h2" size="sub" className="mt-6">
            {ctoCta.heading}
          </Heading>
          <Lede className="mt-5">{ctoCta.lede}</Lede>
          <div className="mt-8">
            <Button href={ctoCalUrl}>{ctoCta.button}</Button>
          </div>
        </Reveal>
      </Section>
    </>
  )
}