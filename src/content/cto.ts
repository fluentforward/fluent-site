export const ctoPageMeta = {
  title: 'Fractional AI-led CTO | FluentForward',
  description:
    'FluentForward\'s Fractional AI-led CTO is a company-to-company managed service: roadmaps, architecture reviews, leadership reports and decision guidance for teams who already have developers.',
} as const

export const ctoCalUrl = 'https://cal.com/matthew-todd' as const

export const ctoHero = {
  eyebrow: 'Fractional CTO',
  lede:
    'A company-to-company managed service from FluentForward. A senior FluentForward AI adviser leads technical direction through agreed deliverables: sessions, reviews, roadmaps and reports. We advise alongside your developers. This is not additional dev capacity.',
} as const

export const ctoAudience = {
  eyebrow: 'Who it is for',
  heading: 'Founders and leaders with developers who need clear technical direction.',
  goodFit: [
    'You have in-house or contracted developers and need architecture and prioritisation support.',
    'AI and automation are on the roadmap but no one owns trade-offs and a written plan day to day.',
    'You want structured guidance on hiring, vendors and build-vs-buy without a full-time CTO hire.',
    'You value defined deliverables: live sessions, written reviews and a refreshed roadmap.',
  ],
  lessSuited: [
    'You need extra developers to ship features (see the 10-Day Agent Build for scoped agent delivery).',
    'You want someone to write production code full time in your repo.',
    'You need 24/7 on-call or out-of-hours incident cover.',
  ],
} as const

export type CtoTier = {
  id: 'advisory' | 'partner'
  name: string
  price: string
  priceNote: string
  summary: string
  features: readonly string[]
  premium?: boolean
}

export const ctoTiers: readonly CtoTier[] = [
  {
    id: 'advisory',
    name: 'CTO Advisory',
    price: '£4,000',
    priceNote: 'per month plus VAT',
    summary: 'Weekly leadership session and batched reviews for a lean engineering setup.',
    features: [
      'One scheduled tech-lead session each week',
      'Batched architecture and code-direction reviews',
      '90-day AI and tech roadmap, refreshed monthly',
      'Async written guidance by the next working day',
    ],
  },
  {
    id: 'partner',
    name: 'CTO Partner',
    price: '£7,500',
    priceNote: 'per month plus VAT',
    summary: 'Higher cadence, richer reporting and faster written turnaround.',
    premium: true,
    features: [
      'Everything in CTO Advisory',
      'Two scheduled tech-lead sessions each week',
      'Sprint and backlog direction: written reviews and recommendations',
      'Guidance on hiring and vendor decisions',
      'Monthly leadership report',
      'Same-day written replies for urgent items',
    ],
  },
] as const

export const ctoTierCompare = {
  eyebrow: 'Advisory vs Partner',
  heading: 'Same service. More deliverables on Partner.',
  rows: [
    { label: 'Live tech-lead sessions', advisory: '1 per week', partner: '2 per week' },
    { label: 'Architecture and code-direction reviews', advisory: 'Batched', partner: 'Batched, higher priority' },
    { label: '90-day AI and tech roadmap', advisory: 'Refreshed monthly', partner: 'Refreshed monthly' },
    { label: 'Sprint and backlog direction', advisory: 'Light touch', partner: 'Regular written guidance' },
    { label: 'Hiring and vendor guidance', advisory: 'On request', partner: 'Ongoing' },
    { label: 'Leadership report', advisory: 'Not included', partner: 'Monthly' },
    { label: 'Async response time', advisory: 'Next working day', partner: 'Same day for urgent items' },
  ],
} as const

