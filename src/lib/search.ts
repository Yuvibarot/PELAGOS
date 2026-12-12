import { flattenSearchRecords } from '../data/curriculum';

export type SearchRecord = ReturnType<typeof flattenSearchRecords>[number];

const records = flattenSearchRecords();

function rankRecords(source: SearchRecord[], query: string, limit: number): SearchRecord[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return source.slice(0, limit);
  const terms = normalized.split(/\s+/).filter(Boolean);
  return source
    .map((record) => {
      const haystack = `${record.title} ${record.eyebrow} ${record.description}`.toLowerCase();
      const score = terms.reduce((total, term) => total + (haystack.includes(term) ? (record.title.toLowerCase().includes(term) ? 4 : 1) : 0), 0);
      return { record, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.record.title.localeCompare(b.record.title))
    .slice(0, limit)
    .map(({ record }) => record);
}

export function searchPelagos(query: string, limit = 8): SearchRecord[] {
  return rankRecords(records, query, limit);
}

export async function searchPelagosWithLessons(query: string, limit = 8): Promise<SearchRecord[]> {
  const { lessonRegistry } = await import('../content/registry');
  const authoredLessonRecords = Array.from(lessonRegistry.values()).map((lesson) => ({
    id: lesson.id,
    title: lesson.title.en,
    eyebrow: `${lesson.departmentId} · Authored reference lesson`,
    description: `${lesson.difficulty} · ${lesson.estimatedMinutes} minutes · ${lesson.status}`,
    href: `/lessons/${lesson.id}`,
    kind: 'lesson' as const,
  }));
  return rankRecords([...records, ...authoredLessonRecords], query, limit);
}
