import { flattenSearchRecords } from '../data/curriculum';

export type SearchRecord = ReturnType<typeof flattenSearchRecords>[number];

const records = flattenSearchRecords();

function rankRecords(source: SearchRecord[], query: string, limit: number): SearchRecord[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return source.slice(0, limit);
  const terms = normalized.split(/\s+/).filter(Boolean);
  return source
    .map((record) => {
      const haystack = `${record.title} ${record.eyebrow} ${record.description} ${record.keywords}`.toLowerCase();
      const title = record.title.toLowerCase();
      const score = record.id.toLowerCase() === normalized ? 1000
        : terms.every((term) => haystack.includes(term))
          ? (title.startsWith(normalized) ? 10 : 0) + (record.kind === 'module' ? 0 : 2)
            + terms.reduce((total, term) => total + (title.includes(term) ? 4 : 1), 0)
          : 0;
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
