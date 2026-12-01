import assert from 'node:assert/strict'
import { test } from 'node:test'

import {
  formatPartnerEnquirySubmittedAt,
  partnerEnquiryTransactionalBody,
} from '../src/lib/partners/enquiry-loops.ts'
import {
  PARTNER_ENQUIRY_DEFAULT_NOTIFY_EMAIL,
  PARTNER_ENQUIRY_SEND_FAILURE_MESSAGE,
  partnerEnquiryConfigured,
  partnerEnquiryFieldLimits,
  partnerEnquiryNotifyEmail,
  validatePartnerEnquiryBody,
} from '../src/lib/partners/enquiry-validate.ts'

const NOW = 1_700_000_000_000

function validBody(overrides = {}) {
  return {
    name: 'Alex Morgan',
    email: 'alex@examplefirm.co.uk',
    phone: '',
    company: 'Morgan Advisory',
    website: 'https://examplefirm.co.uk',
    firmDescription: 'We advise owner-led services firms on operations.',
    clientBase: 'About 40 retainers, typically 25 to 80 staff clients.',
    interest: 'Referral',
    message: 'We hear AI agent questions monthly and want a delivery partner.',
    companyFax: '',
    formLoadedAt: NOW - 5000,
    ...overrides,
  }
}

test('accepts a valid partner enquiry', () => {
  const result = validatePartnerEnquiryBody(validBody(), NOW)
  assert.equal(result.ok, true)
  if (result.ok) {
    assert.equal(result.data.email, 'alex@examplefirm.co.uk')
    assert.equal(result.data.interest, 'Referral')
  }
})

test('rejects submissions that are too fast with form-level error', () => {
  const result = validatePartnerEnquiryBody(validBody({ formLoadedAt: NOW - 500 }), NOW)
  assert.equal(result.ok, false)
  if (!result.ok && 'errors' in result) {
    assert.match(result.errors.form, /moment/)
    assert.equal(result.status, 400)
  }
})

test('rejects missing formLoadedAt with form-level error', () => {
  const result = validatePartnerEnquiryBody(validBody({ formLoadedAt: '' }), NOW)
  assert.equal(result.ok, false)
  if (!result.ok && 'errors' in result) {
    assert.match(result.errors.form, /verified/)
    assert.equal(result.status, 400)
  }
})

test('rejects expired form sessions', () => {
  const result = validatePartnerEnquiryBody(
    validBody({ formLoadedAt: NOW - 3 * 60 * 60 * 1000 }),
    NOW,
  )
  assert.equal(result.ok, false)
  if (!result.ok && 'errors' in result) {
    assert.match(result.errors.form, /expired/)
  }
})

test('honeypot returns a silent reject marker', () => {
  const result = validatePartnerEnquiryBody(validBody({ companyFax: '02079460000' }), NOW)
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.honeypot, true)
  }
})

test('trims values to field length limits', () => {
  const longName = 'n'.repeat(partnerEnquiryFieldLimits.name + 50)
  const result = validatePartnerEnquiryBody(validBody({ name: longName }), NOW)
  assert.equal(result.ok, true)
  if (result.ok) {
    assert.equal(result.data.name.length, partnerEnquiryFieldLimits.name)
  }
})

test('partnerEnquiryConfigured needs Loops key and template only', () => {
  const prevKey = process.env.LOOPS_API_KEY
  const prevTxn = process.env.LOOPS_PARTNER_ENQUIRY_TRANSACTIONAL_ID
  const prevNotify = process.env.PARTNER_ENQUIRY_NOTIFY_EMAIL

  delete process.env.LOOPS_API_KEY
  delete process.env.LOOPS_PARTNER_ENQUIRY_TRANSACTIONAL_ID
  delete process.env.PARTNER_ENQUIRY_NOTIFY_EMAIL
  assert.equal(partnerEnquiryConfigured(), false)

  process.env.LOOPS_API_KEY = 'test-key'
  process.env.LOOPS_PARTNER_ENQUIRY_TRANSACTIONAL_ID = 'txn_test'
  assert.equal(partnerEnquiryConfigured(), true)
  assert.equal(partnerEnquiryNotifyEmail(), PARTNER_ENQUIRY_DEFAULT_NOTIFY_EMAIL)

  process.env.PARTNER_ENQUIRY_NOTIFY_EMAIL = 'custom@fluentforward.com'
  assert.equal(partnerEnquiryNotifyEmail(), 'custom@fluentforward.com')

  if (prevKey === undefined) delete process.env.LOOPS_API_KEY
  else process.env.LOOPS_API_KEY = prevKey
  if (prevTxn === undefined) delete process.env.LOOPS_PARTNER_ENQUIRY_TRANSACTIONAL_ID
  else process.env.LOOPS_PARTNER_ENQUIRY_TRANSACTIONAL_ID = prevTxn
  if (prevNotify === undefined) delete process.env.PARTNER_ENQUIRY_NOTIFY_EMAIL
  else process.env.PARTNER_ENQUIRY_NOTIFY_EMAIL = prevNotify
})

test('503 copy tells visitors to email hello without naming partner env gaps', () => {
  assert.match(PARTNER_ENQUIRY_SEND_FAILURE_MESSAGE, /hello@fluentforward\.com/)
  assert.doesNotMatch(PARTNER_ENQUIRY_SEND_FAILURE_MESSAGE, /not configured/i)
})

test('formats submittedAt in UK time for Loops', () => {
  assert.equal(
    formatPartnerEnquirySubmittedAt('2026-12-01T14:35:00.000Z'),
    '1 December 2026, 14:35 (UK time)',
  )
})

test('loops payload sets addToAudience false without summary field', () => {
  const enquiry = validatePartnerEnquiryBody(validBody(), NOW)
  assert.equal(enquiry.ok, true)
  if (!enquiry.ok) return
  const payload = partnerEnquiryTransactionalBody({
    transactionalId: 'txn_partner',
    notifyEmail: 'matthew.todd@fluentforward.com',
    enquiry: enquiry.data,
    submittedAtIso: '2026-12-01T14:35:00.000Z',
  })
  assert.equal(payload.addToAudience, false)
  assert.equal(payload.email, 'matthew.todd@fluentforward.com')
  assert.equal(payload.dataVariables.replyToEmail, 'alex@examplefirm.co.uk')
  assert.equal(payload.dataVariables.submittedAt, '1 December 2026, 14:35 (UK time)')
  assert.equal('summary' in payload.dataVariables, false)
})