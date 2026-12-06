import { Link } from '@tanstack/react-router'
import { Brand } from '../atoms/Brand'

export function SiteHeader() {
  return <header className="nav"><Brand/><nav><Link to="/">The world</Link><Link to="/books">The books</Link><Link to="/films">The films</Link><Link to="/frank-herbert">Frank Herbert</Link></nav><button className="nav-search" aria-label="Search">⌕</button></header>
}
