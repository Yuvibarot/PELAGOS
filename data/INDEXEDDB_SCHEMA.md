# PELAGOS — IndexedDB User-Data Schema

**Status:** Phase 01 design; no runtime database yet
**Database name:** `pelagos-local`
**Current target version:** `3`

Learner data is local by default. Educational content packages are versioned separately from private learner records. Any future sync must be opt-in and must not be required for study.

## Object stores

| Store | Key | Purpose | Required fields |
|---|---|---|---|
| `schema_meta` | `key` | Current schema and migration audit | `key`, `schemaVersion`, `updatedAt` |
| `learner_profile` | `id` | Optional local profile | `id`, `schemaVersion`, `createdAt`, `updatedAt` |
| `preferences` | `key` | Language mode, theme, motion and reading settings | `key`, `value`, `updatedAt` |
| `progress` | `lessonId` | Completion and resume state | `lessonId`, `status`, `percent`, `lastPosition`, `updatedAt` |
| `study_sessions` | `id` | Active study-time intervals | `id`, `lessonId`, `startedAt`, `endedAt`, `durationSeconds` |
| `goals` | `id` | Daily/weekly goals | `id`, `period`, `target`, `completed`, `updatedAt` |
| `plans` | `id` | Custom study plans | `id`, `title`, `itemIds`, `updatedAt` |
| `quiz_attempts` | `id` | Objective assessment history | `id`, `assessmentId`, `answers`, `score`, `submittedAt` |
| `exam_attempts` | `id` | Examination history | `id`, `examId`, `answers`, `score`, `submittedAt` |
| `projects` | `id` | Practical-project progress | `id`, `projectId`, `status`, `notesRef`, `updatedAt` |
| `flashcards` | `cardId` | Spaced-repetition state | `cardId`, `dueAt`, `intervalDays`, `ease`, `lapses`, `updatedAt` |
| `notes` | `id` | Private learner notes | `id`, `contentId`, `body`, `createdAt`, `updatedAt` |
| `bookmarks` | `id` | Saved content locations | `id`, `contentId`, `location`, `createdAt` |
| `content_packages` | `packageId` | Installed content manifest metadata | `packageId`, `version`, `sizeBytes`, `installedAt` |
| `search_documents` | `contentId` | Local retrieval index source records | `contentId`, `title`, `tokens`, `packageId` |
| `offline_downloads` | `packageId` | Download state and errors | `packageId`, `status`, `requestedAt`, `completedAt`, `error` |
| `exports` | `id` | Export audit metadata only; not a backup substitute | `id`, `schemaVersion`, `createdAt`, `sha256` |

All records carry `schemaVersion`, `createdAt` where applicable, `updatedAt` where mutable, and an `origin` field for imported data. Notes and profile data are private local data.

## Migration strategy

1. Open the database with an integer version.
2. In `onupgradeneeded`, apply only forward migrations from `oldVersion` to `newVersion`; never delete a learner store as a shortcut.
3. Add stores/indexes first, then transform records with a bounded cursor.
4. Preserve unknown fields during migrations where safe and write a migration record to `schema_meta`.
5. If a record cannot be migrated, retain it in a quarantine/export path and show the learner an actionable warning.
6. Test every migration from a fixture of the immediately previous version and at least one older version.
7. Export/import before public release; imports validate schema, reject unknown dangerous values and never overwrite silently.

### Planned versions

- **v1:** `preferences`, `progress`, `schema_meta`.
- **v2:** `study_sessions`, `notes`, `bookmarks`, `exports`; add timestamps and progress position.
- **v3:** goals, plans, assessments, projects, flashcards, content packages, search documents and offline-download state.

## Data safety requirements

- No personal data in content packages or Git.
- No external telemetry by default.
- Service-worker updates must not clear IndexedDB.
- A learner can export and import their records without an account.
- UI must distinguish “not started” from “no data available”; never invent progress, streaks or weak topics.
