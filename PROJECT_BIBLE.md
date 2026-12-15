# PELAGOS — Project Bible

**Status:** Phase 30 production readiness audit implemented with `PASS_WITH_REVIEW`; scientific, subjective-assessment, privacy, accessibility, migration and deployment review remains required
**Version:** 0.30.0
**Date:** 2026-12-15
**Tagline:** From the Abyss to the Cosmos.

## Mission

PELAGOS is a permanent, free-first, offline-capable and bilingual learning ecosystem that helps an AI and Data Science engineering student progress from scientific intuition to advanced preparation for hydrography, ocean mapping, underwater navigation, marine robotics, subsea positioning, scientific expeditions and related careers.

It is an independent learning resource, not an accredited institution, professional certification provider, operational navigation system or substitute for supervised training.

## Phase 30 production boundary

The repository-wide audit has zero structural errors and reports actual content and runtime counts, but it does not promote any scientific claim to approved status. The platform is not release-complete until human scientific review, live citation/licence verification, manual accessibility/device review, real browser migration testing and a deployed GitHub Pages smoke test are recorded.

## Phase 29 assessment and learning intelligence

Phase 29 derives a validated assessment catalog from all 264 authored lessons: 550 lesson-level questions, 264 chapter tests, 24 department examination records and 24 department capstones. The `/exams` route supports chapter, department and mixed modes with department, difficulty, duration and randomization controls. Automatic items use their authored answer and numerical tolerance; scenario and reviewer-assessed items expose model answers and self-evaluation boundaries without claiming accreditation or human-level marking.

Learner data schema version 3 adds `examAttempts` and spaced-repetition fields to the existing IndexedDB repository. The v1/v2 migration path creates the new store without discarding progress, and backup/import/restore preserve it. `/dashboard` and `/planner` use only recorded quiz, flashcard, progress and attempt evidence for weak-topic analysis and daily recommendations.

`/offline-assistant` searches bundled lesson text, terminology and reference IDs without a network request. The optional compatible-provider tutor adapter is disabled by default, never stores provider keys and warns users not to send private notes, credentials or operational data. Offline/local search remains the fallback when a provider is unavailable.

## Primary learner and constraints

The primary learner is an undergraduate AI and Data Science student in India, around semester five, expecting to graduate around 2028. The learner prefers scientific equipment, navigation, sonar, geographic exploration and field technology over conventional software development. Affordability, scholarships and employability matter; future higher-education budget is approximately ₹5–10 lakh, subject to verification.

The target device is a MacBook Air M1 with 8 GB RAM. The product must remain useful after the original coding subscription ends and must not depend on mandatory paid APIs, accounts or hosted notebooks.

## Product principles

1. **Scientific before spectacular:** every visual earns its place by explaining a mechanism, relationship or uncertainty.
2. **Learn by connected systems:** lessons link prerequisites, equipment, mathematics, data, field practice and careers.
3. **Bilingual without distortion:** English and natural Roman-script Hinglish carry the same meaning, equations, examples and objectives.
4. **Local-first ownership:** progress, notes, content packages and preferences belong to the learner and work without a server.
5. **Honest boundaries:** simplified models, uncertainty, safety limits and professional requirements are visible.
6. **Depth without filler:** module and lesson counts reflect meaningful learning units, not arbitrary pagination.
7. **Ocean first, beyond optional:** astronomy, aviation and space are independent optional tracks, not substitutes for the ocean core.

## Academic hierarchy

`Department → Learning level → Module → Chapter → Lesson → Concept → Exercise → Assessment`

Levels:

- **L1 Explorer:** beginner, intuitive and vocabulary-building.
- **L2 Practitioner:** undergraduate theory, instrumentation and practical applications.
- **L3 Specialist:** advanced undergraduate and master's preparation.
- **L4 Researcher:** optional advanced theory, literature reading and research exploration.

Cross-department prerequisites are represented as a directed graph. The graph must be checked for cycles and broken references during content validation.

The complete machine-readable inventory is `curriculum/manifest.json`; the hierarchy remains the canonical blueprint contract. Two hundred and sixty-four substantive bilingual lesson packages are now learner-facing with `needs-verification` status: eleven integrated packages for each department D01 through D24, with five early packages also serving as the original reference lessons. The dependency graph is `curriculum/dependency-graph.json` and is explained in `DEPENDENCY_GRAPH.md`.

## Scope and route inventory

These are the permanent route families; entries marked by an authored phase exist, while the remaining routes are planned and must not be mistaken for implemented features.

