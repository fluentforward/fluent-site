import { createHash } from 'node:crypto'

import { NextResponse } from 'next/server'

import { partnerEnquiryTransactionalBody } from '@/lib/partners/enquiry-loops'
import {
  partnerEnquiryConfigured,
  validatePartnerEnquiryBody,
} from '@/lib/partners/enquiry-validate'
import { loopsClientFromEnv } from '@/lib/planner/loops'
import { assertPartnerEnquiryRate } from '@/lib/partners/rate-limit'

function idempotencyKey(input: { email: string; company: string; loadedAt: number }): string {
  return createHash('sha256')
    .update(`${input.email}:${input.company}:${input.loadedAt}`)
    .digest('hex')
    .slice(0, 40)
}

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request.', fieldErrors: { form: 'Invalid request.' } },
      { status: 400 },
    )
  }

  const validation = validatePartnerEnquiryBody(body)
  if (!validation.ok) {
    if ('honeypot' in validation) {
      return NextResponse.json({ ok: true })
    }
    return NextResponse.json(
      { ok: false, error: 'Please check the form.', fieldErrors: validation.errors },
      { status: validation.status },
    )
  }

  const rate = assertPartnerEnquiryRate(request)
  if (!rate.ok) {
    return NextResponse.json({ ok: false, error: rate.message }, { status: 429 })
  }

  if (!partnerEnquiryConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Partner enquiries are not configured on this deployment yet. Email hello@fluentforward.com instead.',
        configured: false,
      },
      { status: 503 },
    )
  }

  const notifyEmail =
    process.env.PARTNER_ENQUIRY_NOTIFY_EMAIL?.trim() || 'matthew.todd@fluentforward.com'
  const transactionalId = process.env.LOOPS_PARTNER_ENQUIRY_TRANSACTIONAL_ID!.trim()
  const loops = loopsClientFromEnv()

  try {
    await loops.sendTransactional(
      partnerEnquiryTransactionalBody({
        transactionalId,
        notifyEmail,
        enquiry: validation.data,
        submittedAtIso: new Date().toISOString(),
      }),
      idempotencyKey({
        email: validation.data.email,
        company: validation.data.company,
        loadedAt: validation.data.formLoadedAt,
      }),
    )
  } catch (error) {
    console.error('[partners/enquiry]', error)
    return NextResponse.json(
      {
        ok: false,
        error:
          'We could not send your enquiry. Email hello@fluentforward.com and we will pick it up.',
      },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}