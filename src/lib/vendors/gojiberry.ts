import type { StoredCookieConsent } from '@/lib/cookie-consent/types'

/** Verbatim Gojiberry wv.js URL (uid/aid from vendor). */
export const GOJIBERRY_WV_SRC =
  'https://visitor.wv.gojiberry.ai/wv.js?uid=82135&aid=47708'

export const GOJIBERRY_SCRIPT_ID = 'ff-gojiberry-wv'

declare global {
  interface Window {
    GojiberryVisitors?: {
      init?: () => void
      initCalled?: boolean
    }
  }
}

let gojiberryInitInFlight: Promise<void> | null = null
let gojiberryInitCompleted = false

/** Public marketing site routes only (exclude internal tooling and mockups). */
export function isGojiberryPublicRoute(): boolean {
  if (typeof window === 'undefined') return false
  const path = window.location.pathname
  return !path.startsWith('/internal') && !path.startsWith('/mockup')
}

function ensureGojiberryScript(): Promise<void> {
  const existing = document.getElementById(GOJIBERRY_SCRIPT_ID)
  if (existing) {
    return existing.getAttribute('data-loaded') === 'true'
      ? Promise.resolve()
      : new Promise((resolve, reject) => {
          existing.addEventListener('load', () => resolve(), { once: true })
          existing.addEventListener(
            'error',
            () => reject(new Error('Gojiberry script failed to load')),
            { once: true },
          )
        })
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.async = true
    script.src = GOJIBERRY_WV_SRC
    script.id = GOJIBERRY_SCRIPT_ID
    script.onload = () => {
      script.setAttribute('data-loaded', 'true')
      resolve()
    }
    script.onerror = () => reject(new Error('Gojiberry script failed to load'))
    document.head.appendChild(script)
  })
}

/**
 * Loads wv.js once and calls init() once when marketing consent is granted.
 * No-op on essential-only or before a choice. Vendor provides no de-init;
 * if consent is withdrawn the script may remain in the page for that session.
 */
export function applyGojiberryVisitorConsent(
  consent: StoredCookieConsent | null,
): void {
  if (!consent?.marketing || !isGojiberryPublicRoute()) return
  if (gojiberryInitCompleted) return
  if (gojiberryInitInFlight) return

  gojiberryInitInFlight = ensureGojiberryScript()
    .then(() => {
      window.GojiberryVisitors?.init?.()
      gojiberryInitCompleted = true
    })
    .catch(() => {
      gojiberryInitInFlight = null
    })
}

/** Test helper: reset module state between assertions. */
export function resetGojiberryVisitorStateForTests(): void {
  gojiberryInitInFlight = null
  gojiberryInitCompleted = false
}