export const ctoModelCompare = {
  eyebrow: 'How it compares',
  heading: 'Managed service vs other ways to get technical leadership.',
  intro:
    'Qualitative differences only. Your context, team size and risk tolerance decide what fits.',
  columns: ['FluentForward managed service', 'Full-time hire', 'Contractor or agency'] as const,
  rows: [
    {
      label: 'Primary role',
      values: [
        'Defined leadership deliverables: roadmap, reviews, reports, decision guidance',
        'Employed executive owning the function',
        'Delivers scoped work or staff augmentation',
      ],
    },
    {
      label: 'Relationship',
      values: [
        'Company-to-company monthly service agreement with FluentForward',
        'Employment contract, benefits and management load',
        'Statement of work, time box or ticket queue',
      ],
    },
    {
      label: 'Best when',
      values: [
        'You have developers and want senior judgment as a managed service, not a personal hire',
        'Volume and risk justify a permanent executive seat',
        'You need hands to build, not a supplier-owned leadership cadence',
      ],
    },
    {
      label: 'Continuity',
      values: [
        'Deliverables repeat each month; roadmap and reports carry context forward',
        'High if the hire stays; painful if they leave',
        'Depends on individuals assigned; context may reset each engagement',
      ],
    },
    {
      label: 'AI and agent direction',
      values: [
        'Core focus in roadmap, reviews and reports alongside architecture',
        'Varies with the individual you hire',
        'Usually implementation-led unless scoped explicitly',
      ],
    },
  ],
} as const

export const ctoHowItWorks = {
  eyebrow: 'How it works',
  heading: 'From fit call to monthly deliverables in four steps.',
  steps: [
    {
      title: 'Book a call',
      body: 'We talk through your stack, delivery setup and whether the managed service fits. No obligation.',
    },
    {
      title: 'Choose a tier',
      body: 'Advisory or Partner, based on the cadence and depth of deliverables you need.',
    },
    {
      title: 'Kick off',
      body: 'FluentForward agrees channels for sessions and written work, reviews material you share, and publishes the first 90-day roadmap.',
    },
    {
      title: 'Deliver month to month',
      body: 'Scheduled sessions, batched reviews, async guidance and roadmap refresh follow the tier you chose.',
    },
  ],
} as const

export const ctoTerms = {
  eyebrow: 'Commercial terms',
  heading: 'Clear scope, no surprises.',
  items: [
    '3-month initial term, then one month\'s notice.',
    'Billed monthly in advance.',
    'No on-call or out-of-hours work.',
    'Prices shown plus VAT.',
  ],
} as const

export const ctoWiderOffer = {
  body:
    'When you need a scoped agent built and run, FluentForward delivers through the 10-Day Agent Build and Agent Care.',
  ownership:
    'You own your data, processes and outputs. We host, run and improve the agents.',
} as const

export const ctoFaq = {
  eyebrow: 'FAQ',
  heading: 'Common questions.',
  items: [
    {
      question: 'Who delivers the service?',
      answer:
        'A senior FluentForward AI adviser, led by FluentForward. We assign the right person for your context and may bring in specialists where needed. Delivery stays with FluentForward throughout.',
    },
    {
      question: 'Does FluentForward write code in our repositories?',
      answer:
        'No. The service is leadership deliverables: direction, reviews, roadmaps and reports. We may reference code and architecture you share, but we are not hired as extra delivery capacity.',
    },
    {
      question: 'How is this different from a consultancy project?',
      answer:
        'It is a monthly managed service with a fixed set of deliverables and a published session rhythm, not a one-off document or build phase.',
    },
    {
      question: 'Can we switch between Advisory and Partner?',
      answer:
        'Yes, with one month\'s notice from either tier.',
    },
    {
      question: 'What tools and stacks do you work with?',
      answer:
        'We work with the stack and SDLC you already use. The focus is judgment, prioritisation and AI direction in our deliverables, not mandating a greenfield platform.',
    },
    {
      question: 'Is this the same as Agent Care?',
      answer:
        'No. Agent Care looks after live agents FluentForward has built for you. Fractional AI-led CTO is a separate managed service for technical direction alongside your own developers. The two can coexist if you use both offers.',
    },
  ],
} as const

export const ctoCta = {
  eyebrow: 'Next step',
  heading: 'Book a call to see if fractional CTO fits.',
  lede:
    'A short conversation on your goals and tier fit. No pitch deck required.',
  button: 'Book a call',
} as const