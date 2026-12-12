# PELAGOS — Technical Architecture

**Status:** Planned architecture; scaffold not yet created  
**Version:** 0.1.0

## Proposed stack

- React + TypeScript + Vite.
- React Router for static-hosting-compatible client routes.
- Tailwind CSS or a small token-driven CSS layer; avoid duplicating two styling systems without a reason.
- Validated structured content files, with MDX only where interactive lesson composition truly needs it.
- IndexedDB for learner state, content packages, search index metadata and migrations.
- MiniSearch or equivalent local search after bundle-size validation.
- SVG/Canvas first; Three.js/React Three Fiber only for meaningful low-detail 3D; GSAP only for controlled sequences.
- D3.js or Plotly only where a chart cannot be simpler native SVG/Canvas.
- Leaflet or MapLibre only after map/offline tile strategy is resolved.
- KaTeX for equations.
- Service worker/PWA tooling with explicit package downloads.
- Vitest for unit/content/model tests and Playwright for route, accessibility and offline workflows.

Exact versions are deliberately unresolved until P1 creates and validates a lockfile.

## Boundaries

```text
src/
  app/             router, providers, app shell, error boundaries
  components/      reusable accessible UI components
  features/        dashboard, lessons, assessments, labs, careers, etc.
  content/         validated manifests and lesson packages
  domain/          curriculum, prerequisites, assessment and recommendation rules
  simulations/     pure scientific models and UI adapters
  data/             IndexedDB repositories, migrations, export/import
  search/           local index, retrieval and citations
  styles/           tokens, global styles and mode variants
  assets/           bundled fonts, diagrams and small datasets
  tests/            fixtures, accessibility and integration helpers
```

Content records must not import React. Pure simulation models must not read the DOM, IndexedDB or network. UI adapters subscribe to model state and render accessible controls. Repositories own persistence and migrations; feature components do not write directly to IndexedDB.

## Data model

Core stores are planned as `schema_meta`, `learner_profile`, `preferences`, `progress`, `study_sessions`, `goals`, `plans`, `quiz_attempts`, `exam_attempts`, `projects`, `flashcards`, `notes`, `bookmarks`, `content_packages`, `search_documents`, `offline_downloads` and `exports`.

Every record has a stable ID, schema version, created/updated timestamps and an origin marker where imported. Migrations are forward-only, tested on representative old fixtures and preserve unknown fields where safe. Export/import is required before the first public release.

## Offline model

- Application shell is cacheable after first load.
- Core content is downloadable by department/package, never silently fetched in bulk.
- Download cards show package size, required space, version, last review date and what is unavailable offline.
- External maps, live feeds, remote papers and optional AI degrade gracefully to a cited offline state.
- Service-worker updates are explicit and must not delete learner data or content packages without confirmation.

## Local assistant

The offline assistant is retrieval, not generation: tokenize/index local lesson content, glossary terms and structured question records; return cited lesson IDs and related topics. It must say when no local result is found. Optional external/local providers are isolated behind a consented adapter and disabled by default.

## Route architecture

Use route loaders or equivalent data boundaries for the route inventory in `PROJECT_BIBLE.md`. Deep links must render on static hosting through a fallback document or documented host rewrite. Errors, missing IDs and unpublished content require useful states.

## Performance budgets

Initial route shell should remain small enough for an 8 GB M1 device. Lazy-load heavy 3D, maps and simulation assets. Avoid huge bundled datasets. Measure startup, route transitions, memory, frame rate and offline package sizes in CI or a documented local check before declaring a heavy lab complete.

## Security and privacy

- No secrets in source or content.
- Sanitize rendered rich text and imported packages.
- Keep personal notes/progress local by default.
- Show explicit consent and data scope before any external AI or telemetry.
- Do not load third-party scripts or fonts from a CDN as a requirement for core learning.

