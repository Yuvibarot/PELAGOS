# PELAGOS — Validation Record

**Snapshot:** 2026-12-12
**Phase:** Phase 02 visual identity and application shell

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

## Performance decisions

- The initial shell imports only `curriculum/summary.json`.
- The full 21,000-line manifest is loaded dynamically for department detail routes.
- No external fonts, CDN scripts, map tiles or heavy 3D dependencies are included.
- The landing environment is procedural SVG/CSS, not a continuously running Canvas/WebGL simulation.

## Known limitations

- PWA/service worker, IndexedDB learner data, offline packages and substantive lesson routes remain Phase 03 work.
- Academic routes outside the shell are truthful queued states rather than completed content.
- The full manifest chunk remains large when a department detail page is opened; future content packaging should split by department/package.
- Browser tests required a locally installed Playwright Chromium binary and an elevated localhost bind in this environment.
- No visual regression snapshot suite or automated axe audit is included yet.

## Required next validation

Phase 03 must add content fixture validation, IndexedDB migration/export tests, one reviewed bilingual lesson, one scientific visual model and an accessibility audit before expanding the shell’s academic depth.

