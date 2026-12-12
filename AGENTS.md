# PELAGOS Agent Instructions

## Purpose

PELAGOS is an independent, bilingual learning platform for ocean, Earth and beyond disciplines. These instructions are permanent implementation rules for every human or AI contributor.

## Source of truth

- `PROJECT_BIBLE.md` defines product scope and non-goals.
- `CURRICULUM.md` defines the canonical academic hierarchy and stable IDs.
- `CONTENT_STANDARDS.md` defines lesson, assessment, bilingual and review requirements.
- `ARCHITECTURE.md` defines technical boundaries and dependency policy.
- `SIMULATION_MODELS.md` defines the approved model contract for scientific interactives.
- `SOURCES.md` and `REVIEW_QUEUE.md` define evidence status. Unverified claims must never be presented as reviewed facts.
- `PROJECT_STATE.md`, `TASKS.md`, `VALIDATION.md` and `CHANGELOG.md` describe actual implementation state.

When documents disagree, preserve user data and working behavior, then update the documents as part of the same change. Do not silently invent a new convention.

## Non-negotiable rules

1. Work incrementally. Implement one validated phase at a time.
2. Do not claim a route, lesson, simulator, citation, assessment or offline package is complete unless it works and meets its definition of done.
3. Keep content, presentation, scientific models and user data separate.
4. Use stable IDs and schema migrations. Never discard existing learner data during an update.
5. Every substantive lesson must meet the full checklist in `CONTENT_STANDARDS.md`, including complete English and natural Roman-script Hinglish.
6. Distinguish established facts, simplified models, estimates, hypotheses and future technologies.
7. Safety-critical material is educational awareness only. Never provide unsafe operating, emergency, pressure-hull, life-support or unqualified diving instructions.
8. Never add fake statistics, testimonials, citations, credentials, salaries, institutional requirements or working controls that do nothing.
9. External AI, paid services, accounts and cloud notebooks are optional. Core study functionality must work offline after an explicit download.
10. Do not execute arbitrary user Python in the browser. Code examples are opt-in, sandboxed where applicable and clearly separated from operations lessons.
11. Respect reduced motion, keyboard access, readable contrast, screen readers and low-memory devices.
12. Use bundled assets and deterministic local behavior where possible. Do not introduce an unnecessary dependency or CDN.

## Before editing

- Inspect the repository and current `PROJECT_STATE.md`.
- Read the relevant specification document(s).
- Check `git status` and preserve unrelated user changes.
- Identify whether the change affects scientific claims, user data, routing, offline behavior or accessibility.

## During editing

- Prefer small, reviewable changes.
- Use TypeScript strictness and validated structured content.
- Give every new route, lesson, simulator and dataset a stable ID.
- Add or update tests beside the affected behavior.
- Add sources and assumptions at authoring time, not as a cleanup step.
- Mark incomplete work with an explicit status badge such as `Planned`, `In progress`, `Draft`, `Needs review` or `Experimental`.

## After editing

- Run the relevant unit, type, accessibility and end-to-end checks.
- Test at narrow and wide supported widths and with reduced motion where relevant.
- Verify that offline and migration behavior preserve user data where relevant.
- Update the applicable project documentation.
- Record known limitations in `VALIDATION.md`.
- Create a Git checkpoint only after validation passes; keep commits focused and descriptive.

## Scientific review rule

Content is `Scientifically reviewed` only when a reviewer has checked the claim against an authoritative source or peer-reviewed literature, the source and access/version date are recorded, the assumptions and scope are stated, and any uncertainty is visible to the learner. Otherwise use `Draft`, `Needs verification` or `Review queued`.

## Security and privacy

- Never commit API keys, tokens, credentials or personal learner data.
- Treat notes, bookmarks, progress and imported files as private local data by default.
- Explain before any external provider receives learner content.
- Validate imported content and use safe rendering for Markdown/MDX.

