import { Link, createFileRoute } from "@tanstack/react-router";
import { BookCard } from "../components/molecules/BookCard";
import { PageShell } from "../components/organisms/PageShell";
import arrakisNight from "../assets/arrakis-night.png";
import archiveHero from "../assets/dune-archive-hero.png";
const arrakisDay = archiveHero;

export const Route = createFileRoute("/")({ component: HomePage });
const books = [
  [
    "01",
    "Dune",
    "1965",
    "The desert planet Arrakis becomes the stage for a story of power, prophecy, and survival.",
  ],
  [
    "02",
    "Dune Messiah",
    "1969",
    "The empire has been won. Now Paul Atreides must face the cost of his legend.",
  ],
  [
    "03",
    "Children of Dune",
    "1976",
    "A new generation walks the path of prophecy as the desert changes forever.",
  ],
];

function HomePage() {
  return (
    <PageShell>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">A field guide to the Imperium</p>
            <h1>
              Fear is the
              <br />
              <em>mind-killer.</em>
            </h1>
            <p className="hero-text">
              Enter the universe of Frank Herbert — a living archive of books,
              films, people, and the ideas that have shaped science fiction for
              generations.
            </p>
            <div className="actions">
              <Link className="btn btn-primary" to="/books">
                Explore the books
              </Link>
              <a className="text-link" href="#films">
                Watch the films <span>↗</span>
              </a>
            </div>
          </div>
          <div className="hero-art">
            <img
              className="hero-picture"
              src={arrakisDay}
              alt="Sunlit dunes on Arrakis"
              width="1672"
              height="941"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
            <figure className="hero-night-card">
              <img
                src={arrakisNight}
                alt="Moonlit dunes on Arrakis"
                width="1672"
                height="941"
                style={{ display: "block", width: "100%", height: "auto" }}
              />
              <figcaption>Arrakis after dark</figcaption>
            </figure>
          </div>
        </section>
        <section className="about-series">
          <div>
            <p className="eyebrow">A short orientation</p>
            <h2>What is <em>Dune?</em></h2>
          </div>
          <div className="about-series-copy">
            <p>Frank Herbert’s six-book saga follows the Atreides family across generations, beginning when Paul Atreides is sent to Arrakis — a harsh desert world whose rare spice makes interstellar travel possible.</p>
            <p>Around Paul’s journey are the Fremen, the Bene Gesserit, rival houses, emperors, and ordinary people caught inside enormous political and ecological forces. Together, their stories ask how power is made, how myths shape societies, and what it costs to treat one person as a savior.</p>
          </div>
        </section>
        <section className="archive-overview">
          <div className="section-head">
            <div>
              <p className="eyebrow">The living archive</p>
              <h2>People, power, <em>planet.</em></h2>
            </div>
            <p className="section-intro">Every part of Dune is connected: the people who shape history, the systems that constrain them, and the desert that remembers every choice.</p>
          </div>
          <div className="overview-grid">
            <article><span>01</span><h3>The Atreides</h3><p>A noble house navigating duty, inheritance, and the dangerous weight of loyalty.</p></article>
            <article><span>02</span><h3>The Fremen</h3><p>Arrakis’s desert people, whose knowledge of water and survival changes the balance of power.</p></article>
            <article><span>03</span><h3>The Imperium</h3><p>Emperors, guilds, and rival houses competing to control spice, trade, and the future.</p></article>
            <article><span>04</span><h3>The ecology</h3><p>A world where climate, belief, and politics are inseparable from the lives of its inhabitants.</p></article>
          </div>
        </section>
        <section className="ticker">
          <span>THE SPICE MUST FLOW</span>
          <span>✦</span>
          <span>KNOWLEDGE IS POWER</span>
          <span>✦</span>
          <span>THE DESERT REMEMBERS</span>
        </section>
        <section className="intro">
          <div>
            <p className="eyebrow">The chronicle</p>
            <h2>
              One world.
              <br />
              <em>Infinite stories.</em>
            </h2>
          </div>
          <div className="intro-copy">
            <p>
              From the sands of Arrakis to the halls of the Landsraad, Dune is a
              universe built on ecology, politics, religion, and the long view
              of history.
            </p>
            <Link className="text-link" to="/books">
              Begin the journey <span>↗</span>
            </Link>
          </div>
        </section>
        <section className="book-grid">
          <div className="section-head">
            <div>
              <p className="eyebrow">The core saga</p>
              <h2>
                Read the <em>chronicle.</em>
              </h2>
            </div>
            <Link className="text-link" to="/books">
              View all books <span>↗</span>
            </Link>
          </div>
          <div className="cards">
            {books.map(([number, title, year, description]) => (
              <BookCard
                key={title}
                number={number}
                title={title}
                year={year}
                description={description}
              />
            ))}
          </div>
        </section>
        <section className="quote">
          <div className="quote-mark">“</div>
          <blockquote>
            He who controls the spice controls the universe.
          </blockquote>
          <cite>— Frank Herbert, Dune</cite>
        </section>
        <section className="author-teaser">
          <div>
            <p className="eyebrow">The maker</p>
            <h2>
              Meet the
              <br />
              <em>dreamer.</em>
            </h2>
            <p className="maker-intro">
              Frank Herbert was the writer who turned a desert planet into a
              living system — and a space epic into a meditation on power,
              belief, and consequence.
            </p>
            <Link className="btn btn-outline maker-button" to="/frank-herbert">
              Read his story <span>↗</span>
            </Link>
          </div>
          <div>
            <p>
              Before Arrakis became a cultural landmark, it began as an
              ecological question in the mind of Frank Herbert.
            </p>
            <p>
              Herbert spent years connecting desert science, politics, religion,
              and human behavior into one immense future history. His work
              remains compelling because its worlds are spectacular, but its
              questions are deeply human.
            </p>
            <div className="maker-facts">
              <span><strong>1920</strong>Born in Tacoma</span>
              <span><strong>1965</strong><em>Dune</em> published</span>
              <span><strong>6</strong>Original novels</span>
            </div>
          </div>
        </section>
        <section className="films" id="films">
          <div className="film-copy">
            <p className="eyebrow">On the screen</p>
            <h2>
              The films
              <br />
              <em>made flesh.</em>
            </h2>
            <p>
              From David Lynch's dreamlike vision to Denis Villeneuve's sweeping
              epic, discover how filmmakers have translated Arrakis from page to
              screen.
            </p>
            <p className="films-intro">
              Each adaptation reveals a different side of the saga — its strange
              visions, immense landscapes, political tension, and unforgettable
              sense of scale.
            </p>
            <Link className="btn btn-outline" to="/films">
              Explore the films
            </Link>
          </div>
          <div className="film-timeline">
            <div><strong>1984</strong><span>Lynch’s singular vision</span></div>
            <div><strong>2021</strong><span>Part One returns to Arrakis</span></div>
            <div><strong>2026</strong><span>Part Three arrives December 18</span></div>
          </div>
        </section>
        <section className="pathways">
          <p className="eyebrow">Continue exploring</p>
          <h2>Choose your <em>path.</em></h2>
          <div className="pathway-links">
            <Link to="/books"><span>Read</span><strong>The six original novels ↗</strong></Link>
            <Link to="/films"><span>Watch</span><strong>Dune on screen ↗</strong></Link>
            <Link to="/frank-herbert"><span>Meet</span><strong>Frank Herbert ↗</strong></Link>
          </div>
        </section>
        <section className="footer-cta">
          <p className="eyebrow">The archive is open</p>
          <h2>
            Walk without rhythm.
            <br />
            <em>Leave with a story.</em>
          </h2>
          <Link className="btn btn-primary" to="/books">
            Enter the archive
          </Link>
        </section>
      </main>
    </PageShell>
  );
}
