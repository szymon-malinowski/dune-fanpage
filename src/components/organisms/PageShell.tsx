import type { ReactNode } from 'react'
import { SiteFooter } from '../molecules/SiteFooter'
import { SiteHeader } from '../molecules/SiteHeader'

export function PageShell({ children }: { children: ReactNode }) {
  return <><SiteHeader/>{children}<SiteFooter/></>
}

export function ArchivePage({ title, kicker, children }: { title: string; kicker: string; children: ReactNode }) {
  return <PageShell><main className="inner-page"><p className="eyebrow">{kicker}</p><h1>{title}</h1>{children}</main></PageShell>
}
