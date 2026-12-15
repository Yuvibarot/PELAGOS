import { departments } from './curriculum';
import { getLesson, lessonRegistry } from '../content/registry';
import type { AssessmentItem, LessonRecord, LocalizedText } from '../content/types';
import type { LearnerSnapshot, QuizResultRecord } from './learnerDb';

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

export interface WeakTopic {
  lessonId: string;
  departmentId: string;
  title: LocalizedText;
  attempts: number;
  correct: number;
  accuracy: number;
  lastAttemptAt: string;
}

export interface DailyRecommendation {
  id: string;
  kind: 'weak-topic' | 'spaced-review' | 'continue' | 'prerequisite-ready';
  title: LocalizedText;
  description: LocalizedText;
  lessonId?: string;
  cardId?: string;
  priority: number;
}

export interface LearningIntelligence {
  hasQuizEvidence: boolean;
  weakTopics: WeakTopic[];
  dueFlashcards: LearnerSnapshot['flashcards'];
  recommendations: DailyRecommendation[];
}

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
  if (question.gradingMode !== 'automatic' || rawAnswer === undefined || rawAnswer.trim() === '') return null;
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

function quizGroups(results: QuizResultRecord[]) {
  const groups = new Map<string, QuizResultRecord[]>();
  for (const result of results) {
    if (result.selfAssessed) continue;
    groups.set(result.lessonId, [...(groups.get(result.lessonId) ?? []), result]);
  }
  return groups;
}

export function getWeakTopics(snapshot: LearnerSnapshot): WeakTopic[] {
  return Array.from(quizGroups(snapshot.quizResults).entries()).map(([lessonId, results]) => {
    const lesson = getLesson(lessonId);
    const correct = results.filter((result) => result.correct).length;
    return lesson ? { lessonId, departmentId: lesson.departmentId, title: lesson.title, attempts: results.length, correct, accuracy: correct / results.length, lastAttemptAt: [...results].sort((a, b) => b.submittedAt.localeCompare(a.submittedAt))[0].submittedAt } : undefined;
  }).filter((topic): topic is WeakTopic => topic !== undefined && topic.accuracy < 0.7).sort((a, b) => a.accuracy - b.accuracy || b.lastAttemptAt.localeCompare(a.lastAttemptAt));
}

function readyLessons(snapshot: LearnerSnapshot) {
  const completed = new Set(snapshot.progress.filter((item) => item.completed).map((item) => item.lessonId));
  return Array.from(lessonRegistry.values()).filter((lesson) => !completed.has(lesson.id) && lesson.prerequisites.every((prerequisite) => prerequisite.kind !== 'lesson' || completed.has(prerequisite.id)));
}

export function getLearningIntelligence(snapshot: LearnerSnapshot, now = new Date()): LearningIntelligence {
  const weakTopics = getWeakTopics(snapshot);
  const dueFlashcards = snapshot.flashcards.filter((card) => !card.dueAt || new Date(card.dueAt).getTime() <= now.getTime());
  const inProgress = snapshot.progress.filter((item) => item.progressPercent > 0 && !item.completed).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  const recommendations: DailyRecommendation[] = [];
  weakTopics.slice(0, 3).forEach((topic, index) => recommendations.push({ id: `weak-${topic.lessonId}`, kind: 'weak-topic', title: topic.title, description: { en: `Your recorded quiz accuracy is ${Math.round(topic.accuracy * 100)}% across ${topic.attempts} attempt${topic.attempts === 1 ? '' : 's'}. Revisit the explanation and retry.`, hinglish: `Aapki recorded quiz accuracy ${Math.round(topic.accuracy * 100)}% hai, ${topic.attempts} attempt ke across. Explanation revisit karke retry karo.` }, lessonId: topic.lessonId, priority: 100 - index }));
  dueFlashcards.slice(0, 4).forEach((card, index) => { const lesson = getLesson(card.lessonId); if (lesson) recommendations.push({ id: `review-${card.id}`, kind: 'spaced-review', title: lesson.title, description: { en: `Flashcard review due; last reviewed ${new Date(card.lastReviewedAt).toLocaleDateString()}.`, hinglish: `Flashcard review due hai; last review ${new Date(card.lastReviewedAt).toLocaleDateString()} ko hua tha.` }, lessonId: card.lessonId, cardId: card.cardId, priority: 80 - index }); });
  inProgress.slice(0, 2).forEach((item, index) => { const lesson = getLesson(item.lessonId); if (lesson) recommendations.push({ id: `continue-${item.lessonId}`, kind: 'continue', title: lesson.title, description: { en: `${item.progressPercent}% reading progress is stored locally.`, hinglish: `${item.progressPercent}% reading progress locally stored hai.` }, lessonId: lesson.id, priority: 60 - index }); });
  readyLessons(snapshot).slice(0, 4).forEach((lesson, index) => recommendations.push({ id: `ready-${lesson.id}`, kind: 'prerequisite-ready', title: lesson.title, description: { en: 'Available from the curriculum prerequisites currently recorded.', hinglish: 'Current curriculum prerequisites ke basis par available hai.' }, lessonId: lesson.id, priority: 40 - index }));
  return { hasQuizEvidence: snapshot.quizResults.some((result) => !result.selfAssessed), weakTopics, dueFlashcards, recommendations: recommendations.sort((a, b) => b.priority - a.priority).slice(0, 8) };
}
