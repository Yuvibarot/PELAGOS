import { flattenSearchRecords } from '../data/curriculum';

export type SearchRecord = ReturnType<typeof flattenSearchRecords>[number];

const records = flattenSearchRecords();

export function searchPelagos(query: string, limit = 8): SearchRecord[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return records.slice(0, limit);
  const terms = normalized.split(/\s+/).filter(Boolean);
  return records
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
