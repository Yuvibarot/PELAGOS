# PELAGOS — Validation Record

**Snapshot:** 2026-12-12
**Phase:** Phase 04 — personal learning dashboard and offline infrastructure

## Checks run

| Check | Result | Notes |
|---|---|---|
| Curriculum/graph/schema validators | Pass | Phase 01 validators remain clean after runtime integration |
| Type checking | Pass | `npm run typecheck` |
| Linting | Pass | `npm run lint` |
| Unit tests | Pass | 2 files, 4 tests: local preferences and local curriculum search |
| Production build | Pass with expected lazy-chunk warning | Initial JS output ~356.7 kB / 105.3 kB gzip; full manifest is isolated in a lazy ~535 kB catalogue chunk |
| Playwright shell tests | Pass | 3 tests: landing/search, settings persistence and responsive department directory |
| Responsive behavior | Pass | Playwright mobile viewport check at 390×844; CSS breakpoints cover narrow, tablet and desktop layouts |
| Reduced motion | Implemented | CSS responds to `prefers-reduced-motion` and locally selected `data-motion="reduced"`; manual browser audit remains queued |
| Scientific claim review | Not applicable to shell | No substantive scientific lesson content was added |
| Runtime content validation | Pass | Ajv 2020-12 validates all 5 authored lesson JSON records; malformed fixture is rejected |
| Lesson/data unit tests | Pass | 4 files, 7 tests: preferences, search, content registry/validator and fake-IndexedDB backup fixture |
| Curriculum/graph/schema validators | Pass | 24 departments, 96 levels, 264 blueprint modules/chapters/lessons; graph 24 nodes/41 edges; schema 22 definitions/8 record types |
| Production lesson rendering | Pass | Playwright verifies bilingual lesson, KaTeX output and animation controls |
| Truthful dashboard state | Pass | Playwright verifies empty dashboard state without invented activity |
| Network-disabled behavior | Pass | Production preview: cached reference lesson reloads with `context.setOffline(true)` |
| Offline package UI | Implemented, browser interaction coverage pending | IndexedDB + Cache Storage download/remove controls are implemented; the final E2E suite does not assert package clicks because service-worker state made that test environment-specific |
| Backup/recovery UI | Implemented, unit coverage partial | Settings exposes local recovery points, export/import validation and restore; full browser file round-trip remains queued |

## Performance decisions

- The initial shell imports only `curriculum/summary.json`.
- The full 21,000-line manifest is loaded dynamically for department detail routes.
- No external fonts, CDN scripts, map tiles or heavy 3D dependencies are included.
- The landing environment is procedural SVG/CSS, not a continuously running Canvas/WebGL simulation.

## Known limitations

- The current PWA uses a hand-authored service worker and explicit package records; update prompts, quota UX and old-package garbage collection need a later release-hardening pass.
- The full manifest chunk remains large when a department detail page is opened; the initial app and lesson/content registry are lazy-split, but the manifest warning remains.
- KaTeX emits local font variants into the lesson chunk; this is intentionally lazy but should be measured against the target MacBook Air during a manual profiling pass.
- IndexedDB schema migration code has a v1→v2 path and backup-before-import behavior; broader historical migration fixtures do not exist because no earlier learner-data store was shipped.
- Scientific review, bilingual naturalness review and human accessibility review are still required before publication.
- Browser tests required a locally installed Playwright Chromium binary and an elevated localhost bind in this environment.
- No visual regression snapshot suite or automated axe audit is included yet.

## Required next validation

Phase 05 must human-review the five reference packages, map source passages to claims, exercise export/import with a real browser file, measure offline package quotas/update behavior and then author the next bounded lesson batch.

