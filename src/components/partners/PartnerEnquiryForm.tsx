'use client'

import { useEffect, useId, useRef, useState } from 'react'
import clsx from 'clsx'

import { Button } from '@/components/ui/Button'
import { partnersEnquiry } from '@/content/partners'
import { site } from '@/content/site'
import { trackPartnerEnquirySubmitted } from '@/lib/vendors/track-partners'

type FieldErrors = Record<string, string>

type SubmitState = 'idle' | 'submitting' | 'success' | 'error'

const inputClass =
  'mt-2 w-full rounded-[14px] border border-line bg-white px-4 py-3 text-[0.9375rem] text-ink outline-none transition-[border-color,box-shadow] duration-200 placeholder:text-mist focus-visible:border-ink focus-visible:ring-2 focus-visible:ring-steel-soft'

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-2 text-sm text-accent">
      {message}
    </p>
  )
}

export function PartnerEnquiryForm() {
  const formId = useId()
  const loadedAt = useRef(Date.now())
  const [state, setState] = useState<SubmitState>('idle')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string | null>(null)

  useEffect(() => {
    loadedAt.current = Date.now()
  }, [])

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setState('submitting')
    setFieldErrors({})
    setFormError(null)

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
      }

      if (response.ok && json.ok) {
        setState('success')
        trackPartnerEnquirySubmitted()
        form.reset()
        loadedAt.current = Date.now()
        return
      }

      if (json.fieldErrors && typeof json.fieldErrors === 'object') {
        setFieldErrors(json.fieldErrors)
      }
      setFormError(
        json.error ||
          'We could not send your enquiry. Email hello@fluentforward.com and we will pick it up.',
      )
      setState('error')
    } catch {
      setFormError(
        `We could not send your enquiry. Email ${site.email} and we will pick it up.`,
      )
      setState('error')
    }
  }

  if (state === 'success') {
    return (
      <div
        className="rounded-card border border-line bg-paper p-8 md:p-10"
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
          onClick={() => setState('idle')}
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
      id={formId}
      onSubmit={onSubmit}
      noValidate
      className="rounded-card border border-line bg-paper p-8 md:p-10"
      aria-describedby={formError ? `${formId}-form-error` : undefined}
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

      {formError ? (
        <p
          id={`${formId}-form-error`}
          role="alert"
          className="mb-6 rounded-[14px] border border-line-strong bg-paper-2 px-4 py-3 text-[0.9375rem] text-ink"
        >
          {formError}{' '}
          <a
            href={`mailto:${site.email}`}
            className="font-medium underline decoration-line-strong underline-offset-[5px] hover:text-accent"
          >
            {site.email}
          </a>
        </p>
      ) : null}

      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        <div>
          <label htmlFor={`${formId}-name`} className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
            Name <span className="text-accent">*</span>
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
            Email <span className="text-accent">*</span>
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
            Company <span className="text-accent">*</span>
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
            What your firm does <span className="text-accent">*</span>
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
            Client base / typical client size <span className="text-accent">*</span>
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

        <fieldset className="md:col-span-2">
          <legend className="font-mono text-[12px] uppercase tracking-[0.08em] text-mist-d">
            Interest <span className="text-accent">*</span>
          </legend>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {partnersEnquiry.interestOptions.map((option) => (
              <label
                key={option}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-4 py-2.5 text-[0.9375rem] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-steel-soft"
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
            Message <span className="text-accent">*</span>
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