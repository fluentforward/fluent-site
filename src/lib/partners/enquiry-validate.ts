import type {
  PartnerEnquiryFieldErrors,
  PartnerEnquiryInput,
  PartnerEnquiryValidationResult,
  PartnerInterest,
} from '@/lib/partners/enquiry-types'

const INTEREST_VALUES: PartnerInterest[] = ['Referral', 'White label', 'Not sure yet']

const LIMITS = {
  name: 120,
  email: 254,
  phone: 40,
  company: 160,
  website: 200,
  firmDescription: 2000,
  clientBase: 500,
  message: 4000,
  companyFax: 200,
} as const

const MIN_SUBMIT_MS = 2500
const MAX_FORM_AGE_MS = 2 * 60 * 60 * 1000

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function trimString(value: unknown, max: number): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, max)
}

function parseInterest(value: unknown): PartnerInterest | null {
  const raw = typeof value === 'string' ? value.trim() : ''
  return INTEREST_VALUES.includes(raw as PartnerInterest) ? (raw as PartnerInterest) : null
}

function parseLoadedAt(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string' && value.trim()) {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) return parsed
  }
  return null
}

export function validatePartnerEnquiryBody(
  body: unknown,
  nowMs: number = Date.now(),
): PartnerEnquiryValidationResult {
  const record = body && typeof body === 'object' ? (body as Record<string, unknown>) : {}
  const errors: PartnerEnquiryFieldErrors = {}

  const companyFax = trimString(record.companyFax, LIMITS.companyFax)
  if (companyFax) {
    return { ok: false, honeypot: true }
  }

  const formLoadedAt = parseLoadedAt(record.formLoadedAt)
  if (formLoadedAt === null) {
    errors.form = 'The form could not be verified. Refresh the page and try again.'
  } else {
    const elapsed = nowMs - formLoadedAt
    if (elapsed < MIN_SUBMIT_MS) {
      errors.form = 'Please take a moment to complete the form before sending.'
    }
    if (elapsed > MAX_FORM_AGE_MS) {
      errors.form = 'This form session has expired. Refresh the page and try again.'
    }
  }

  const name = trimString(record.name, LIMITS.name)
  const email = trimString(record.email, LIMITS.email)
  const phone = trimString(record.phone, LIMITS.phone)
  const company = trimString(record.company, LIMITS.company)
  const website = trimString(record.website, LIMITS.website)
  const firmDescription = trimString(record.firmDescription, LIMITS.firmDescription)
  const clientBase = trimString(record.clientBase, LIMITS.clientBase)
  const message = trimString(record.message, LIMITS.message)
  const interest = parseInterest(record.interest)

  if (!name) errors.name = 'Enter your name.'
  if (!email || !EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.'
  if (phone && phone.length < 6) errors.phone = 'Enter a valid phone number or leave it blank.'
  if (!company) errors.company = 'Enter your company name.'
  if (!firmDescription) errors.firmDescription = 'Tell us what your firm does.'
  if (!clientBase) errors.clientBase = 'Tell us about your client base or typical client size.'
  if (!interest) errors.interest = 'Choose an option.'
  if (!message) errors.message = 'Add a short message.'

  if (Object.keys(errors).length > 0) {
    const status = errors.form ? 400 : 422
    return { ok: false, errors, status }
  }

  const data: PartnerEnquiryInput = {
    name,
    email,
    phone,
    company,
    website,
    firmDescription,
    clientBase,
    interest: interest!,
    message,
    companyFax,
    formLoadedAt: formLoadedAt!,
  }

  return { ok: true, data }
}

export const PARTNER_ENQUIRY_DEFAULT_NOTIFY_EMAIL = 'matthew.todd@fluentforward.com'

/** Inbox for partner enquiry transactional emails. Override with PARTNER_ENQUIRY_NOTIFY_EMAIL. */
export function partnerEnquiryNotifyEmail(): string {
  return process.env.PARTNER_ENQUIRY_NOTIFY_EMAIL?.trim() || PARTNER_ENQUIRY_DEFAULT_NOTIFY_EMAIL
}

export function partnerEnquiryConfigured(): boolean {
  const apiKey = process.env.LOOPS_API_KEY?.trim()
  const transactionalId = process.env.LOOPS_PARTNER_ENQUIRY_TRANSACTIONAL_ID?.trim()
  return Boolean(apiKey && transactionalId)
}

export const partnerEnquiryFieldLimits = { ...LIMITS }

export const PARTNER_ENQUIRY_SEND_FAILURE_MESSAGE =
  "We couldn't send your enquiry just now. Please email hello@fluentforward.com and we'll pick it up."