import React from 'react'
import ReactDOM from 'react-dom/client'
import { createRootRoute, createRoute, createRouter, Outlet, Link, RouterProvider } from '@tanstack/react-router'
import './index.css'

const rootRoute = createRootRoute({ component: () => <><Outlet /></> })
const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home })
const booksRoute = createRoute({ getParentRoute: () => rootRoute, path: '/books', component: Books })
const filmsRoute = createRoute({ getParentRoute: () => rootRoute, path: '/films', component: Films })
const routeTree = rootRoute.addChildren([homeRoute, booksRoute, filmsRoute])
const router = createRouter({ routeTree })

function Nav() {
  return <header className="nav"><Link to="/" className="brand"><span className="brand-mark">✦</span><span>DUNE<br/><i>ARCHIVE</i></span></Link><nav><Link to="/">The world</Link><Link to="/books">The books</Link><Link to="/films">The films</Link></nav><button className="nav-search" aria-label="Search">⌕</button></header>
}

const books = [
  ['01', 'Dune', '1965', 'The desert planet Arrakis becomes the stage for a story of power, prophecy, and survival.'],
  ['02', 'Dune Messiah', '1969', 'The empire has been won. Now Paul Atreides must face the cost of his legend.'],
  ['03', 'Children of Dune', '1976', 'A new generation walks the path of prophecy as the desert changes forever.'],
]

function Home() { return <div><Nav /><main>
  <section className="hero"><div className="hero-copy"><p className="eyebrow">A field guide to the Imperium</p><h1>Fear is the<br/><em>mind-killer.</em></h1><p className="hero-text">Enter the universe of Frank Herbert — a living archive of books, films, people, and the ideas that have shaped science fiction for generations.</p><div className="actions"><Link className="btn btn-primary" to="/books">Explore the books</Link><a className="text-link" href="#films">Watch the films <span>↗</span></a></div></div><div className="hero-art"><div className="sun"/><div className="dune dune-a"/><div className="dune dune-b"/><div className="dune dune-c"/><span className="hero-caption">Arrakis / 10191 AG</span></div></section>
  <section className="ticker"><span>THE SPICE MUST FLOW</span><span>✦</span><span>KNOWLEDGE IS POWER</span><span>✦</span><span>THE DESERT REMEMBERS</span></section>
  <section className="intro"><div><p className="eyebrow">The chronicle</p><h2>One world.<br/><em>Infinite stories.</em></h2></div><div className="intro-copy"><p>From the sands of Arrakis to the halls of the Landsraad, Dune is a universe built on ecology, politics, religion, and the long view of history.</p><Link className="text-link" to="/books">Begin the journey <span>↗</span></Link></div></section>
  <section className="book-grid"><div className="section-head"><div><p className="eyebrow">The core saga</p><h2>Read the <em>chronicle.</em></h2></div><Link className="text-link" to="/books">View all books <span>↗</span></Link></div><div className="cards">{books.map(([n, title, year, desc]) => <article className="book-card" key={title}><span className="card-num">{n}</span><div><span className="card-year">{year}</span><h3>{title}</h3><p>{desc}</p><Link to="/books" className="card-link">Read entry <span>→</span></Link></div></article>)}</div></section>
  <section className="quote"><div className="quote-mark">“</div><blockquote>He who controls the spice controls the universe.</blockquote><cite>— Frank Herbert, Dune</cite></section>
  <section className="films" id="films"><div className="film-image"><div className="film-sun"/><div className="film-rider"/><span>THE DESERT PLANET</span></div><div className="film-copy"><p className="eyebrow">On the screen</p><h2>The films<br/><em>made flesh.</em></h2><p>From David Lynch's dreamlike vision to Denis Villeneuve's sweeping epic, discover how filmmakers have translated Arrakis from page to screen.</p><Link className="btn btn-outline" to="/films">Explore the films</Link></div></section>
  <section className="footer-cta"><p className="eyebrow">The archive is open</p><h2>Walk without rhythm.<br/><em>Leave with a story.</em></h2><Link className="btn btn-primary" to="/books">Enter the archive</Link></section>
  </main><footer><span>© 2026 DUNE ARCHIVE</span><span>Built for the curious</span><span>✦</span></footer></div> }

function Page({ title, kicker, children }: { title: string; kicker: string; children: React.ReactNode }) { return <div><Nav/><main className="inner-page"><p className="eyebrow">{kicker}</p><h1>{title}</h1>{children}</main><footer><span>© 2026 DUNE ARCHIVE</span><span>✦</span></footer></div> }
function Books() { return <Page kicker="The written universe" title="The books."><p className="lead">Six novels by Frank Herbert form the heart of the saga. Start with the original, then follow the ripple of consequence across generations.</p><div className="long-list">{books.map(([n,title,year,desc])=><article key={title}><span>{n}</span><div><small>{year}</small><h2>{title}</h2><p>{desc}</p></div><span>↗</span></article>)}</div></Page> }
function Films() { return <Page kicker="The cinematic universe" title="The films."><p className="lead">A visual history of Arrakis, from 1984's cult classic to the modern epic.</p><div className="film-list"><article><small>1984</small><h2>Dune</h2><p>David Lynch's singular, surreal adaptation.</p></article><article><small>2021</small><h2>Dune: Part One</h2><p>Denis Villeneuve's first passage into the deep desert.</p></article><article><small>2024</small><h2>Dune: Part Two</h2><p>The story of Paul Atreides reaches its mythic crescendo.</p></article></div></Page> }

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><RouterProvider router={router} /></React.StrictMode>)
