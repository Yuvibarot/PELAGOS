import { validateContentRecord } from './validator';
import type { ContentValidationError, LessonRecord } from './types';

const lessonModules = import.meta.glob('../../content/lessons/*.json', {
  eager: true,
  import: 'default',
}) as Record<string, unknown>;

const lessonEntries = Object.entries(lessonModules).sort(([a], [b]) => a.localeCompare(b));
const validationErrors: ContentValidationError[] = [];
const lessons: LessonRecord[] = [];
const seenIds = new Set<string>();

for (const [file, rawRecord] of lessonEntries) {
  const errors = validateContentRecord(rawRecord, file);
  validationErrors.push(...errors);
  if (errors.length > 0) continue;
  const lesson = rawRecord as LessonRecord;
  if (seenIds.has(lesson.id)) {
    validationErrors.push({ file, id: lesson.id, message: `duplicate lesson ID ${lesson.id}` });
    continue;
  }
  seenIds.add(lesson.id);
  lessons.push(lesson);
}

export const lessonRegistry = new Map(lessons.map((lesson) => [lesson.id, lesson]));
export const lessonIds = lessons.map((lesson) => lesson.id);
export const contentIntegrity = {
  valid: validationErrors.length === 0,
  errors: validationErrors,
  recordCount: lessonEntries.length,
  validLessonCount: lessons.length,
};

export function getLesson(id: string | undefined): LessonRecord | undefined {
  return id ? lessonRegistry.get(id) : undefined;
}

export function getLessonsForDepartment(departmentId: string): LessonRecord[] {
  return lessons.filter((lesson) => lesson.departmentId === departmentId);
}

export function getRelatedLessons(lesson: LessonRecord): LessonRecord[] {
  return lesson.relatedLessonIds.map((id) => lessonRegistry.get(id)).filter((item): item is LessonRecord => Boolean(item));
}
