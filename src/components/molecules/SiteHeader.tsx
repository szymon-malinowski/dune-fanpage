import { Link } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { Brand } from '../atoms/Brand'

export function SiteHeader() {
  const [night, setNight] = useState(() => localStorage.getItem('dune-theme') === 'night')

  useEffect(() => {
    document.documentElement.dataset.theme = night ? 'night' : 'day'
    localStorage.setItem('dune-theme', night ? 'night' : 'day')
  }, [night])

  return <header className="nav"><Brand/><nav><Link to="/">The world</Link><Link to="/books">The books</Link><Link to="/films">The films</Link><Link to="/frank-herbert">Frank Herbert</Link></nav><div className="nav-tools"><button className="theme-toggle" onClick={() => setNight((current) => !current)} aria-label={night ? 'Switch to desert day theme' : 'Switch to desert night theme'} aria-pressed={night}><span>{night ? '☼' : '☾'}</span><small>{night ? 'Day' : 'Night'}</small></button><button className="nav-search" aria-label="Search">⌕</button></div></header>
}
