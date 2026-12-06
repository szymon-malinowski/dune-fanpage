# Contributor Notes

## Purpose

This repository contains the Dune Archive fan page: a React/Vite site about *Dune*, Frank Herbert, the novels, and the film adaptations.

## Development workflow

Run `npm install` after cloning, then use `npm run dev` for local work. Run `npm run build` before handing off changes. Use `npm run lint` when reviewing code quality.

## Routing

Routes are defined in `src/main.tsx` with TanStack Router. Add new pages to the route tree and add a navigation entry when the page is part of the primary site experience.

## Styling

Global styling lives in `src/index.css`. Tailwind CSS and DaisyUI are installed and configured through `vite.config.ts`; preserve the existing desert/editorial visual language when adding components.

## Content

Keep the tone curious and archival. Avoid presenting fan theories as canon. Use clear summaries and accessible language for visitors who may know the films but have not read the books.
