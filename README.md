# PELAGOS — Institute of Ocean, Earth & Beyond

**From the Abyss to the Cosmos.**

## Current status

Phase 30 production audit: `PASS_WITH_REVIEW`. The repository contains 24 departments, 264 authored bilingual lessons, 24 practical projects, 264 animations, 126 bounded laboratories, 550 assessments, 792 flashcards and 856 reference records. No scientific claim is marked approved; PELAGOS is an educational platform, not an accredited or operational system.

The audit report is [PRODUCTION_READINESS.md](PRODUCTION_READINESS.md). It records the exact checks, bundle warnings and remaining release gates.

## Included

- Schema-driven curriculum, lessons, equations, worked examples, assessments, flashcards, references and projects.
- English, Hinglish and bilingual reading modes with KaTeX equations.
- Original responsive shell, dark abyss/academic reading modes, search, department directory, academic navigation, notes/bookmarks and design-system demonstration.
- IndexedDB progress, study time, quiz/exam attempts, goals, notes, bookmarks, flashcard scheduling, offline packages and backup/recovery.
- PWA metadata, offline fallback, versioned service-worker caches and GitHub Pages deployment configuration.
- Local assessment centre, learning intelligence and offline study assistant; optional AI tutor is disabled by default.

## Local installation

Requirements: Node.js 22 or newer and npm.

```sh
git clone <repository-url>
cd PELAGOS
npm ci
npm run dev
```

Open the local URL printed by Vite. Learner data stays in the browser’s IndexedDB; no login or backend is required.

## Validation commands

```sh
npm run typecheck
npm run lint
npm test -- --run
npm run audit:production
npm run build
npm run test:e2e
node scripts/validate-curriculum.mjs
node scripts/validate-dependency-graph.mjs
node scripts/validate-content-schema.mjs
node scripts/validate-assessment-integration.mjs
```

The Playwright suite starts a local production preview. Its network-disabled tests cover cached lessons, offline packages and local backup/recovery. Manual accessibility, scientific review and real deployed-origin tests remain necessary.

## GitHub Pages

The workflow at `.github/workflows/deploy-pages.yml` builds with `VITE_BASE_PATH=/PELAGOS/`, runs typecheck/lint/unit tests, uploads `dist` and deploys through GitHub Pages. Enable Pages for **GitHub Actions** in repository settings. The current `404.html` assumes the repository name is `PELAGOS`; change its `base` constant if the repository is renamed.

For a local base-path build:

```sh
VITE_BASE_PATH=/PELAGOS/ npm run build
```

The build must be smoke-tested after deployment, especially deep-link refreshes, service-worker updates and a fresh offline install.

## Documentation

- [PROJECT_STATE.md](PROJECT_STATE.md) — current checkpoint and exact next action.
- [ARCHITECTURE.md](ARCHITECTURE.md) — routes, components, offline/PWA and performance boundaries.
- [CONTENT_STANDARDS.md](CONTENT_STANDARDS.md) — lesson and assessment requirements.
- [SOURCES.md](SOURCES.md) — evidence and licensing policy.
- [REVIEW_QUEUE.md](REVIEW_QUEUE.md) — unresolved claims and release gates.
- [VALIDATION.md](VALIDATION.md) — actual validation history.
- [SIMULATION_MODELS.md](SIMULATION_MODELS.md) — model contracts and limitations.

## Professional boundary

PELAGOS does not provide professional certification, navigation guidance, diving or emergency procedures, pressure-hull/electrical construction instructions, flight training, vehicle piloting, safety authorization, admissions guarantees, salary forecasts or investment guarantees. Educational models and automated assessments require qualified human review for real decisions.
