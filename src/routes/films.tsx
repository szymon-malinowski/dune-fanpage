import { createFileRoute } from '@tanstack/react-router'
import { ArchivePage } from '../components/organisms/PageShell'
import archiveFilms from '../assets/dune-archive-films.png'

export const Route = createFileRoute('/films')({ component: FilmsPage })
function FilmsPage() { return <ArchivePage kicker="The cinematic universe" title="The films."><div className="page-art-wrap"><img className="page-art" src={archiveFilms} alt="Original film reel and desert light artwork" /></div><p className="lead">A visual history of Arrakis, from 1984's cult classic to the modern epic.</p><div className="film-list"><article><small>1984</small><h2>Dune</h2><p>David Lynch's singular, surreal adaptation.</p></article><article><small>2021</small><h2>Dune: Part One</h2><p>Denis Villeneuve's first passage into the deep desert.</p></article><article><small>2024</small><h2>Dune: Part Two</h2><p>The story of Paul Atreides reaches its mythic crescendo.</p></article><article className="upcoming-film"><small>2026 · Upcoming</small><h2>Dune: Part Three</h2><p>Denis Villeneuve returns to complete the cinematic trilogy, adapting the next chapter of Paul Atreides’ story.</p></article></div></ArchivePage> }
