import { assertLesson } from './validator';

// Both the reader and offline downloads use the same content-hashed files.
const urls = import.meta.glob<string>('../../content/lessons/*.json', {
  eager: true, query: '?url&no-inline', import: 'default',
});

export function lessonUrl(id: string) {
  const url = urls['../../content/lessons/' + id + '.json'];
  if (!url) throw new Error('Unknown lesson ' + id);
  return url;
}

export async function fetchLesson(id: string, signal?: AbortSignal) {
  const response = await fetch(lessonUrl(id), { signal });
  if (!response.ok) throw new Error('Lesson unavailable');
  const record = assertLesson(await response.clone().json(), id);
  if (record.contentType !== 'lesson' || record.id !== id) throw new Error('Wrong lesson record');
  return { record, response };
}
