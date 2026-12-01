import { readStoredConsent } from '@/lib/cookie-consent/storage'
import { vendorEnvIds } from '@/lib/vendors/env-ids'

/** Fires after a successful partner enquiry when analytics consent is granted. No PII. */
export function trackPartnerEnquirySubmitted(): void {
  if (typeof window === 'undefined') return
  const consent = readStoredConsent()
  if (!consent?.analytics || !window.gtag || !vendorEnvIds.ga4MeasurementId) return
  window.gtag('event', 'partner_enquiry_submitted', {
    event_category: 'partners',
  })
}