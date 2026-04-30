# AGENTS.md

## Stack
- Single-package Vite app with React 19, TypeScript 6, and Tailwind CSS v4.
- Use `yarn`; the repo has `yarn.lock` and no other package-manager or workspace config.

## Commands
- `yarn dev` starts the Vite dev server.
- `yarn lint` is the only configured lint pass: `eslint .`.
- `./node_modules/.bin/tsc -b` is the quickest typecheck.
- `yarn build` is the full verification pass: it runs `tsc -b && vite build`.
- There is no test script, no CI workflow, no formatter config, and no separate `typecheck` script.

## Repo Shape
- `src/main.tsx` is the only browser entrypoint; it mounts `App` into `#root`.
- `src/App.tsx` owns local UI state and wires the page together.
- `src/portfolioContent.ts` is the main content/behavior source: portfolio copy, slash-command prompts, canned replies, nav items, and chat matching live there.
- `src/ConversationPanel.tsx`, `src/SiteHeader.tsx`, and `src/PortfolioSections.tsx` are presentational splits around that content.
- `src/index.css` carries nearly all styling, including the Tailwind import and Google font imports; JSX mostly uses semantic class names instead of utility-heavy Tailwind strings.

## Gotchas
- `README.md` is still the default Vite template and is not a reliable project guide.
- The “chat” is entirely local. There is no backend or API integration; `buildReply()` in `src/portfolioContent.ts` matches input to canned responses.
- Tailwind is configured only via `@tailwindcss/vite` in `vite.config.ts` plus `@import 'tailwindcss'` in `src/index.css`; there is no `tailwind.config.*` file.
- `dist/` is generated build output and is ignored; do not edit it.
