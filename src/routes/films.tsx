import { createFileRoute } from '@tanstack/react-router'
import { ArchivePage } from '../components/organisms/PageShell'

export const Route = createFileRoute('/films')({ component: FilmsPage })
function FilmsPage() { return <ArchivePage kicker="The cinematic universe" title="The films."><p className="lead">A visual history of Arrakis, from 1984's cult classic to the modern epic.</p><div className="film-list"><article><small>1984</small><h2>Dune</h2><p>David Lynch's singular, surreal adaptation.</p></article><article><small>2021</small><h2>Dune: Part One</h2><p>Denis Villeneuve's first passage into the deep desert.</p></article><article><small>2024</small><h2>Dune: Part Two</h2><p>The story of Paul Atreides reaches its mythic crescendo.</p></article></div></ArchivePage> }
