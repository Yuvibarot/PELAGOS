import { getRelatedLessons, getLesson, lessonRegistry } from '../content/registry';
import type { LessonRecord, LocalizedText } from '../content/types';

export interface LocalSearchHit {
  lesson: LessonRecord;
  score: number;
  excerpt: string;
  referenceIds: string[];
}

export interface GlossaryHit {
  term: string;
  definition: LocalizedText;
  lessonId: string;
}

function terms(query: string) {
  return query.toLowerCase().trim().split(/\s+/).filter((term) => term.length > 1);
}

function searchableText(lesson: LessonRecord) {
  return [lesson.title.en, lesson.title.hinglish, lesson.terminology.map((item) => `${item.term} ${item.definition.en} ${item.definition.hinglish}`).join(' '), lesson.language.en.introduction, lesson.language.en.sections.map((section) => `${section.heading} ${section.paragraphs.join(' ')}`).join(' ')].join(' ').toLowerCase();
}

function makeExcerpt(lesson: LessonRecord, queryTerms: string[]) {
  const sections = lesson.language.en.sections;
  const match = sections.find((section) => queryTerms.some((term) => `${section.heading} ${section.paragraphs.join(' ')}`.toLowerCase().includes(term)));
  const source = match?.paragraphs[0] ?? lesson.language.en.introduction;
  return source.length > 300 ? `${source.slice(0, 297)}…` : source;
}

export function searchLocalStudyIndex(query: string, limit = 8): LocalSearchHit[] {
  const queryTerms = terms(query);
  if (queryTerms.length === 0) return [];
  return Array.from(lessonRegistry.values()).map((lesson) => {
    const text = searchableText(lesson);
    const title = lesson.title.en.toLowerCase();
    const score = queryTerms.reduce((total, term) => total + (title.includes(term) ? 5 : text.includes(term) ? 1 : 0), 0);
    return { lesson, score, excerpt: makeExcerpt(lesson, queryTerms), referenceIds: lesson.references.map((reference) => reference.id) };
  }).filter((hit) => hit.score > 0).sort((a, b) => b.score - a.score || a.lesson.id.localeCompare(b.lesson.id)).slice(0, limit);
}

export function searchLocalGlossary(query: string, limit = 12): GlossaryHit[] {
  const queryTerms = terms(query);
  if (queryTerms.length === 0) return [];
  return Array.from(lessonRegistry.values()).flatMap((lesson) => lesson.terminology.map((item) => ({ term: item.term, definition: item.definition, lessonId: lesson.id }))).filter((item) => queryTerms.some((term) => `${item.term} ${item.definition.en} ${item.definition.hinglish}`.toLowerCase().includes(term))).slice(0, limit);
}

export function relatedLessonsFor(lessonId: string, limit = 6) {
  const lesson = getLesson(lessonId);
  if (!lesson) return [];
  const explicit = getRelatedLessons(lesson);
  const explicitIds = new Set(explicit.map((item) => item.id));
  const sameDepartment = Array.from(lessonRegistry.values()).filter((item) => item.departmentId === lesson.departmentId && item.id !== lesson.id && !explicitIds.has(item.id)).slice(0, limit);
  return [...explicit, ...sameDepartment].slice(0, limit);
}

export function buildLocalAnswer(query: string) {
  const hits = searchLocalStudyIndex(query, 5);
  if (hits.length === 0) return { answer: 'The local index found no matching lesson excerpt. Try a named concept, instrument, equation or department.', hits: [] as LocalSearchHit[] };
  return { answer: `The local index found ${hits.length} cited lesson excerpt${hits.length === 1 ? '' : 's'} for “${query.trim()}”. Read the linked lesson and its references before treating the excerpt as an answer.`, hits };
}
