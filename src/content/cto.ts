export const ctoPageMeta = {
  title: 'Fractional Technical Leadership | FluentForward',
  description:
    'Fractional Technical Leadership from FluentForward: a company-to-company fractional AI-led CTO service with leadership calls, architecture reviews, an onboarding review, a decision log and direction for teams who already have developers.',
} as const

export const ctoCalUrl = 'https://cal.com/matthew-todd' as const

export const ctoHero = {
  eyebrow: 'Fractional Technical Leadership',
  lede:
    'A fractional AI-led CTO, delivered as a company-to-company managed service from FluentForward. A senior FluentForward AI adviser sets technical direction through agreed deliverables: leadership calls, reviews, an onboarding review and a running log of key decisions. FluentForward works with your developers on architecture, priorities and AI direction. This is not additional dev capacity.',
} as const

export const ctoAudience = {
  eyebrow: 'Who it is for',
  heading: 'Founders and leaders with developers who need clear technical direction.',
  goodFit: [
    'You have in-house or contracted developers and need architecture and prioritisation support.',
    'AI and automation matter to the business, but no one owns the technical trade-offs or keeps the direction consistent.',
    'You want structured guidance on hiring, vendors and build-vs-buy without a full-time CTO hire.',
    'You value defined deliverables: live sessions, written reviews, an onboarding review and a decision log.',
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

const directAccess =
  'Direct access in your Slack or Teams, prioritising your technical lead and developers' as const

export const ctoTiers: readonly CtoTier[] = [
  {
    id: 'advisory',
    name: 'Startup',
    price: '£4,000',
    priceNote: 'per month plus VAT',
    summary: 'Weekly leadership alignment and batched reviews for a lean engineering setup.',
    features: [
      'A weekly call with the founders or leadership to agree strategy and the week\'s technical objectives',
      directAccess,
      'Batched architecture and code-direction reviews',
      'Advice on vendor and AI platform choices',
      'An onboarding review in the first two weeks (stack, code, security and data basics)',
      'A running log of key technical decisions',
      'Remote, working hours only; advice, direction and review, not writing or shipping code',
      'On-site intensive days at £800 a day plus travel, booked as needed',
    ],
  },
  {
    id: 'partner',
    name: 'Scale',
    price: '£7,500',
    priceNote: 'per month plus VAT',
    summary: 'Higher cadence with developers, AI-led delivery practice and leadership depth.',
    premium: true,
    features: [
      'Everything in Startup, plus:',
      'Two strategy calls a week with the founders or leadership',
      'Live calls with your developers for software design and code reviews',
      'Building AI-driven development into the team (tools, workflows, standards and coaching your developers)',
      'Sprint and backlog direction',
      'Help hiring developers',
      'Technical support for investors and due diligence',
      'One on-site day a month',
    ],
  },
] as const

export const ctoTierCompare = {
  eyebrow: 'Compare tiers',
  heading: 'Same service. More depth on Scale.',
  rows: [
    {
      label: 'Strategy calls with founders or leadership',
      advisory: '1 per week',
      partner: '2 per week',
    },
    {
      label: 'Direct access in Slack or Teams',
      advisory: 'Included; prioritising your technical lead and developers',
      partner: 'Included; prioritising your technical lead and developers',
    },
    {
      label: 'Live calls with your developers (design and code review)',
      advisory: 'Not included',
      partner: 'Included',
    },
    { label: 'Architecture and code-direction reviews', advisory: 'Batched', partner: 'Batched' },
    {
      label: 'Onboarding review (first two weeks)',
      advisory: 'Stack, code, security and data basics',
      partner: 'Stack, code, security and data basics',
    },
    { label: 'Log of key technical decisions', advisory: 'Included', partner: 'Included' },
    { label: 'Vendor and AI platform advice', advisory: 'Included', partner: 'Included' },
    {
      label: 'AI-driven development in the team',
      advisory: 'Not included',
      partner: 'Tools, workflows, standards and coaching',
    },
    { label: 'Sprint and backlog direction', advisory: 'Not included', partner: 'Included' },
    { label: 'Help hiring developers', advisory: 'Not included', partner: 'Included' },
    {
      label: 'Investor and due diligence support',
      advisory: 'Not included',
      partner: 'Included',
    },
    { label: 'On-site day included each month', advisory: 'Not included', partner: 'One day' },
    {
      label: 'Extra on-site intensive days',
      advisory: '£800 a day plus travel, booked as needed',
      partner: '£800 a day plus travel, booked as needed',
    },
    {
      label: 'How we work',
      advisory: 'Remote, working hours, no on-call. Advice, direction and review; we do not write or ship code.',
      partner: 'Remote, working hours, no on-call. Advice, direction and review; we do not write or ship code.',
    },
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
        'Defined leadership deliverables: reviews, sessions, decision log, direction',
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
        'Deliverables repeat each month; the decision log and reviews carry context forward',
        'High if the hire stays; painful if they leave',
        'Depends on individuals assigned; context may reset each engagement',
      ],
    },
    {
      label: 'AI and agent direction',
      values: [
        'Core focus in reviews, sessions and vendor choices alongside architecture',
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
      body: 'Startup or Scale, based on the cadence and depth you need.',
    },
    {
      title: 'Kick off',
      body: 'FluentForward agrees session timing, sets up direct access in your Slack or Teams, and starts the onboarding review and decision log.',
    },
    {
      title: 'Deliver month to month',
      body: 'Scheduled calls, direct access, batched reviews and ongoing decision logging follow the tier you chose.',
    },
  ],
} as const

export const ctoTerms = {
  eyebrow: 'Commercial terms',
  heading: 'Clear scope, no surprises.',
  items: [
    '3-month initial term, then one month\'s notice.',
    'Billed monthly in advance.',
    'Remote by default; working hours only; no on-call or out-of-hours work.',
    'Advice, direction and review only; FluentForward does not write or ship code in your repositories.',
    'On-site intensive days at £800 a day plus travel, booked as needed (Scale includes one on-site day a month).',
    'FluentForward keeps its own methods and intellectual property. No exclusivity by default; we can agree not to take on technical leadership work for your direct competitors.',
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
        'A senior FluentForward AI adviser, as a FluentForward company-to-company managed service.',
    },
    {
      question: 'Does FluentForward write code in our repositories?',
      answer:
        'No. Deliverables are direction, reviews, the onboarding review and decision log, plus guidance through your Slack or Teams and live calls. FluentForward does not write or ship production code in your repositories.',
    },
    {
      question: 'How is this different from a consultancy project?',
      answer:
        'It is a monthly managed service with a fixed set of deliverables and a published call rhythm, not a one-off document or build phase.',
    },
    {
      question: 'Can we switch between Startup and Scale?',
      answer:
        'Yes, with one month\'s notice from either tier.',
    },
    {
      question: 'What are on-site days for?',
      answer:
        'Optional intensive days at £800 a day plus travel for workshops, leadership alignment or pairing with your team when remote is not enough. Scale includes one on-site day a month; either tier can book extra days as needed.',
    },
    {
      question: 'Who owns methods and IP? Is work exclusive?',
      answer:
        'FluentForward keeps its own methods and intellectual property, and you keep the IP in your own systems and data. There is no exclusivity by default. If it matters to you, we can agree not to take on technical leadership work for your direct competitors while we work together.',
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