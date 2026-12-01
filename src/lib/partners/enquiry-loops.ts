import type { PartnerEnquiryInput } from '@/lib/partners/enquiry-types'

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
      submittedAt: input.submittedAtIso,
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone || 'Not provided',
      company: enquiry.company,
      website: enquiry.website || 'Not provided',
      firmDescription: enquiry.firmDescription,
      clientBase: enquiry.clientBase,
      interest: enquiry.interest,
      message: enquiry.message,
      summary: [
        `Name: ${enquiry.name}`,
        `Email: ${enquiry.email}`,
        `Phone: ${enquiry.phone || 'Not provided'}`,
        `Company: ${enquiry.company}`,
        `Website: ${enquiry.website || 'Not provided'}`,
        `Interest: ${enquiry.interest}`,
        '',
        'What the firm does:',
        enquiry.firmDescription,
        '',
        'Client base:',
        enquiry.clientBase,
        '',
        'Message:',
        enquiry.message,
      ].join('\n'),
    },
  }
}