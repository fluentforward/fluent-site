export type FaqAnswer =
  | string
  | {
      before: string
      link: { href: string; label: string }
      after: string
    }

export function faqAnswerText(answer: FaqAnswer): string {
  if (typeof answer === 'string') return answer
  return `${answer.before}${answer.link.label}${answer.after}`
}

export const faq = {
  eyebrow: 'Common questions',
  heading: 'The things people ask on the first call.',
  items: [
    {
      question: 'Where do we start?',
      answer:
        'Book a short scoping call. You describe the problem; we say what an agent would do, what it connects to, and whether 10 working days is realistic.',
    },
    {
      question: 'Do you build?',
      answer:
        'Yes. The 10-Day Agent Build is fixed scope, agreed in writing, hosted and run by us. Your firm owns the data, processes and outputs.',
    },
    {
      question: 'Are you tied to a vendor?',
      answer:
        'No. We are not reselling anyone’s licences and there is no platform we are obliged to steer you towards.',
    },
    {
      question: 'How do we know it’s working?',
      answer:
        'You agree what “working” means before build starts. Agent Care keeps monitoring and improvements honest after go-live. We do not invent proof points.',
    },
    {
      question: 'What tools do you build with?',
      answer:
        'Whatever fits the problem. Sometimes the right answer is a rule change rather than software at all.',
    },
    {
      question: 'Will our data be used to train anything?',
      answer:
        'No. Your data is used to do your work. It is not pooled, sold, or fed into a model for anyone else’s benefit. Specifics go in the engagement agreement.',
    },
    {
      question: 'Why are your prices not on the site?',
      answer:
        'Because a published number would be wrong for most firms who read it. Build work and Agent Care are agreed in writing before they start.',
    },
  ],
} as const