import { type Metadata } from 'next'

import { PartnerEnquiryForm } from '@/components/partners/PartnerEnquiryForm'
import { FaqSection } from '@/components/sections/FaqSection'
import { Card } from '@/components/ui/Card'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { AccentPhrase, Heading, Lede } from '@/components/ui/Heading'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import {
  partnerRoutes,
  partnersBenefits,
  partnersFaq,
  partnersFit,
  partnersHero,
  partnersHowItWorks,
  partnersPageMeta,
  partnersWhy,
  partnersEnquiry,
} from '@/content/partners'

const { title, description } = partnersPageMeta

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  openGraph: { title, description, url: '/partners' },
  twitter: { title, description },
}

const faqContent = {
  eyebrow: partnersFaq.eyebrow,
  heading: partnersFaq.heading,
  items: partnersFaq.items.map((item) => ({
    question: item.question,
    answer: item.answer,
  })),
}

export default function PartnersPage() {
  return (
    <>
      <Section
        tone="ink"
        className="hero-ambient overflow-hidden pt-12 pb-12 md:pt-16 md:pb-20"
      >
        <Reveal className="relative max-w-4xl">
          <Eyebrow tone="dark">{partnersHero.eyebrow}</Eyebrow>
          <Heading as="h1" size="display-sm" tone="dark" className="mt-5 md:mt-6">
            Your clients ask about AI agents. You can say <AccentPhrase>yes.</AccentPhrase>
          </Heading>
          <Lede tone="dark" className="mt-6 max-w-prose md:mt-7">
            {partnersHero.lede}
          </Lede>
        </Reveal>
      </Section>

      <Section tone="paper" border size="compact">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow>{partnersWhy.eyebrow}</Eyebrow>
            <Heading as="h2" size="sub" className="mt-6">
              {partnersWhy.heading}
            </Heading>
            <p className="mt-6 text-[0.9375rem] leading-[1.72] text-slate">{partnersWhy.body}</p>
          </Reveal>
          <Reveal delay={80}>
            <Card tone="dark" className="h-full border-line-dark">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist">
                Ownership
              </p>
              <p className="mt-4 text-[1.0625rem] leading-[1.6] text-paper">{partnersWhy.ownership}</p>
            </Card>
          </Reveal>
        </div>
      </Section>

      <Section tone="muted" border id="partner-routes" size="compact">
        <Reveal className="max-w-3xl">
          <Eyebrow>{partnerRoutes.eyebrow}</Eyebrow>
          <Heading as="h2" className="mt-6">
            {partnerRoutes.heading}
          </Heading>
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {partnerRoutes.items.map((route, index) => (
            <Reveal key={route.id} delay={index * 60}>
              <Card hover className="flex h-full flex-col">
                <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
                  {route.title}
                </p>
                <h3 className="mt-4 font-display text-[1.125rem] font-medium tracking-[-0.015em] text-ink">
                  {route.summary}
                </h3>
                <ul className="mt-6 flex flex-1 flex-col gap-3 border-t border-line pt-6 text-[0.9375rem] leading-[1.72] text-slate">
                  {route.points.map((point) => (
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
          <Eyebrow>{partnersBenefits.eyebrow}</Eyebrow>
          <Heading as="h2" className="mt-6">
            {partnersBenefits.heading}
          </Heading>
        </Reveal>
        <ul className="mt-10 grid gap-4 md:grid-cols-2">
          {partnersBenefits.items.map((item, index) => (
            <Reveal key={item} delay={index * 40}>
              <li className="rounded-card border border-line bg-paper p-6 text-[0.9375rem] leading-[1.72] text-slate md:p-7">
                {item}
              </li>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section tone="muted" border id="how-partnerships-work" size="compact">
        <Reveal className="max-w-3xl">
          <Eyebrow>{partnersHowItWorks.eyebrow}</Eyebrow>
          <Heading as="h2" className="mt-6">
            {partnersHowItWorks.heading}
          </Heading>
        </Reveal>
        <ol className="mt-12 border-t border-line">
          {partnersHowItWorks.steps.map((step, index) => (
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

      <Section tone="paper" border size="compact">
        <Reveal className="max-w-3xl">
          <Eyebrow>{partnersFit.eyebrow}</Eyebrow>
          <Heading as="h2" className="mt-6">
            {partnersFit.heading}
          </Heading>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <Reveal delay={40}>
            <Card className="h-full">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">A good fit</p>
              <ul className="mt-5 flex flex-col gap-3 text-[0.9375rem] leading-[1.72] text-slate">
                {partnersFit.goodFit.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Card>
          </Reveal>
          <Reveal delay={80}>
            <Card className="h-full border-line bg-paper-2/60">
              <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">Less suited</p>
              <ul className="mt-5 flex flex-col gap-3 text-[0.9375rem] leading-[1.72] text-slate">
                {partnersFit.notFit.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </Section>

      <FaqSection content={faqContent} size="compact" />

      <Section tone="muted" border id="partner-enquiry" size="compact">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
          <Reveal>
            <Eyebrow>{partnersEnquiry.eyebrow}</Eyebrow>
            <Heading as="h2" size="sub" className="mt-6">
              {partnersEnquiry.heading}
            </Heading>
            <Lede className="mt-5">{partnersEnquiry.lede}</Lede>
          </Reveal>
          <Reveal delay={80}>
            <PartnerEnquiryForm />
          </Reveal>
        </div>
      </Section>
    </>
  )
}