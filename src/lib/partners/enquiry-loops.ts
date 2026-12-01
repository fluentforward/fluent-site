import type { PartnerEnquiryInput } from '@/lib/partners/enquiry-types'

const LOOPS_NOT_PROVIDED = 'Not provided'

/** Loops rejects missing or empty transactional template variables. */
export function loopsDataVariable(value: string): string {
  const trimmed = value.trim()
  return trimmed ? trimmed : LOOPS_NOT_PROVIDED
}

/** UK-readable timestamp for Loops template variables. */
export function formatPartnerEnquirySubmittedAt(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso

  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date)

  const pick = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value ?? ''

  const formatted = `${pick('day')} ${pick('month')} ${pick('year')}, ${pick('hour')}:${pick('minute')} (UK time)`
  return loopsDataVariable(formatted)
}

/** Loops transactional payload for internal partner enquiry notification. */
export function partnerEnquiryTransactionalBody(input: {
  transactionalId: string
  notifyEmail: string
  enquiry: PartnerEnquiryInput
  submittedAtIso: string
}): Record<string, unknown> {
  const { enquiry } = input
  const dataVariables = {
    replyToEmail: loopsDataVariable(enquiry.email),
    submittedAt: formatPartnerEnquirySubmittedAt(input.submittedAtIso),
    name: loopsDataVariable(enquiry.name),
    email: loopsDataVariable(enquiry.email),
    phone: loopsDataVariable(enquiry.phone || LOOPS_NOT_PROVIDED),
    company: loopsDataVariable(enquiry.company),
    website: loopsDataVariable(enquiry.website || LOOPS_NOT_PROVIDED),
    firmDescription: loopsDataVariable(enquiry.firmDescription),
    clientBase: loopsDataVariable(enquiry.clientBase),
    interest: loopsDataVariable(enquiry.interest),
    message: loopsDataVariable(enquiry.message),
  }

  for (const [key, value] of Object.entries(dataVariables)) {
    if (typeof value !== 'string' || !value.trim()) {
      throw new Error(`partner enquiry loops payload has empty dataVariable: ${key}`)
    }
  }

  return {
    email: input.notifyEmail,
    transactionalId: input.transactionalId,
    addToAudience: false,
    dataVariables,
  }
}