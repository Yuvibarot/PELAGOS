import { departments } from './curriculum';
import { lessonRegistry } from '../content/registry';
import type { AssessmentItem, LessonRecord, LocalizedText } from '../content/types';

export type AssessmentScope = 'chapter' | 'department' | 'mixed';
export type DifficultyFilter = 'all' | 'introductory' | 'intermediate' | 'advanced' | 'research';

export interface AssessmentQuestion {
  id: string;
  lessonId: string;
  departmentId: string;
  moduleId: string;
  chapterId: string;
  lessonTitle: LocalizedText;
  type: AssessmentItem['type'];
  prompt: LocalizedText;
  options?: AssessmentItem['options'];
  answer: string | number;
  unit?: string;
  tolerance?: number;
  explanation: LocalizedText;
  difficulty: AssessmentItem['difficulty'];
  gradingMode: AssessmentItem['gradingMode'];
  sourceRequirement: string;
  topic: string;
}
export interface PracticeExercise {
  id: string;
  lessonId: string;
  departmentId: string;
  title: LocalizedText;
  steps: LocalizedText[];
  result: LocalizedText;
  interpretation: LocalizedText;
}
export interface CapstoneProjectRecord {
  contentType: 'practical-project';
  id: string;
  title: LocalizedText;
  brief: LocalizedText;
  prerequisites: Array<{ id: string; kind: string; reason: LocalizedText }>;
  deliverables: LocalizedText[];
  rubric: LocalizedText[];
  safetyBoundary: LocalizedText;
  sourceRequirements: string[];
  departmentId: string;
}

export interface ChapterTestRecord {
  id: string;
  chapterId: string;
  departmentId: string;
  title: LocalizedText;
  questionIds: string[];
}

export interface DepartmentExamRecord {
  id: string;
  departmentId: string;
  title: LocalizedText;
  questionIds: string[];
  capstoneId?: string;
}

export interface AssessmentCatalogAudit {
  departments: number;
  lessons: number;
  lessonsWithQuestions: number;
  lessonsWithFlashcards: number;
  lessonsWithPractice: number;
  chapterTests: number;
  departmentExams: number;
  capstones: number;
  departmentsMissingCapstone: string[];
  complete: boolean;
}

export * from './intelligence';

const projectModules = import.meta.glob('../../content/projects/*.json', { eager: true, import: 'default' }) as Record<string, unknown>;

function departmentIdFromProject(path: string, record: { id?: string; prerequisites?: Array<{ id?: string }> }) {
  const pathMatch = path.match(/D\d{2}/)?.[0];
  if (pathMatch) return pathMatch;
  const prerequisiteMatch = record.prerequisites?.map((item) => item.id ?? '').join(' ').match(/D\d{2}/)?.[0];
  return prerequisiteMatch ?? '';
}

function isProject(record: unknown): record is Omit<CapstoneProjectRecord, 'departmentId'> {
  return Boolean(record && typeof record === 'object' && (record as { contentType?: unknown }).contentType === 'practical-project');
}

export const capstoneProjects: CapstoneProjectRecord[] = Object.entries(projectModules)
  .filter(([, record]) => isProject(record))
  .map(([path, record]) => ({ ...(record as Omit<CapstoneProjectRecord, 'departmentId'>), departmentId: departmentIdFromProject(path, record as { id?: string; prerequisites?: Array<{ id?: string }> }) }));

export const capstoneProjectsByDepartment = new Map(capstoneProjects.map((project) => [project.departmentId, project]));

function questionFromAssessment(lesson: LessonRecord, item: AssessmentItem): AssessmentQuestion {
  return {
    id: item.id,
    lessonId: lesson.id,
    departmentId: lesson.departmentId,
    moduleId: lesson.moduleId,
    chapterId: lesson.chapterId,
    lessonTitle: lesson.title,
    type: item.type,
    prompt: item.prompt,
    options: item.options,
    answer: item.answer,
    unit: item.unit,
    tolerance: item.tolerance,
    explanation: item.explanation,
    difficulty: item.difficulty,
    gradingMode: item.gradingMode,
    sourceRequirement: item.sourceRequirement,
    topic: lesson.title.en,
  };
}

export const questionBank: AssessmentQuestion[] = Array.from(lessonRegistry.values()).flatMap((lesson) => lesson.assessments.map((item) => questionFromAssessment(lesson, item)));
export const practiceExercises: PracticeExercise[] = Array.from(lessonRegistry.values()).flatMap((lesson) => lesson.examples.map((example) => ({ id: example.id, lessonId: lesson.id, departmentId: lesson.departmentId, title: example.title, steps: example.steps, result: example.result, interpretation: example.interpretation })));

