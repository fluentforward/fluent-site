'use client'

import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import clsx from 'clsx'

import { partnersEnquiry } from '@/content/partners'
import { site } from '@/content/site'
import { PARTNER_ENQUIRY_SEND_FAILURE_MESSAGE } from '@/lib/partners/enquiry-validate'
import { trackPartnerEnquirySubmitted } from '@/lib/vendors/track-partners'

type FieldErrors = Record<string, string>

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

const FIELD_FOCUS_ORDER = [
  'name',
  'email',
  'phone',
  'company',
  'website',
  'firmDescription',
  'clientBase',
  'interest',
  'message',
] as const

const inputClass =
  'mt-2 w-full rounded-[14px] border border-line bg-white px-4 py-3 text-[0.9375rem] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-mist focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-steel-soft'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-2 text-sm text-ink">
      {message}
    </p>
  )
}

function RequiredHint() {
  return (
    <span className="font-normal normal-case tracking-normal text-slate"> (required)</span>
  )
}

export function PartnerEnquiryForm() {
  const formId = useId()
  const loadedAt = useRef(Date.now())
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const sendErrorRef = useRef<HTMLParagraphElement>(null)
  const formLevelRef = useRef<HTMLParagraphElement>(null)
  const [state, setState] = useState<SubmitState>('idle')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [sendError, setSendError] = useState<string | null>(null)
  const [showEmailFallback, setShowEmailFallback] = useState(false)

  useEffect(() => {
    loadedAt.current = Date.now()
  }, [])

  useLayoutEffect(() => {
    if (state === 'success') {
      successRef.current?.focus()
      return
    }
    if (state !== 'error') return

    if (sendError) {
      sendErrorRef.current?.focus()
      return
    }
    if (fieldErrors.form) {
      formLevelRef.current?.focus()
      return
    }

    const firstKey = FIELD_FOCUS_ORDER.find((key) => fieldErrors[key])
    if (!firstKey || !formRef.current) return

    if (firstKey === 'interest') {
      const radio = formRef.current.querySelector<HTMLInputElement>('input[name="interest"]')
      radio?.focus()
      return
    }

    const idMap: Record<string, string> = {
      name: `${formId}-name`,
      email: `${formId}-email`,
      phone: `${formId}-phone`,
      company: `${formId}-company`,
      website: `${formId}-website`,
      firmDescription: `${formId}-firmDescription`,
      clientBase: `${formId}-clientBase`,
      message: `${formId}-message`,
    }
    const el = formRef.current.querySelector<HTMLElement>(`#${CSS.escape(idMap[firstKey] ?? '')}`)
    el?.focus()
  }, [state, sendError, fieldErrors, formId])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setState('submitting')
    setFieldErrors({})
    setSendError(null)
    setShowEmailFallback(false)

    const form = event.currentTarget
    const data = new FormData(form)
    const body = Object.fromEntries(data.entries())
    body.formLoadedAt = String(loadedAt.current)

    try {
      const response = await fetch('/api/partners/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })
      const json = (await response.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
        fieldErrors?: FieldErrors
        configured?: boolean
      }

      if (response.ok && json.ok) {
        setState('success')
        trackPartnerEnquirySubmitted()
        form.reset()
        loadedAt.current = Date.now()
        return
      }

      const nextFieldErrors =
        json.fieldErrors && typeof json.fieldErrors === 'object' ? json.fieldErrors : {}

      if (response.status === 422 || response.status === 400) {
        setFieldErrors(nextFieldErrors)
        setState('error')
        return
      }

      const failureMessage = json.error || PARTNER_ENQUIRY_SEND_FAILURE_MESSAGE
      const includesEmail = failureMessage.includes(site.email)

      if (response.status === 502 || response.status === 503 || response.status === 429) {
        setSendError(failureMessage)
        setShowEmailFallback(!includesEmail)
        setState('error')
        return
      }

      setSendError(failureMessage)
      setShowEmailFallback(!includesEmail)
      setState('error')
    } catch {
      setSendError(PARTNER_ENQUIRY_SEND_FAILURE_MESSAGE)
      setShowEmailFallback(false)
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        className="rounded-card border border-line bg-paper p-8 md:p-10 outline-none focus-visible:ring-2 focus-visible:ring-steel-soft"
        role="status"
        aria-live="polite"
      >
        <p className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
          Enquiry sent
        </p>
        <h3 className="mt-4 font-display text-sub font-semibold tracking-[-0.022em] text-ink">
          {partnersEnquiry.successTitle}
        </h3>
        <p className="mt-4 text-[0.9375rem] leading-[1.72] text-slate">{partnersEnquiry.successBody}</p>
        <button
          type="button"
          className="mt-8 text-[0.9375rem] font-medium text-ink underline decoration-line-strong underline-offset-[5px] hover:text-accent"
          onClick={() => {
            loadedAt.current = Date.now()
            setState('idle')
          }}
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  const err = (name: string) => fieldErrors[name]
  const describedBy = (name: string, errorId: string) => (err(name) ? errorId : undefined)

  return (
    <form
      ref={formRef}
      id={formId}
      onSubmit={onSubmit}
      noValidate
      className="rounded-card border border-line bg-paper p-8 md:p-10"
    >
      <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor={`${formId}-fax`}>Company fax</label>
        <input
          id={`${formId}-fax`}
          name="companyFax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {sendError ? (
        <p
          ref={sendErrorRef}
          id={`${formId}-send-error`}
          tabIndex={-1}
          role="alert"
          className="mb-6 rounded-[14px] border border-line-strong bg-paper-2 px-4 py-3 text-[0.9375rem] text-ink outline-none focus-visible:ring-2 focus-visible:ring-steel-soft"
        >
          {sendError}
          {showEmailFallback ? (
            <>
              {' '}
              <a
                href={`mailto:${site.email}`}
                className="font-medium underline decoration-line-strong underline-offset-[5px] hover:text-accent"
              >
                {site.email}
              </a>
            </>
          ) : null}
        </p>
      ) : null}

      {err('form') ? (
        <p
          ref={formLevelRef}
          id={`${formId}-form-level-error`}
          tabIndex={-1}
          role="alert"
          className="mb-6 rounded-[14px] border border-accent/40 bg-paper-2 px-4 py-3 text-[0.9375rem] text-ink outline-none focus-visible:ring-2 focus-visible:ring-steel-soft"
        >
          {err('form')}
        </p>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <div>
          <label htmlFor={`${formId}-name`} className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
            Name
            <RequiredHint />
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            className={clsx(inputClass, err('name') && 'border-accent')}
            aria-invalid={Boolean(err('name'))}
            aria-describedby={describedBy('name', `${formId}-name-error`)}
          />
          <FieldError id={`${formId}-name-error`} message={err('name')} />
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
            Email
            <RequiredHint />
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            className={clsx(inputClass, err('email') && 'border-accent')}
            aria-invalid={Boolean(err('email'))}
            aria-describedby={describedBy('email', `${formId}-email-error`)}
          />
          <FieldError id={`${formId}-email-error`} message={err('email')} />
        </div>

        <div>
          <label htmlFor={`${formId}-phone`} className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
            Phone
          </label>
          <input
            id={`${formId}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            className={clsx(inputClass, err('phone') && 'border-accent')}
            aria-invalid={Boolean(err('phone'))}
            aria-describedby={describedBy('phone', `${formId}-phone-error`)}
          />
          <FieldError id={`${formId}-phone-error`} message={err('phone')} />
        </div>

        <div>
          <label htmlFor={`${formId}-company`} className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
            Company
            <RequiredHint />
          </label>
          <input
            id={`${formId}-company`}
            name="company"
            type="text"
            required
            autoComplete="organization"
            className={clsx(inputClass, err('company') && 'border-accent')}
            aria-invalid={Boolean(err('company'))}
            aria-describedby={describedBy('company', `${formId}-company-error`)}
          />
          <FieldError id={`${formId}-company-error`} message={err('company')} />
        </div>

        <div className="md:col-span-2">
          <label htmlFor={`${formId}-website`} className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
            Website
          </label>
          <input
            id={`${formId}-website`}
            name="website"
            type="url"
            autoComplete="url"
            placeholder="https://"
            className={clsx(inputClass, err('website') && 'border-accent')}
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor={`${formId}-firmDescription`}
            className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d"
          >
            What your firm does
            <RequiredHint />
          </label>
          <textarea
            id={`${formId}-firmDescription`}
            name="firmDescription"
            required
            rows={3}
            className={clsx(inputClass, 'resize-y', err('firmDescription') && 'border-accent')}
            aria-invalid={Boolean(err('firmDescription'))}
            aria-describedby={describedBy('firmDescription', `${formId}-firm-error`)}
          />
          <FieldError id={`${formId}-firm-error`} message={err('firmDescription')} />
        </div>

        <div className="md:col-span-2">
          <label htmlFor={`${formId}-clientBase`} className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
            Client base / typical client size
            <RequiredHint />
          </label>
          <textarea
            id={`${formId}-clientBase`}
            name="clientBase"
            required
            rows={2}
            className={clsx(inputClass, 'resize-y', err('clientBase') && 'border-accent')}
            aria-invalid={Boolean(err('clientBase'))}
            aria-describedby={describedBy('clientBase', `${formId}-client-error`)}
          />
          <FieldError id={`${formId}-client-error`} message={err('clientBase')} />
        </div>

        <fieldset
          className="md:col-span-2"
          aria-invalid={Boolean(err('interest'))}
          aria-describedby={
            [err('interest') ? `${formId}-interest-error` : null, err('form') ? `${formId}-form-level-error` : null]
              .filter(Boolean)
              .join(' ') || undefined
          }
        >
          <legend className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
            Interest
            <RequiredHint />
          </legend>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {partnersEnquiry.interestOptions.map((option) => (
              <label
                key={option}
                className={clsx(
                  'inline-flex cursor-pointer items-center gap-2 rounded-full border bg-white px-4 py-2.5 text-[0.9375rem] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-steel-soft',
                  err('interest') ? 'border-accent' : 'border-line',
                )}
              >
                <input
                  type="radio"
                  name="interest"
                  value={option}
                  required
                  className="h-4 w-4 accent-[#ff4a1c]"
                />
                {option}
              </label>
            ))}
          </div>
          <FieldError id={`${formId}-interest-error`} message={err('interest')} />
        </fieldset>

        <div className="md:col-span-2">
          <label htmlFor={`${formId}-message`} className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
            Message
            <RequiredHint />
          </label>
          <textarea
            id={`${formId}-message`}
            name="message"
            required
            rows={4}
            className={clsx(inputClass, 'resize-y', err('message') && 'border-accent')}
            aria-invalid={Boolean(err('message'))}
            aria-describedby={describedBy('message', `${formId}-message-error`)}
          />
          <FieldError id={`${formId}-message-error`} message={err('message')} />
        </div>
      </div>

      <MotionSafeSubmit disabled={state === 'submitting'} />
    </form>
  )
}

function MotionSafeSubmit({ disabled }: { disabled: boolean }) {
  return (
    <div className="mt-8">
      <button
        type="submit"
        disabled={disabled}
        className={clsx(
          'inline-flex items-center justify-center rounded-full bg-accent px-7 py-3.5 text-[15px] font-semibold text-ink transition duration-200 hover:bg-accent-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60',
        )}
      >
        {disabled ? 'Sending…' : 'Send enquiry'}
      </button>
    </div>
  )
}