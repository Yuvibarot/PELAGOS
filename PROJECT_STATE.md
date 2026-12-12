# PELAGOS — Project State

**Snapshot:** 2026-12-12
**Phase:** Phase 02 — visual identity and application shell
**Overall status:** `Shell implemented; substantive academic content intentionally not started`

## Repository baseline

- The workspace began with permanent project documents and a clean Git checkpoint.
- No pre-existing application implementation or dependency manifest existed.
- Phase 01 adds a reproducible curriculum generator, generated manifest, dependency graph, content schema, IndexedDB design and architecture/test strategy.
- Phase 02 adds the React/TypeScript/Vite runtime, visual identity, responsive shell, local search, theme/motion preferences and reusable design-system demonstration.
- The full manifest is lazy-loaded; a generated lightweight summary powers the initial shell and directory/search surfaces.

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

- No substantive bilingual lesson is authored or published.
- No scientific claim is marked `scientifically-reviewed`.
- No scientific simulator or lesson animation is implemented; the landing scene is a procedural orientation visual, not a scientific model.
- PWA packaging, IndexedDB learner-data adapter and offline content downloads are not implemented.
- Academic routes outside the Phase 02 shell remain truthful planned/queued states.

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

## Recommended next phase

**Phase 03 — executable content foundation and first authored batch.** Add the validated content loader, versioned IndexedDB adapter and one complete bilingual D01 lesson only after its source records and scientific visual model are reviewed. Do not author the remaining blueprint records automatically.

