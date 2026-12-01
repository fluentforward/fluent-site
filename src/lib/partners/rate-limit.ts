import { createHash } from 'node:crypto'

import { clientIp } from '@/lib/planner/ids'

type Bucket = { count: number; resetAt: number }

const HOUR_MS = 60 * 60 * 1000
const LIMIT_PER_HOUR = 8

const buckets = new Map<string, Bucket>()

function ipKey(request: Request): string | null {
  const ip = clientIp(request)
  if (!ip) return null
  const salt = process.env.PLANNER_PDF_SIGNING_SECRET || process.env.CRON_SECRET || 'ff-partners'
  return createHash('sha256').update(`${salt}:${ip}`).digest('hex')
}

export function assertPartnerEnquiryRate(request: Request): { ok: true } | { ok: false; message: string } {
  const key = ipKey(request)
  if (!key) return { ok: true }

  const now = Date.now()
  const existing = buckets.get(key)
  if (!existing || existing.resetAt <= now) {
    buckets.set(key, { count: 1, resetAt: now + HOUR_MS })
    return { ok: true }
  }

  if (existing.count >= LIMIT_PER_HOUR) {
    return {
      ok: false,
      message: 'Too many enquiries from this connection. Try again in a little while.',
    }
  }

  existing.count += 1
  buckets.set(key, existing)
  return { ok: true }
}

/** Test helper */
export function resetPartnerEnquiryRateForTests(): void {
  buckets.clear()
}