export const chapterTests: ChapterTestRecord[] = Array.from(new Set(Array.from(lessonRegistry.values()).map((lesson) => lesson.chapterId))).map((chapterId) => {
  const lessons = Array.from(lessonRegistry.values()).filter((lesson) => lesson.chapterId === chapterId);
  return { id: `${chapterId}-TEST`, chapterId, departmentId: lessons[0]?.departmentId ?? '', title: { en: `${chapterId} chapter test`, hinglish: `${chapterId} chapter test` }, questionIds: questionBank.filter((question) => question.chapterId === chapterId).map((question) => question.id) };
});

export const departmentExams: DepartmentExamRecord[] = departments.map((department) => ({
  id: `${department.id}-EXAM`,
  departmentId: department.id,
  title: { en: `${department.id} department examination`, hinglish: `${department.id} department examination` },
  questionIds: questionBank.filter((question) => question.departmentId === department.id).map((question) => question.id),
  capstoneId: capstoneProjectsByDepartment.get(department.id)?.id,
}));

const questionById = new Map(questionBank.map((question) => [question.id, question]));

export function getQuestionsForLesson(lessonId: string) {
  return questionBank.filter((question) => question.lessonId === lessonId);
}

export function getChapterTest(chapterId: string) {
  return chapterTests.find((test) => test.chapterId === chapterId);
}

export function getDepartmentExam(departmentId: string) {
  return departmentExams.find((exam) => exam.departmentId === departmentId);
}

export function getQuestionsForExam(ids: string[]) {
  return ids.map((id) => questionById.get(id)).filter((question): question is AssessmentQuestion => Boolean(question));
}

function stableScore(value: string, seed: string) {
  let hash = 2166136261;
  for (const char of `${seed}:${value}`) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return hash >>> 0;
}

export function buildExam(options: { scope: AssessmentScope; departmentId?: string; chapterId?: string; difficulty: DifficultyFilter; durationMinutes: number; randomize: boolean }, seed = 'pelagos') {
  let pool = questionBank;
  if (options.scope === 'chapter' && options.chapterId) pool = pool.filter((question) => question.chapterId === options.chapterId);
  if (options.scope === 'department' && options.departmentId) pool = pool.filter((question) => question.departmentId === options.departmentId);
  if (options.scope === 'mixed' && options.departmentId) pool = pool.filter((question) => question.departmentId === options.departmentId);
  if (options.difficulty !== 'all') pool = pool.filter((question) => question.difficulty === options.difficulty);
  const sorted = options.randomize ? [...pool].sort((a, b) => stableScore(a.id, seed) - stableScore(b.id, seed)) : [...pool];
  const limit = options.scope === 'chapter' ? 10 : options.scope === 'department' ? 18 : 12;
  const questions = sorted.slice(0, Math.min(limit, sorted.length));
  return { id: `EXAM-${options.scope}-${seed}`, questions, durationMinutes: Math.max(1, Math.min(180, options.durationMinutes)) };
}

export function evaluateQuestion(question: AssessmentQuestion, rawAnswer: string | undefined): boolean | null {
  if (question.gradingMode !== 'automatic') return null;
  if (!rawAnswer?.trim()) return false;
  if (question.type === 'numeric') {
    const value = Number(rawAnswer);
    return Number.isFinite(value) && Math.abs(value - Number(question.answer)) <= (question.tolerance ?? 0);
  }
  return rawAnswer.trim().toLowerCase() === String(question.answer).trim().toLowerCase();
}

export function getAssessmentCatalogAudit(): AssessmentCatalogAudit {
  const lessons = Array.from(lessonRegistry.values());
  const departmentsMissingCapstone = departments.filter((department) => !capstoneProjectsByDepartment.has(department.id)).map((department) => department.id);
  const lessonsWithQuestions = lessons.filter((lesson) => lesson.assessments.length > 0).length;
  const lessonsWithFlashcards = lessons.filter((lesson) => lesson.flashcards.length > 0).length;
  const lessonsWithPractice = lessons.filter((lesson) => lesson.examples.length > 0).length;
  return { departments: departments.length, lessons: lessons.length, lessonsWithQuestions, lessonsWithFlashcards, lessonsWithPractice, chapterTests: chapterTests.length, departmentExams: departmentExams.length, capstones: capstoneProjectsByDepartment.size, departmentsMissingCapstone, complete: lessonsWithQuestions === lessons.length && lessonsWithFlashcards === lessons.length && lessonsWithPractice === lessons.length && chapterTests.length > 0 && departmentExams.length === departments.length && departmentsMissingCapstone.length === 0 };
}
