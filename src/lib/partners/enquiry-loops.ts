import type { PartnerEnquiryInput } from '@/lib/partners/enquiry-types'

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

  return `${pick('day')} ${pick('month')} ${pick('year')}, ${pick('hour')}:${pick('minute')} (UK time)`
}

/** Loops transactional payload for internal partner enquiry notification. */
export function partnerEnquiryTransactionalBody(input: {
  transactionalId: string
  notifyEmail: string
  enquiry: PartnerEnquiryInput
  submittedAtIso: string
}): Record<string, unknown> {
  const { enquiry } = input
  return {
    email: input.notifyEmail,
    transactionalId: input.transactionalId,
    addToAudience: false,
    dataVariables: {
      replyToEmail: enquiry.email,
      submittedAt: formatPartnerEnquirySubmittedAt(input.submittedAtIso),
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone || 'Not provided',
      company: enquiry.company,
      website: enquiry.website || 'Not provided',
      firmDescription: enquiry.firmDescription,
      clientBase: enquiry.clientBase,
      interest: enquiry.interest,
      message: enquiry.message,
    },
  }
}