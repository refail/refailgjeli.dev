# Refail Gjeli · Portfolio

I’m a senior software engineer based in Tirana, Albania. I build APIs, web applications, and AI agents with Node.js, TypeScript, and React.

This repository contains the source for my portfolio and printable résumé. The [selected projects](https://refail-gjeli.com/#projects) cover digital energy contracts, shopping centre websites, wholesale ordering, and email automation.

[Portfolio](https://refail-gjeli.com) · [LinkedIn](https://www.linkedin.com/in/refail-gjeli-0680a7b4/) · [Email](mailto:gjelirefail@gmail.com)

## How it works

The site is a single-page React 19 app built with TypeScript, Vite, and Tailwind CSS. It runs entirely in the browser, with no backend, API keys, or environment variables required.

The website and résumé share the same content. Select **Print résumé** to open the browser’s print dialog and print or save an A4 PDF. The print stylesheet hides navigation and interactive controls and includes my email address.

## Run locally

Use Node.js 22.13 or later in the 22.x series, or Node.js 24, with Yarn Classic (1.x). From the repository root, run

```sh
yarn install --frozen-lockfile
yarn dev
```

Open [localhost:3000](http://localhost:3000) or the URL Vite prints if that port is busy.

## Edit the site

| File | What to change |
| --- | --- |
| [src/portfolioContent.ts](src/portfolioContent.ts) | Profile, contact links, work history, skills, education, and projects |
| [src/App.tsx](src/App.tsx) | Page layout, introduction, Tirana clock, and contact section |
| [src/SiteHeader.tsx](src/SiteHeader.tsx) | Mobile navigation and light or dark theme preferences |
| [src/PortfolioSections.tsx](src/PortfolioSections.tsx) | Experience timeline, skills, education, languages, and project cards |
| [src/index.css](src/index.css) | Typography, colors, responsive layouts, and print styles |
| [index.html](index.html) | Page title, description, favicon, and initial theme |

## Check and deploy

```sh
yarn lint
yarn build
yarn preview
```

The build runs the TypeScript compiler and bundles the site with Vite. Use the preview URL to check the production build locally. To deploy, publish the contents of `dist/` at the root of a static site.
