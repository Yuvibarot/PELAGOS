# PELAGOS — IndexedDB User-Data Schema

**Status:** Phase 04 native runtime implementation
**Database name:** `pelagos-learner-data`
**Current runtime version:** `2`

Learner data is local by default. Educational content packages are versioned separately from private learner records. Any future sync must be opt-in and must not be required for study.

## Object stores

| Store | Key | Purpose | Required fields |
|---|---|---|---|
| `progress` | `lessonId` | Completion and resume state | `lessonId`, `progressPercent`, `completed`, `lastOpenedAt`, `updatedAt` |
| `studySessions` | `id` | Measured active study intervals | `id`, `lessonId`, `startedAt`, `endedAt`, `durationSeconds` |
| `quizResults` | `id` | Objective assessment history | `id`, `lessonId`, `assessmentId`, `answer`, `correct`, `submittedAt` |
| `bookmarks` | `id` | Saved lesson locations | `id`, `lessonId`, `createdAt` |
| `notes` | `id` | Private learner notes | `id`, `lessonId`, `body`, `updatedAt` |
| `flashcards` | `id` | Flashcard review state | `id`, `lessonId`, `cardId`, `reviewCount`, `lastReviewedAt` |
| `goals` | `id` | Private learning goals | `id`, `title`, `targetLessonIds`, `completed`, `createdAt` |
| `offlinePackages` | `departmentId` | Explicit package status and estimate | `departmentId`, `packageVersion`, `status`, `byteEstimate`, `lessonIds` |
| `backups` | `id` | Internal recovery points | `id`, `createdAt`, `schemaVersion`, `stores` |
| `meta` | `key` | Reserved migration metadata | `key`, `value` |

Mutable records carry timestamps appropriate to their store. The backup envelope carries `schemaVersion`; imported records retain their record fields and are not silently discarded. Notes, progress, goals and backup data are private local data.

## Migration strategy

1. Open the database with an integer version.
2. In `onupgradeneeded`, apply only forward migrations from `oldVersion` to `newVersion`; never delete a learner store as a shortcut.
3. Add stores/indexes first, then transform records with a bounded cursor.
4. Preserve unknown fields during migrations where safe and write a migration record to `schema_meta`.
5. If a record cannot be migrated, retain it in a quarantine/export path and show the learner an actionable warning.
6. Test every migration from a fixture of the immediately previous version and at least one older version.
7. Export/import before public release; imports validate schema, reject unknown dangerous values and never overwrite silently.

### Runtime versions

- **v1:** initial progress, session, quiz, bookmark, note, flashcard, goal and offline-package stores.
- **v2:** add `backups` and `meta` stores without deleting v1 learner data. This is the current runtime version.

The implementation is in [`src/data/learnerDb.ts`](../src/data/learnerDb.ts). `onupgradeneeded` applies only forward migrations. Imports validate the backup envelope and create a fresh internal backup before merging. Restore clears and repopulates only learner stores from a selected internal backup; it never touches content packages or preferences.

## Data safety requirements

- No personal data in content packages or Git.
- No external telemetry by default.
- Service-worker updates must not clear IndexedDB.
- A learner can export and import their records without an account.
- UI must distinguish “not started” from “no data available”; never invent progress, streaks or weak topics.
