import assert from 'node:assert/strict'
import { test } from 'node:test'

import { partnerEnquiryTransactionalBody } from '../src/lib/partners/enquiry-loops.ts'
import { validatePartnerEnquiryBody } from '../src/lib/partners/enquiry-validate.ts'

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

test('rejects submissions that are too fast', () => {
  const result = validatePartnerEnquiryBody(validBody({ formLoadedAt: NOW - 500 }), NOW)
  assert.equal(result.ok, false)
  if (!result.ok && 'errors' in result) {
    assert.match(result.errors.form, /moment/)
  }
})

test('honeypot returns a silent reject marker', () => {
  const result = validatePartnerEnquiryBody(validBody({ companyFax: '02079460000' }), NOW)
  assert.equal(result.ok, false)
  if (!result.ok) {
    assert.equal(result.honeypot, true)
  }
})

test('loops payload includes reply-to data and summary', () => {
  const enquiry = validatePartnerEnquiryBody(validBody(), NOW)
  assert.equal(enquiry.ok, true)
  if (!enquiry.ok) return
  const payload = partnerEnquiryTransactionalBody({
    transactionalId: 'txn_partner',
    notifyEmail: 'matthew.todd@fluentforward.com',
    enquiry: enquiry.data,
    submittedAtIso: '2026-12-01T12:00:00.000Z',
  })
  assert.equal(payload.email, 'matthew.todd@fluentforward.com')
  assert.equal(payload.dataVariables.replyToEmail, 'alex@examplefirm.co.uk')
  assert.match(String(payload.dataVariables.summary), /Interest: Referral/)
})