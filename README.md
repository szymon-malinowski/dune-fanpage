# Dune Archive

A fan page dedicated to the world of *Dune* and the work of Frank Herbert. The site brings together the books, films, themes, and history of Arrakis in an editorial archive-style experience.

## Stack

- React 19 with TypeScript
- Vite
- TanStack Router
- Tailwind CSS v4
- DaisyUI
- React Compiler through the Vite Babel plugin
- Oxlint

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Landing page with the Dune Archive introduction, core saga, quote, and film feature |
| `/books` | Overview of the core Frank Herbert book saga |
| `/films` | Overview of the major Dune film adaptations |

## Getting started

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Create a production build:

```bash
npm run build
```

Run the configured linter:

```bash
npm run lint
```

## Project structure

```text
src/
├── App.tsx       # Reserved application entry component
├── App.css       # Reserved component stylesheet
├── index.css     # Global theme, layout, and responsive styles
└── main.tsx      # TanStack Router tree and page components
```

The visual system uses a desert palette, serif display typography, warm editorial cards, and CSS-built landscape forms to evoke Arrakis without requiring external image assets.

## Content direction

The project is intended to grow into a broader Dune reference site. Future content can include character profiles, houses and factions, a chronology, glossary entries, ecology of Arrakis, and a dedicated Frank Herbert biography section. Keep new content factual, readable, and clearly separated from fan interpretation.
