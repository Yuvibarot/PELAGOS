# PELAGOS — Phase 30 Production Readiness Report

**Date:** 2026-12-17
**Result:** `PASS_WITH_REVIEW` — not release-complete

Phase 30 audited the repository, curriculum coverage, content records, runtime routes, local data surfaces, PWA packaging, bundle layout and automated browser behavior. The audit deliberately does not turn structural checks into scientific approval.

## Actual inventory

| Inventory | Count | Audit result |
|---|---:|---|
| Departments | 24 | All expected IDs present |
| Learning levels | 96 | Four per department |
| Manifest lessons | 264 | 264 authored packages covered |
| Authored/schema-valid lessons | 264 | 264/264 pass Ajv validation |
| Practical projects/capstones | 24 | One per department |
| Animation instances | 264 | Duplicate global IDs corrected and tested |
| Laboratory instances | 126 | 90 laboratory kinds; model-boundary fields present |
| Lesson assessments | 550 | Connected to derived exams |
| Flashcards | 792 | Connected to lesson revision surfaces |
| Worked/practice examples | 286 | Present in all lessons |
| Reference records | 856 | URL/DOI syntax checked locally |
| Extracted hydrography model | 1 | Three tests include sign conventions and answer checks. Most laboratory models still need independent fixtures. |

## Implemented audit and production work

- Added `scripts/audit-production-readiness.mjs` and `npm run audit:production`. It checks manifest coverage, schema validity, duplicate IDs, bilingual presence, references, local assets, animation/media links, laboratory contracts, routes, PWA files and deployment configuration.
- Corrected four duplicate D15 animation IDs and scoped the conflicting D14 laboratory IDs by lesson.
- Corrected the D08 `D08-L3-M09`/`D08-L4-M09` manifest mismatch.
- Repaired the academic sidebar’s `/notes` link with a real IndexedDB notes/bookmarks page.
- Added route, keyboard, reduced-motion, static-visual, mobile-navigation, offline-shell and local-notebook browser tests in `e2e/production.spec.ts`.
- Added GitHub Pages configuration: `.github/workflows/deploy-pages.yml`, `public/404.html`, base-aware `BrowserRouter`, relative manifest URLs, scoped service-worker registration and version-30 caches.
- Kept the full registry out of the initial reader and landing bundle. The reader fetches one validated record. The local root build's largest scripts are approximately 470 kB for the main entry and 392 kB for the lesson route before gzip.
- Added three WebP scene panoramas, two subject sheets, new install icons, two local typefaces, canvas particles, an echo demonstration and theme-aware study surfaces. A fresh local subpath visit recorded about 1.85 MB decoded resources before later browsing, with one script and no lesson records. This measurement excludes background service-worker provisioning.
- All 264 lessons use the updated player. There are 43 process diagrams and 221 interactive scene illustrations. Chromium exercised the latter at two widths and in two themes, including play, pause, step, inspection, adjustments and reset. No new academic inventory or learner data format was introduced by the visual change.

## Acceptance results

| Acceptance area | Result | Evidence |
|---|---|---|
| Curriculum, dependency graph and schema | Pass | `node scripts/validate-curriculum.mjs`, `node scripts/validate-dependency-graph.mjs`, `node scripts/validate-content-schema.mjs` |
| Assessment integration | Pass | `node scripts/validate-assessment-integration.mjs` |
| Production audit | Pass with review | `npm run audit:production`: zero errors, eleven warning entries |
| Type checking | Pass | `npm run typecheck` |
| Linting | Pass | `npm run lint` |
| Unit tests | Pass | `npm test -- --run`: 7 files, 50 tests |
| Production build | Pass | Root and subpath builds succeeded |
| End-to-end/browser tests | Pass | `npm run test:e2e`: 57/57 Chromium tests with retries disabled |
| Offline acceptance | Pass in Chromium | A fresh offline tab rendered a downloaded D01 lesson, three panoramas, all 24 covers, icons and local fonts under the repository base path |
| GitHub Pages base build | Pass locally | `VITE_BASE_PATH=/PELAGOS/ npm run build`; assets, `dist/404.html`, manifest and SW checks pass |
| Accessibility | Automated partial pass | Keyboard focus, labels, reduced motion and static alternatives covered; manual contrast/screen-reader/device testing remains |
| Migration preservation | Automated partial pass | Retained a bookmark and note after local worker rotation. Real stored v1/v2 browser profiles remain untested |

## Claims awaiting verification

All 264 lessons remain `needs-verification`; none is marked scientifically reviewed. Human review is still required for:

- scientific definitions, equations, units, numerical examples, simplified-model regimes and source passages across D01–D24;
- all 264 animation models and 126 laboratories, especially the 90 kinds without shared pure-function fixtures;
- observed-data extracts, synthetic-data labels, dataset licences, checksums and external source reachability;
- bilingual naturalness and scientific parity, including 5,609 exact English/Hinglish localized nodes flagged for technical-label/proper-name review;
- standards, regulations, medical/safety, diving, offshore, aviation, electrical, pressure-system and autonomy boundaries;
- current mission/status claims, instrument examples, career responsibilities, admissions, scholarships, organizations and financial-planning wording in D24.

## Known limitations

1. Full-library, formulas, exam and assistant tools still load the full registry on demand. Open them while online to prime their caches.
2. No shared pure scientific-model fixture suite exists for all laboratory kinds.
3. Initial HTTP checks found 4 missing targets and other inconclusive responses among 266 URLs. Verify passages, final destinations and licences using [SOURCES.md](SOURCES.md).
4. Real VoiceOver/NVDA, contrast, tablet/phone hardware and deployed-origin PWA tests remain open.
5. IndexedDB migration has automated coverage but not a test copied from real v1/v2 browser profiles.
6. GitHub Pages configuration is prepared but has not been smoke-tested on an external deployed site.
7. Automated questions and self-evaluation do not provide accreditation, human-level subjective marking or professional qualification.

## Exact next action

Review the visual build on physical devices in both themes. Start with the homepage, diagram zoom and settings. Then check the open evidence, model, database and deployment items in [REVIEW_QUEUE.md](REVIEW_QUEUE.md). This report covers local testing only.
