# PELAGOS — Institute of Ocean, Earth & Beyond

**From the Abyss to the Cosmos.**

## Phase 04 status

The PELAGOS visual identity, responsive application shell, schema-driven lesson engine and local-first learning infrastructure are implemented. Five substantive reference lessons are available with `needs-verification` status; the rest of the curriculum remains governed by the Phase 01 blueprint.

The repository includes:

- all 24 departments and four learning levels;
- a generated curriculum manifest with stable module, chapter and lesson blueprint IDs;
- prerequisites, study estimates, career relevance and source requirements;
- a validated dependency graph;
- a JSON Schema content contract;
- IndexedDB user-data and migration design;
- route, component, offline, asset and testing architecture;
- project governance, scientific review and safety boundaries.
- a responsive React/TypeScript/Vite shell with dark abyss and academic reading modes;
- original SVG wordmark, favicon and procedural ocean-to-cosmos landing scene;
- department directory, department blueprint pages, academic navigation, local search, settings and design-system demonstration;
- unit and Playwright shell tests.
- five bilingual reference lessons with KaTeX, animations, assessments and flashcards;
- native IndexedDB progress, sessions, notes, bookmarks, goals, backups and migration boundary;
- dashboard, planner, prerequisite-aware recommendations and explicit offline department package controls;
- installable web app metadata, versioned service-worker caches and offline fallback.

No lesson is published yet. Inventory entries are not placeholders for learner-facing pages; they are authoring contracts that must be replaced by reviewed bilingual content in later batches.

## Start with the project

- [AGENTS.md](AGENTS.md) — permanent implementation and safety rules.
- [PROJECT_BIBLE.md](PROJECT_BIBLE.md) — mission, boundaries and product decisions.
- [PROJECT_STATE.md](PROJECT_STATE.md) — actual phase status and next action.
- [CURRICULUM.md](CURRICULUM.md) — curriculum contract and validation commands.
- [curriculum/manifest.json](curriculum/manifest.json) — generated complete inventory.
- [curriculum/dependency-graph.json](curriculum/dependency-graph.json) — machine-readable dependency graph.
- [DEPENDENCY_GRAPH.md](DEPENDENCY_GRAPH.md) — human-readable graph rationale.
- [content/schema.json](content/schema.json) — validated content schema.
- [data/INDEXEDDB_SCHEMA.md](data/INDEXEDDB_SCHEMA.md) — local learner-data design.
- [ARCHITECTURE.md](ARCHITECTURE.md) — routes, components, offline, assets and tests.
- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) — visual tokens, modes and accessibility direction.
- [CONTENT_STANDARDS.md](CONTENT_STANDARDS.md) — lesson and assessment standards.
- [SOURCES.md](SOURCES.md) — evidence strategy and source families.
- [REVIEW_QUEUE.md](REVIEW_QUEUE.md) — unresolved scientific and product claims.
- [TASKS.md](TASKS.md) — Phase 02 and later backlog.
- [VALIDATION.md](VALIDATION.md) — actual checks and limitations.

## Development and validation commands

Install and run the shell with:

```sh
npm install
npm run dev
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

The curriculum validators remain available through the Node.js runtime:

```sh
node scripts/generate-curriculum.mjs
node scripts/validate-curriculum.mjs
node scripts/validate-dependency-graph.mjs
node scripts/validate-content-schema.mjs
```

## Scientific and professional boundary

PELAGOS is an independent educational resource. It is not accredited, does not provide professional certification or operational navigation, and does not replace supervised training for diving, submersibles, offshore work, aviation, electrical systems or pressure systems.

