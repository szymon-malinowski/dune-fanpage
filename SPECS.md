# Dune Archive — Product Specification

## Vision

Create an inviting, editorial fan archive for *Dune* readers and film audiences. The experience should make the scale of Frank Herbert’s universe feel discoverable without overwhelming first-time visitors.

## Current experience

### Home (`/`)

- Branded Dune Archive navigation
- Hero statement: “Fear is the mind-killer.”
- Introductory overview of the Imperium and Arrakis
- Core saga cards for *Dune*, *Dune Messiah*, and *Children of Dune*
- Frank Herbert quote feature
- Film adaptation feature
- Closing call to enter the archive

### Books (`/books`)

- Editorial introduction to Frank Herbert’s written universe
- List layout for all six novels in Frank Herbert’s original sequence: *Dune*, *Dune Messiah*, *Children of Dune*, *God Emperor of Dune*, *Heretics of Dune*, and *Chapterhouse: Dune*
- Year, title, summary, and archive affordance for each entry
- Annotation distinguishing the original sequence from later novels by Brian Herbert, written with Kevin J. Anderson

### Films (`/films`)

- Introduction to the cinematic universe
- Entries for the 1984 film, *Dune: Part One* (2021), and *Dune: Part Two* (2024)

### Frank Herbert (`/frank-herbert`)

- Dedicated author biography page
- Editorial portrait panel and timeline dates
- Overview of Herbert’s ecological, political, and mythic concerns
- Closing themes: ecology, politics, myth, and consequence

## Design principles

- Use a sun-bleached Arrakis palette: pale sand, ochre, rust, spice brown, and deep charcoal.
- Pair expressive serif headlines with compact uppercase metadata.
- Use generous spacing and clear hierarchy so the site feels like a curated archive.
- Keep body copy readable at 16px or larger where practical.
- Make layouts responsive for narrow screens; navigation collapses to the brand on mobile.
- Prefer accessible links, headings, and button labels over decorative-only interactions.

## Media policy

The site must avoid official artwork and copyrighted material. Do not use Dune book covers, movie posters, film stills, logos, or promotional imagery. The page visuals are AI-generated original artwork commissioned for this project; prompts must avoid recognizable franchise symbols, characters, logos, and copied compositions. Visuals should otherwise be original project artwork, CSS-built illustrations, or clearly licensed assets permitted for portfolio use.

## Technical requirements

- React and TypeScript
- Vite for development and production builds
- TanStack Router file-based routes under `src/routes`
- Generated TanStack route tree through the Vite router plugin
- Atomic component structure under `src/components/atoms`, `molecules`, and `organisms`
- Tailwind CSS and DaisyUI available for utility and component styling
- Production build must pass with `npm run build`

## Planned expansion

1. Add character, house, faction, and planet routes.
2. Add a Frank Herbert biography and bibliography section.
3. Add a timeline spanning the novels and screen adaptations.
4. Add search and filtering once the archive has enough entries to justify them.
5. Add image assets only when they materially improve storytelling and can be used appropriately.
