# Contributor Notes

## Purpose

This repository contains the Dune Archive fan page: a React/Vite site about *Dune*, Frank Herbert, the novels, and the film adaptations.

## Development workflow

Run `npm install` after cloning, then use `npm run dev` for local work. Run `npm run build` before handing off changes. Use `npm run lint` when reviewing code quality.

Run `npm test` to execute the Jest suite. Component tests use JSDOM and React Testing Library; add focused tests alongside the component they cover.

## Routing

Routes use TanStack Router’s file-based convention under `src/routes`. Add a route module with `createFileRoute`, and let the TanStack Router Vite plugin regenerate `src/routeTree.gen.ts`. Do not define application routes in `src/main.tsx`.

The current primary routes are `/`, `/books`, `/films`, and `/frank-herbert`.

## Components

Use the atomic structure under `src/components`: `atoms` for primitives, `molecules` for small compositions, and `organisms` for page-level composition such as shells and headers. Prefer extending these shared layers over duplicating markup in route modules.

## Styling

The project uses Tailwind CSS v4 and DaisyUI through `src/index.css` and `vite.config.ts`. Reuse DaisyUI components and the custom `dune` / `dune-night` theme tokens when adding presentation.

## Content

Keep the tone curious and archival. Avoid presenting fan theories as canon. Use clear summaries and accessible language for visitors who may know the films but have not read the books.

## Media and copyright

Do not add official Dune artwork or copyrighted third-party media. This includes book covers, movie posters, film stills, logos, promotional assets, and images copied from websites. The current page artwork is AI-generated specifically for this project and should remain clearly original, with no recognizable franchise symbols, characters, or copied compositions. Use original project artwork, CSS illustrations, or assets with a clear license that permits portfolio use. When in doubt, leave the asset out.
