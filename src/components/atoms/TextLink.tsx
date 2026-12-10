import type { ReactNode } from 'react'

export function TextLink({ children, href }: { children: ReactNode; href: string }) {
  return <a className="text-link" href={href}>{children} <span>↗</span></a>
}
