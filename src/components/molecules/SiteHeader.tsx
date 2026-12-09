import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Brand } from '../atoms/Brand'

export function SiteHeader() {
  const [night, setNight] = useState(() => localStorage.getItem('dune-theme') === 'night')

  useEffect(() => {
    document.documentElement.dataset.theme = night ? 'dune-night' : 'dune'
    localStorage.setItem('dune-theme', night ? 'night' : 'day')
  }, [night])

  return <header className="navbar bg-primary text-primary-content px-6"><div className="navbar-start"><Brand/></div><nav className="navbar-center hidden gap-6 md:flex"><Link className="link link-hover no-underline" to="/">The world</Link><Link className="link link-hover no-underline" to="/books">The books</Link><Link className="link link-hover no-underline" to="/films">The films</Link><Link className="link link-hover no-underline" to="/frank-herbert">Frank Herbert</Link></nav><div className="navbar-end gap-2"><button className="btn btn-accent btn-sm theme-toggle" onClick={() => setNight((current) => !current)} aria-label={night ? 'Switch to desert day theme' : 'Switch to desert night theme'} aria-pressed={night}><span className="text-lg">{night ? '☼' : '☾'}</span><span>{night ? 'Day mode' : 'Night mode'}</span></button><button className="btn btn-ghost btn-sm text-xl" aria-label="Search">⌕</button></div></header>
}
