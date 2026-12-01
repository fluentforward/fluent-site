const EMAIL_IN_TEXT_RE = /\S+@\S+/g

function redactEmails(value: string): string {
  return value.replace(EMAIL_IN_TEXT_RE, '[email redacted]')
}

/** Parse Loops HTTP client errors without logging payloads or raw bodies. */
export function logPartnerLoopsSendFailure(error: unknown): void {
  const raw = error instanceof Error ? error.message : String(error)
  const statusMatch = /failed: (\d{3})\b/.exec(raw)
  const status = statusMatch?.[1] ?? 'unknown'

  let detail = ''
  if (statusMatch) {
    const bodyText = raw.slice(raw.indexOf(statusMatch[0]) + statusMatch[0].length).trim()
    const jsonStart = bodyText.startsWith('{') ? bodyText : bodyText.replace(/^\d+\s*/, '')
    try {
      const json = JSON.parse(jsonStart) as Record<string, unknown>
      const message =
        typeof json.message === 'string'
          ? json.message
          : typeof json.error === 'string'
            ? json.error
            : ''
      detail = redactEmails(message).slice(0, 200)
    } catch {
      detail = redactEmails(bodyText).slice(0, 200)
    }
  }

  if (detail) {
    console.error('[partners/enquiry] loops send failed', `status=${status}`, `detail=${detail}`)
  } else {
    console.error('[partners/enquiry] loops send failed', `status=${status}`)
  }
}