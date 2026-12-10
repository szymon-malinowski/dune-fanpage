import { createFileRoute } from '@tanstack/react-router'
import { ArchivePage } from '../components/organisms/PageShell'
import archiveBooks from '../assets/dune-archive-books.png'

export const Route = createFileRoute('/books')({ component: BooksPage })

const books = [
  ['01', 'Dune', '1965', 'The desert planet Arrakis becomes the stage for a story of power, prophecy, and survival.'],
  ['02', 'Dune Messiah', '1969', 'The empire has been won. Now Paul Atreides must face the cost of his legend.'],
  ['03', 'Children of Dune', '1976', 'A new generation walks the path of prophecy as the desert changes forever.'],
  ['04', 'God Emperor of Dune', '1981', 'Thousands of years later, the golden path rests in the hands of one impossible ruler.'],
  ['05', 'Heretics of Dune', '1984', 'The old order has fallen, and the scattered worlds return to the center of the story.'],
  ['06', 'Chapterhouse: Dune', '1985', 'The Bene Gesserit make their final stand as a new threat rises beyond their sight.'],
]

function BooksPage() {
  return <ArchivePage kicker="The written universe" title="The books."><div className="page-art-wrap"><img className="page-art" src={archiveBooks} alt="Original still life of an open book on desert sand" /></div><p className="lead">Frank Herbert’s six-novel sequence is the heart of the saga. Read the original chronicle in publication order, from the first vision of Arrakis to the unfinished edge of its future.</p><div className="long-list">{books.map(([number, title, year, description]) => <article key={title}><span>{number}</span><div><small>{year}</small><h2>{title}</h2><p>{description}</p></div><span>↗</span></article>)}</div><aside className="author-note"><small>Beyond the original sequence</small><h2>More stories in the Imperium.</h2><p>After Frank Herbert’s death, his son Brian Herbert, working with Kevin J. Anderson, wrote additional novels set in the Dune universe. These include the prequel trilogies <em>Prelude to Dune</em> and <em>Legends of Dune</em>, as well as later books that continue and expand the saga.</p><p className="note-caption">A separate shelf for the expanded universe — distinct from Frank Herbert’s six original novels.</p></aside></ArchivePage>
}
