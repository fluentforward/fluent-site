export const ctoPageMeta = {
  title: 'Fractional AI-led CTO | FluentForward',
  description:
    'Senior AI-led technical leadership for founders and teams who already have developers. Matt Todd leads your people on architecture, AI direction and delivery, not as extra dev capacity.',
} as const

export const ctoCalUrl = 'https://cal.com/matthew-todd' as const

export const ctoHero = {
  eyebrow: 'Fractional CTO',
  lede:
    'Matt Todd acts as your senior AI adviser and technical lead. He works with your existing developers on architecture, priorities and AI direction. This is leadership for your team, not additional delivery capacity.',
} as const

export const ctoAudience = {
  eyebrow: 'Who it is for',
  heading: 'Founders and leaders with developers who need a steady technical head.',
  goodFit: [
    'You have in-house or contracted developers and need clear technical direction.',
    'AI and automation are on the roadmap but no one owns architecture and trade-offs day to day.',
    'You want a senior voice in hiring, vendors and build-vs-buy without hiring a full-time CTO.',
    'You value fast, written async guidance alongside focused live sessions.',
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
    summary: 'Weekly technical leadership and batched reviews for a lean team.',
    features: [
      'One tech-lead session each week',
      'Batched architecture and code-direction reviews',
      '90-day AI and tech roadmap, refreshed monthly',
      'Async replies by the next working day',
    ],
  },
  {
    id: 'partner',
    name: 'CTO Partner',
    price: '£7,500',
    priceNote: 'per month plus VAT',
    summary: 'Deeper embedding for faster decisions and executive visibility.',
    premium: true,
    features: [
      'Everything in CTO Advisory',
      'Two tech-lead sessions each week',
      'Sprint and backlog direction with your leads',
      'Input on hiring and vendor decisions',
      'Monthly leadership report',
      'Same-day replies for urgent items',
    ],
  },
] as const

export const ctoTierCompare = {
  eyebrow: 'Advisory vs Partner',
  heading: 'Same senior lead. Different depth and cadence.',
  rows: [
    { label: 'Live tech-lead sessions', advisory: '1 per week', partner: '2 per week' },
    { label: 'Architecture and code-direction reviews', advisory: 'Batched', partner: 'Batched, higher priority' },
    { label: '90-day AI and tech roadmap', advisory: 'Refreshed monthly', partner: 'Refreshed monthly' },
    { label: 'Sprint and backlog direction', advisory: 'Light touch', partner: 'Regular, with your leads' },
    { label: 'Hiring and vendor input', advisory: 'On request', partner: 'Ongoing' },
    { label: 'Leadership report', advisory: 'Not included', partner: 'Monthly' },
    { label: 'Async response time', advisory: 'Next working day', partner: 'Same day for urgent items' },
  ],
} as const

export const ctoModelCompare = {
  eyebrow: 'How it compares',
  heading: 'Fractional CTO vs other ways to get technical leadership.',
  intro:
    'Qualitative differences only. Your context, team size and risk tolerance decide what fits.',
  columns: ['Fractional CTO', 'Full-time hire', 'Contractor or agency'] as const,
  rows: [
    {
      label: 'Primary role',
      values: [
        'Leads your developers and sets direction',
        'Employed executive owning the function',
        'Delivers scoped work or staff augmentation',
      ],
    },
    {
      label: 'Relationship',
      values: [
        'Ongoing advisory retainer with Matt Todd',
        'Employment contract, benefits and management load',
        'Statement of work, time box or ticket queue',
      ],
    },
    {
      label: 'Best when',
      values: [
        'You have developers and need senior judgment without a full exec hire',
        'Volume and risk justify a permanent seat at the top table',
        'You need hands to build, not someone to steer your team',
      ],
    },
    {
      label: 'Continuity',
      values: [
        'Stable cadence; roadmap and context carry month to month',
        'High if the hire stays; painful if they leave',
        'Depends on individuals assigned; context may reset each engagement',
      ],
    },
    {
      label: 'AI and agent direction',
      values: [
        'Core focus alongside architecture and delivery habits',
        'Varies with the individual you hire',
        'Usually implementation-led unless scoped explicitly',
      ],
    },
  ],
} as const

export const ctoHowItWorks = {
  eyebrow: 'How it works',
  heading: 'From fit call to steady leadership in four steps.',
  steps: [
    {
      title: 'Book a call',
      body: 'We talk through your team, stack and what you need from technical leadership. No obligation.',
    },
    {
      title: 'Choose a tier',
      body: 'Advisory or Partner, based on cadence and how embedded you want the lead to be.',
    },
    {
      title: 'Kick off',
      body: 'Matt joins your existing channels, reviews the codebase and roadmap, and agrees priorities for the first 90 days.',
    },
    {
      title: 'Lead month to month',
      body: 'Sessions, reviews and async guidance continue on the tier rhythm. The roadmap refreshes monthly.',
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
      question: 'Does Matt write code in our repositories?',
      answer:
        'The offer is leadership and direction for your developers. Matt reviews architecture and code paths and may sketch approaches, but he is not hired as extra delivery capacity.',
    },
    {
      question: 'How is this different from a consultancy project?',
      answer:
        'It is a monthly leadership retainer with a regular session rhythm and async channel, not a fixed-scope document or build phase.',
    },
    {
      question: 'Can we switch between Advisory and Partner?',
      answer:
        'Yes, with one month\'s notice from either tier. Many teams start on Advisory and move up when they want more cadence.',
    },
    {
      question: 'What tools and stacks do you work with?',
      answer:
        'Matt works with your existing stack and SDLC. The focus is judgment, prioritisation and AI direction, not mandating a greenfield platform.',
    },
    {
      question: 'Is this the same as Agent Care?',
      answer:
        'No. Agent Care looks after live agents FluentForward has built for you. Fractional CTO leads your own engineering team. The two can coexist if you use both offers.',
    },
    {
      question: 'Who is Matt Todd?',
      answer:
        'Matt is FluentForward\'s founder and senior AI adviser. He has spent years helping UK services firms and product teams ship reliable software and practical AI, and he leads client developers rather than replacing them.',
    },
  ],
} as const

export const ctoCta = {
  eyebrow: 'Next step',
  heading: 'Book a call to see if fractional CTO fits.',
  lede:
    'A short conversation on your team, goals and tier fit. No pitch deck required.',
  button: 'Book a call',
} as const