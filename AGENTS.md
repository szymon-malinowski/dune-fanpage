# Contributor Notes

## Purpose

This repository contains the Dune Archive fan page: a React/Vite site about *Dune*, Frank Herbert, the novels, and the film adaptations.

## Development workflow

Run `npm install` after cloning, then use `npm run dev` for local work. Run `npm run build` before handing off changes. Use `npm run lint` when reviewing code quality.

## Routing

Routes use TanStack Router’s file-based convention under `src/routes`. Add a route module with `createFileRoute`, and let the TanStack Router Vite plugin regenerate `src/routeTree.gen.ts`. Do not define application routes in `src/main.tsx`.

The current primary routes are `/`, `/books`, `/films`, and `/frank-herbert`.

## Components

Use the atomic structure under `src/components`: `atoms` for primitives, `molecules` for small compositions, and `organisms` for page-level composition such as shells and headers. Prefer extending these shared layers over duplicating markup in route modules.

## Styling

Global styling lives in `src/index.css`. Tailwind CSS and DaisyUI are installed and configured through `vite.config.ts`; preserve the existing sun-bleached Arrakis desert/editorial visual language when adding components.

## Content

Keep the tone curious and archival. Avoid presenting fan theories as canon. Use clear summaries and accessible language for visitors who may know the films but have not read the books.
