# PELAGOS — Validation Record

**Snapshot:** 2026-12-12
**Phase:** Phase 04 — personal learning dashboard and offline infrastructure

## Checks run

| Check | Result | Notes |
|---|---|---|
| Curriculum/graph/schema validators | Pass | Phase 01 validators remain clean after runtime integration |
| Type checking | Pass | `npm run typecheck` |
| Linting | Pass | `npm run lint` |
| Unit tests | Pass | 4 files, 9 tests: preferences, search, content validation and learner-data migration/backup fixtures |
| Production build | Pass with expected lazy-chunk warning | Initial JS output 367.95 kB / 109.03 kB gzip; full manifest is isolated in a lazy 535.04 kB catalogue chunk |
| Playwright shell tests | Pass | 9 tests: shell, hierarchy, lesson rendering, truthful dashboard, network-disabled lesson reload, package download/update/removal and browser backup round-trip |
| Responsive behavior | Pass | Playwright mobile viewport check at 390×844; CSS breakpoints cover narrow, tablet and desktop layouts |
| Reduced motion | Implemented | CSS responds to `prefers-reduced-motion` and locally selected `data-motion="reduced"`; manual browser audit remains queued |
| Scientific claim review | Not applicable to shell | No substantive scientific lesson content was added |
| Runtime content validation | Pass | Ajv 2020-12 validates all 5 authored lesson JSON records; malformed fixture is rejected |
| Lesson/data unit tests | Pass | 4 files, 7 tests: preferences, search, content registry/validator and fake-IndexedDB backup fixture |
| Curriculum/graph/schema validators | Pass | 24 departments, 96 levels, 264 blueprint modules/chapters/lessons; graph 24 nodes/41 edges; schema 22 definitions/8 record types |
| Production lesson rendering | Pass | Playwright verifies bilingual lesson, KaTeX output and animation controls |
| Truthful dashboard state | Pass | Playwright verifies empty dashboard state without invented activity |
| Network-disabled behavior | Pass | Production preview: cached reference lesson reloads with `context.setOffline(true)` |
| Offline package UI | Pass | Playwright exercises an authored package download and removal with service workers blocked; package-version updates, quota checks and partial-cache cleanup are covered in the implementation |
| Backup/recovery UI | Pass | Playwright exercises browser JSON export/import and verifies restored completion on the dashboard; unit tests cover validation and v1→v2 migration |

## Performance decisions

- The initial shell imports only `curriculum/summary.json`.
- The full 21,000-line manifest is loaded dynamically for department detail routes.
- No external fonts, CDN scripts, map tiles or heavy 3D dependencies are included.
- The landing environment is procedural SVG/CSS, not a continuously running Canvas/WebGL simulation.

## Known limitations

- The current PWA uses a hand-authored service worker and explicit package records; device-specific quota measurement, interrupted-download testing and old-package garbage collection remain release-hardening checks.
- The full manifest chunk remains large when a department detail page is opened; the initial app and lesson/content registry are lazy-split, but the manifest warning remains.
- KaTeX emits local font variants into the lesson chunk; this is intentionally lazy but should be measured against the target MacBook Air during a manual profiling pass.
- IndexedDB schema migration code has a v1→v2 path, a synthetic v1 fixture, backup-before-import behavior and future-version rejection; no older public learner-data release exists to provide a historical fixture.
- Scientific review, bilingual naturalness review and human accessibility review are still required before publication.
- Browser tests required a locally installed Playwright Chromium binary and an elevated localhost bind in this environment.
- No visual regression snapshot suite or automated axe audit is included yet.

## Required next validation

Before release, human-review the five reference packages, map source passages to claims, perform the target MacBook Air quota/interrupted-download audit and complete the accessibility review. Only then should Phase 05 author the next bounded lesson batch.

