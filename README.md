# Arup Group — Website Clone

A Vue 3 + Vite single-page application replicating an Arup-style corporate
site. Built as a portfolio project to demonstrate routing, responsive
navigation, client-side search, form validation, and detail views with
shared data.

> **Note:** This is an unofficial demo project. It is not affiliated with
> or endorsed by Arup Group. All names, statistics, and contact details are
> illustrative.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Routes](#routes)
- [Data Sources](#data-sources)
- [Known Limitations](#known-limitations)
- [Roadmap](#roadmap)
- [Recommended IDE Setup](#recommended-ide-setup)
- [TypeScript & `.vue` Imports](#typescript--vue-imports)

---

## Features

- **Multi-page SPA** with history-mode routing and lazy-loaded pages
- **Sticky, responsive navigation** — collapses to a slide-in drawer with
  backdrop, scroll lock, and Escape-key handling under 900 px
- **Global search** in the navbar — submits to `/workers?q=…` and deep-links
  into a pre-filtered directory
- **Worker directory** — 48 seeded profiles, live filtering by name, role,
  department, or city, plus toggleable department / location chips.
  Filter state is synced to the URL so results are shareable
- **Project portfolio** — filterable by sector, each card links to a full
  detail page
- **Project detail pages** — overview, fact panel, services list, related
  projects, and inline 404 handling for unknown IDs
- **Contact form** — client-side validation with accessible error messages,
  `aria-live` status feedback, and a stubbed submit handler
- **404 page** — catch-all route with recovery links
- **Consistent design system** — shared CSS custom properties (tokens) for
  colour, radius, and typography across every page
- **Accessible by default** — semantic headings, focus rings, `aria-pressed`
  on toggles, `aria-invalid` on form errors, and skip-friendly tab order

---

## Tech Stack

| Layer | Choice |
|-------|--------|
| Framework | [Vue 3](https://vuejs.org/) (Composition API, `<script setup>`) |
| Build tool | [Vite](https://vite.dev/) |
| Language | TypeScript |
| Routing | [Vue Router 4](https://router.vuejs.org/) (history mode) |
| Styling | Scoped CSS + CSS custom properties (no preprocessor) |
| Data | Local TypeScript modules (`src/data/`) + seeded RNG for workers |

---

## Getting Started

### Prerequisites

- Node.js **18+**
- npm (or pnpm / yarn — adjust commands accordingly)

### Installation

```sh
npm install
