import { Link } from '@tanstack/react-router'

export function BookCard({ number, title, year, description }: { number: string; title: string; year: string; description: string }) {
  return <article className="book-card"><span className="card-num">{number}</span><div><span className="card-year">{year}</span><h3>{title}</h3><p>{description}</p><Link to="/books" className="card-link">Read entry <span>→</span></Link></div></article>
}
