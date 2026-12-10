import type { ReactNode } from 'react'

type ButtonLinkProps = { children: ReactNode; className?: string; href?: string }

export function ButtonLink({ children, className = '', href }: ButtonLinkProps) {
  return <a className={`btn ${className}`} href={href}>{children}</a>
}
