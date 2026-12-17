# PELAGOS — Institute of Ocean, Earth & Beyond

**From the Abyss to the Cosmos.**

## Current status

Phase 30 production audit: `PASS_WITH_REVIEW`. The repository contains 24 departments, 264 authored bilingual lessons, 24 practical projects, 264 animations, 126 bounded laboratories, 550 assessments, 792 flashcards and 856 reference records. No scientific claim is marked approved; PELAGOS is an educational platform, not an accredited or operational system.

The audit report is [PRODUCTION_READINESS.md](PRODUCTION_READINESS.md). It records the checks, measurements and remaining release gates.

## Included

- Schema-driven curriculum, lessons, equations, worked examples, assessments, flashcards, references and projects.
- English, Hinglish and bilingual reading modes with KaTeX equations.
- Three interactive expedition scenes, 24 illustrated department covers, a depth and echo experiment, zoomable lesson diagrams, dark abyss/academic reading modes, search, department directory, academic navigation, notes/bookmarks and design-system demonstration.
- IndexedDB progress, study time, quiz/exam attempts, goals, notes, bookmarks, flashcard scheduling, offline packages and backup/recovery.
- PWA metadata, offline fallback, versioned service-worker caches and GitHub Pages deployment configuration.
- Local assessment centre, learning intelligence and offline study assistant; optional AI tutor is disabled by default.

## Local installation

Use Node.js 22 and npm. Open Terminal in the project folder containing `package.json`.

```sh
npm ci
npm run dev
```

Open the full local URL printed by Vite and keep the terminal running. The server handles lesson files and navigation. Opening a local HTML file directly cannot run this app.

Choose **Ocean life**, **Robotics** or **Space** on the homepage. Select the + marker to follow a topic. Use **Settings** to choose Abyss or Reading, reduced motion and English, Hinglish or both languages.

### Use the offline build

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4186 --strictPort
```

Visit [the local preview](http://127.0.0.1:4186/). Wait for the home screen, open **Offline downloads**, choose a department and wait until it says **Downloaded**. Open the full library, formulas, exams and study assistant once online to make their indexes available offline. The development server leaves service workers disabled.

Use the same browser, hostname and port to see your existing progress. Each device stores its own records in IndexedDB. Export a backup in Settings before changing origins. When an update is ready, save your work, close all PELAGOS tabs, wait a few seconds and reopen. Check download status after an update.

### Preview on a phone

From a trusted private Wi-Fi network, run `npm run preview -- --host 0.0.0.0 --port 4186` after building. On the phone, open the **Network** URL printed by Vite. The computer must stay on. Use a secure HTTPS deployment for installation and offline features on the phone. The loopback address opens the current device only.

## Validation commands

```sh
npx playwright install chromium
npm run typecheck
npm run lint
npm test -- --run
npm run audit:production
npm run check:generated
npm run build
npm run test:e2e
node scripts/validate-curriculum.mjs
node scripts/validate-dependency-graph.mjs
node scripts/validate-content-schema.mjs
node scripts/validate-assessment-integration.mjs
```

The Playwright suite starts a local production preview. Its network-disabled tests cover cached lessons, offline packages and local backup/recovery. Manual accessibility, scientific review and real deployed-origin tests remain necessary.

## GitHub Pages

The workflow at `.github/workflows/deploy-pages.yml` runs local checks and Chromium tests, builds with `VITE_BASE_PATH=/PELAGOS/` and checks the publishing source. When Pages is unavailable or set to branch publishing the deploy job is skipped with a warning. For a future deployment choose **Settings → Pages → GitHub Actions**, then run the workflow. The current `404.html` assumes the repository name is `PELAGOS`; change its `base` constant if the repository is renamed.

For a local base-path build:

```sh
VITE_BASE_PATH=/PELAGOS/ npm run build
VITE_BASE_PATH=/PELAGOS/ npm run preview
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
