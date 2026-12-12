# PELAGOS — Project State

**Snapshot:** 2026-12-12
**Phase:** Phase 04 — personal learning dashboard and offline infrastructure
**Overall status:** `Phase 04 implementation and automated validation complete; scientific review, broad authoring and device-specific release audits remain queued`

## Repository baseline

- The workspace began with permanent project documents and a clean Git checkpoint.
- No pre-existing application implementation or dependency manifest existed.
- Phase 01 adds a reproducible curriculum generator, generated manifest, dependency graph, content schema, IndexedDB design and architecture/test strategy.
- Phase 02 adds the React/TypeScript/Vite runtime, visual identity, responsive shell, local search, theme/motion preferences and reusable design-system demonstration.
- The full manifest is lazy-loaded; a generated lightweight summary powers the initial shell and directory/search surfaces.
- Phase 03 adds validated schema-driven bilingual lesson packages, KaTeX equations, accessible animation playback, hierarchy routes and five complete reference lessons.
- Phase 04 adds native IndexedDB repositories, migration/versioning, progress/check persistence, dashboard/planner/recommendations, explicit offline package controls, PWA metadata/service worker and backup/recovery actions.

## Phase 01 and Phase 02 completed

- 24 complete department definitions with four learning levels each.
- 264 coherent module-level lesson blueprints, explicitly marked inventory rather than authored lessons.
- Stable department, level, module, chapter and lesson IDs.
- Prerequisite concepts, study estimates, learning-objective requirements, career relevance and source-family requirements for every blueprint.
- Academic dependency graph connecting mathematics, physics, electronics, oceanography, hydrography, navigation, robotics, AI and data science.
- JSON Schema contract for lessons, formulas, visuals, simulations, assessments, flashcards, references and practical projects.
- IndexedDB stores, migration plan, export/import and data-safety requirements.
- Route map, component boundaries, offline strategy, asset organization and testing approach.
- Curriculum, graph, schema and documentation validators.
- Original PELAGOS SVG wordmark and favicon.
- Cinematic procedural ocean-to-cosmos landing scene with vessel silhouette, depth layers and orbital field.
- Responsive top navigation, mobile navigation, academic sidebar, breadcrumbs and global search dialog.
- Dark abyss mode, clean academic reading mode, reduced-motion preference and local settings persistence.
- Manifest-backed department directory, department blueprint pages and academic route states.
- Reusable scientific cards, equation cards, annotated diagrams, charts, technical tables, instrument panels, timelines and assessment interfaces.
- Design-system demonstration route at `/design-system`.
- Unit tests and Playwright shell checks for search, preferences, responsive layout and persisted theme.

## Explicitly not completed

- No lesson is published or marked `scientifically-reviewed`; the five reference lessons are `needs-verification` with checked source candidates.
- The five reference animations are educational SVG/state models, not certified simulators or operational tools.
- Only five lessons have authored packages; the remaining curriculum manifest records are still blueprints.
- PWA shell caching and explicit authored-lesson package storage are implemented; package-version update UX, storage-quota guards, removal cleanup and browser coverage are complete. Device-specific quota measurement and interrupted-download auditing remain release checks.
- The learner-data adapter is implemented with a v2 schema and backup/restore, but no cloud sync, account or backend exists by design.

## Decisions

| ID | Decision | Rationale | Status |
|---|---|---|---|
| D-001 | Phase 01 keeps authored lesson count at zero | Blueprint breadth must not be mistaken for educational depth | Accepted |
| D-002 | One integrated lesson blueprint per module | Makes all hierarchy IDs explicit without splitting trivial definitions | Accepted |
| D-003 | Generated manifest is checked in | Reviewers and static hosts can inspect the full blueprint without a build step | Accepted |
| D-004 | Concepts can be prerequisites before lesson packages exist | Preserves graph integrity without inventing unfinished lesson content | Accepted |
| D-005 | Phase 02 locks a lean React/Vite shell toolchain without adding heavy scientific dependencies | Keeps the shell maintainable on the target device while leaving model-specific packages for later phases | Accepted |
| D-006 | Full curriculum manifest is dynamically loaded; summary is bundled | Keeps the initial shell light while preserving the complete catalogue for academic routes | Accepted |
| D-007 | Phase 02 uses original SVG/procedural visuals only | Avoids external asset licensing and CDN dependencies during shell work | Accepted |
| D-008 | Phase 03 stores complete lesson packages as validated JSON and lazy-loads the content registry | Keeps scientific truth in structured records and protects the initial shell bundle | Accepted |
| D-009 | Phase 04 uses native IndexedDB plus Cache Storage instead of a wrapper or backend | Keeps learner data local, auditable and dependency-light | Accepted |
| D-010 | Dashboard metrics are computed only from stored activity | Prevents fabricated progress, streaks or study-time claims | Accepted |
| D-011 | Package writes check available browser storage and remove partial cache entries on failure | Prevents a failed offline write from claiming readiness or leaving orphaned payloads | Accepted |
| D-012 | Browser tests use client-side route transitions for package controls | Keeps package UI coverage independent from service-worker navigation state while testing the same production components | Accepted |

## Recommended next phase

**Phase 05 — reviewed ocean-core authoring and learning-loop hardening.** Human-review the five reference packages, add source passage mappings, measure package quotas/update behavior and author the next deliberate lesson batch without converting blueprints into filler.

