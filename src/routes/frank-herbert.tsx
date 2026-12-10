import { createFileRoute } from '@tanstack/react-router'
import { ArchivePage } from '../components/organisms/PageShell'
import archiveAuthor from '../assets/dune-archive-author.png'

export const Route = createFileRoute('/frank-herbert')({ component: AuthorPage })

function AuthorPage() {
  return <ArchivePage kicker="The author" title="Frank Herbert."><div className="author-page"><div className="author-portrait"><img className="author-portrait-image" src={archiveAuthor} alt="Original artwork of a writer's desk beside desert dunes" /><small>1920 — 1986</small></div><div className="author-copy"><p className="lead">A writer, journalist, and lifelong observer of the natural world, Frank Herbert imagined a future where ecology and politics were inseparable.</p><p>Herbert was born in Tacoma, Washington, in 1920. His work as a reporter led him to investigate the forces beneath the surface of everyday life: water, power, belief, and the stories people tell to make sense of both.</p><p>In 1957, a magazine assignment about the Oregon dunes sparked the seed of Arrakis. He spent years researching deserts, ecology, religion, and systems of power before publishing <em>Dune</em> in 1965.</p><p>The result was more than science fiction. It was an argument for attention — to the landscape, to unintended consequences, and to the danger of turning any person into a perfect symbol.</p></div></div><div className="author-principles"><span>Ecology</span><span>Politics</span><span>Myth</span><span>Consequence</span></div></ArchivePage>
}
