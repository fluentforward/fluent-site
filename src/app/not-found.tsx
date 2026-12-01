import Link from 'next/link'

import { ScopeLink } from '@/components/booking/ScopeLink'
import { buttonClasses } from '@/components/ui/button-classes'
import { Container } from '@/components/ui/Container'
import { Eyebrow } from '@/components/ui/Eyebrow'
import { Heading, Lede } from '@/components/ui/Heading'

export default function NotFound() {
  return (
    <Container className="py-28 md:py-40">
      <div className="max-w-xl">
        <Eyebrow tone="dark">Error 404</Eyebrow>
        <Heading as="h1" size="display-sm" tone="dark" className="mt-6">
          That page is not here.
        </Heading>
        <Lede tone="dark" className="mt-6">
          It may have moved, or it may never have existed. Start from home or book a scoping call.
        </Lede>
        <div className="mt-9 flex flex-wrap gap-4">
          <ScopeLink className={buttonClasses('primary')}>Scope your agent</ScopeLink>
          <Link href="/" className={buttonClasses('ghost')} prefetch={false}>
            Back to home
          </Link>
        </div>
      </div>
    </Container>
  )
}
