import Link from 'next/link'

import { cal, calConfigJson } from '@/content/cal'
import { buttonClasses, type ButtonVariant as Variant } from '@/components/ui/button-classes'

type BaseProps = {
  variant?: Variant
  className?: string
  children: React.ReactNode
}

type LinkProps = BaseProps & { href: string; cal?: never; prefetch?: boolean }
type CalProps = BaseProps & { href?: never; cal: true; prefetch?: never }

/** Renders an internal link, an external link, or a Cal.com popup trigger. */
export function Button({
  href,
  cal: isCal,
  variant = 'primary',
  className,
  children,
  prefetch,
}: LinkProps | CalProps) {
  const classes = buttonClasses(variant, className)

  if (isCal) {
    return (
      <button
        type="button"
        className={classes}
        data-cal-link={cal.link}
        data-cal-namespace={cal.namespace}
        data-cal-config={calConfigJson}
      >
        {children}
      </button>
    )
  }

  if (/^(https?:|mailto:|tel:)/.test(href)) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} prefetch={prefetch}>
      {children}
    </Link>
  )
}

export function ButtonMeta({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-black/14 px-2 py-1 font-mono text-[11px] uppercase tracking-[0.06em]">
      {children}
    </span>
  )
}