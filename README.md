# PELAGOS — Institute of Ocean, Earth & Beyond

**From the Abyss to the Cosmos.**

## Phase 01 status

This repository contains the permanent academic and technical blueprint. It does not contain an executable application yet.

Phase 01 includes:

- all 24 departments and four learning levels;
- a generated curriculum manifest with stable module, chapter and lesson blueprint IDs;
- prerequisites, study estimates, career relevance and source requirements;
- a validated dependency graph;
- a JSON Schema content contract;
- IndexedDB user-data and migration design;
- route, component, offline, asset and testing architecture;
- project governance, scientific review and safety boundaries.

The blueprint contains no substantive published lessons. Inventory entries are not placeholders for learner-facing pages; they are authoring contracts that must be replaced by reviewed bilingual content in later batches.

## Start with the blueprint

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
- [CONTENT_STANDARDS.md](CONTENT_STANDARDS.md) — lesson and assessment standards.
- [SOURCES.md](SOURCES.md) — evidence strategy and source families.
- [REVIEW_QUEUE.md](REVIEW_QUEUE.md) — unresolved scientific and product claims.
- [TASKS.md](TASKS.md) — Phase 02 and later backlog.
- [VALIDATION.md](VALIDATION.md) — actual checks and limitations.

## Validation commands

The foundation has no runtime dependency installation. Use the system Node.js runtime:

```sh
node scripts/generate-curriculum.mjs
node scripts/validate-curriculum.mjs
node scripts/validate-dependency-graph.mjs
node scripts/validate-content-schema.mjs
```

The executable React/Vite/test toolchain will be selected and locked in Phase 02.

## Scientific and professional boundary

PELAGOS is an independent educational resource. It is not accredited, does not provide professional certification or operational navigation, and does not replace supervised training for diving, submersibles, offshore work, aviation, electrical systems or pressure systems.