| Route family | Planned paths |
|---|---|
| Entry and personal learning | `/`, `/dashboard`, `/planner`, `/notes`, `/bookmarks`, `/flashcards`, `/settings` |
| Academic catalogue | `/departments`, `/departments/:departmentId`, `/levels/:levelId`, `/modules/:moduleId`, `/chapters/:chapterId`, `/lessons/:lessonId`, `/curriculum`, `/knowledge-map` |
| Laboratories | `/labs`, `/labs/:labId` |
| Reference collections | `/atlas`, `/species`, `/equipment`, `/vessels`, `/vehicles`, `/timeline`, `/library`, `/formulas`, `/glossary` |
| Practice and evaluation | `/projects`, `/quiz`, `/exams`, `/exams/:examId` |
| Career and access | `/careers`, `/higher-studies`, `/offline-assistant`, `/ai-tutor` |
| Trust and product | `/about`, `/sources`, `/review-queue` |

Individual department, level, module, chapter, lesson, laboratory and assessment pages must be real routes with shareable URLs and useful empty/error states. They must not be sections hidden inside one giant page.

## Content and status vocabulary

Each content item has a lifecycle status: `Planned`, `Draft`, `Needs verification`, `Scientifically reviewed`, `Published`, `Retired`. Published content must carry a review date and source links. A route can be implemented while its content remains visibly `Draft`; this is preferable to fabricated completeness.

## Personal learning system

The local learner model covers preferences, completion, active study time, goals, plans, quiz attempts, examinations, project progress, flashcards, notes, bookmarks, streaks and resume position. Recommendations use actual activity and prerequisite edges only. The UI must not show invented progress or claim that a weak topic exists without evidence.

## Assessment boundary

Automatically graded formats include multiple choice, multiple answer, true/false, matching and numeric answers with explicit units/tolerances. Descriptive answers and practical assignments are self-assessed with model answers and rubrics; the platform must not claim human-level automatic evaluation.

## Scientific and safety boundary

Operational, diving, pressure, electrical, aviation and life-support topics are conceptual and training-aware. PELAGOS must not provide unsafe DIY pressure-hull construction, unqualified dive procedures, life-support modification instructions or emergency operating procedures. Simplified simulators must say they are not certified operational, navigation, diving or emergency-response systems.

## Risks

| Risk | Impact | Mitigation | Owner/status |
|---|---|---|---|
| Scientific claim or citation is wrong | Learner harm and loss of trust | Source registry, review queue, dated review status, uncertainty labels | Content system / open |
| Scope becomes too large | No coherent usable product | Ship a vertical slice, prioritize ocean core and stable schemas | Product / open |
| Heavy 3D/simulation work harms 8 GB performance | Poor learning experience | Canvas/SVG first, reduced detail, lazy loading, performance budgets | Frontend / open |
| Bilingual prose becomes literal or inconsistent | Mislearning and exclusion | Native-quality review, parity checks, shared equations/objectives | Content / open |
| Offline storage grows uncontrollably | Disk and startup problems | Explicit packages, size estimates, quotas, no silent large downloads | Platform / open |
| Browser persistence schema breaks | Learner data loss | Versioned migrations, export/import, migration tests | Data / open |
| Career/scholarship information changes | Misleading decisions | Dated sources, eligibility caveats, review reminders | Careers / open |
| Simulations are mistaken for operational tools | Safety risk | Scope banners, assumptions, limitations and no real-time claims | Simulation / open |
| Optional external AI leaks private notes | Privacy risk | Disabled by default, consent and redaction warning | AI / open |

## Dependencies and unresolved decisions

- Confirm whether future authoring will use validated JSON/YAML, MDX, or a hybrid; the schema must remain presentation-independent.
- Select exact compatible versions for React, Vite, Router, Tailwind, IndexedDB wrapper, search, math, charting, mapping, 3D and PWA tooling after the package scaffold is created.
- Decide whether map tiles are bundled, user-provided, or external with a graceful no-map mode; no provider is mandatory at foundation stage.
- Decide the minimum offline package granularity and storage quota UX after measuring real content assets.
- Define the human scientific review workflow and reviewer roles; no content is scientifically reviewed by default.
- Determine the export format for learner data and notes, with privacy and forward compatibility.
- Confirm the scope of any local model integration; it must remain optional and cannot be a prerequisite for the offline assistant.

## Definition of done

A feature is complete only when functionality, substantive content, navigation, bilingual parity, sources, assumptions, responsive behavior, accessibility, offline behavior where relevant, automated tests and documentation all match its declared status.

