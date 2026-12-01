export const site = {
  name: 'FluentForward',
  legalName: 'FluentForward Limited',
  url: 'https://www.fluentforward.com',
  tagline: 'AI agents for UK services firms',
  description:
    'We build, host and look after AI agents for UK services firms. Bring us a problem: we build the agent at a fixed price and keep it working under Agent Care.',
  email: 'hello@fluentforward.com',
  privacyEmail: 'privacy@fluentforward.com',
} as const

/** Default CTA for shared sections that still accept a site-wide primary link. */
export const primaryCta = {
  label: 'Scope your agent',
  href: '/contact',
} as const