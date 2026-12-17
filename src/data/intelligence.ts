import { getLesson, lessonRegistry } from './curriculum';
import type { LocalizedText } from '../content/types';
import type { LearnerSnapshot, QuizResultRecord } from './learnerDb';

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
  return Array.from(lessonRegistry.values()).filter((lesson) => !completed.has(lesson.id) && lesson.requires.every((id) => completed.has(id)));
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
