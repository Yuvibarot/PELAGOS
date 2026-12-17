import { Link } from 'react-router-dom';
import { EquationRenderer } from '../components/EquationRenderer';
import { getLesson } from '../content/registry';
import type { LessonSummary } from '../data/curriculum';
import { usePreferences } from '../app/PreferencesContext';
import { getLocalizedText } from '../content/localization';

interface CollectionProps {
  lessons: LessonSummary[];
  formulas: boolean;
  filter: string;
  limit: number;
  more: () => void;
}

export default function Collection({ lessons, formulas, filter, limit, more }: CollectionProps) {
  const { preferences } = usePreferences();
  const entries = lessons.flatMap(({ id }) => {
    const lesson = getLesson(id);
    if (!lesson) return [];
    const records = formulas ? lesson.equations : lesson.references;
    return records.map((record) => ({ lesson, record }));
  }).filter(({ lesson, record }) => {
    if (!filter) return true;
    const terms = 'latex' in record
      ? [record.latex, record.caption.en, record.caption.hinglish, ...record.variables.flatMap((v) => [v.symbol, v.unit, v.name.en, v.name.hinglish])]
      : [record.authority, record.title, record.urlOrDoi];
    return [lesson.title.en, lesson.title.hinglish, lesson.id, ...terms].some((text) => text.toLowerCase().includes(filter));
  });
  return <>
    <p role="status">{entries.length} {formulas ? 'equations' : 'lesson citations'}</p>
    {entries.slice(0, limit).map(({ lesson, record }) =>
      <article key={lesson.id + record.id}>
        {'latex' in record ? <>
          <small>{record.modelType}</small>
          <strong>{getLocalizedText(record.caption, preferences.language)}</strong>
          <EquationRenderer latex={record.latex} display />
          <p>{record.variables.map((v) => v.symbol + ' (' + v.unit + ')').join(' · ')}</p>
        </> : <>
          <small>{record.authority} · {record.reviewStatus} · {record.accessedDate}</small>
          <strong>{/^https?:\/\//i.test(record.urlOrDoi)
            ? <a href={record.urlOrDoi} target="_blank" rel="noopener noreferrer">{record.title} ↗</a>
            : record.title + ' · ' + record.urlOrDoi}</strong>
          <p>{getLocalizedText(record.scopeAndLimitations, preferences.language)}</p>
        </>}
        <Link to={'/lessons/' + lesson.id + (formulas ? '#equations' : '#references')}>{lesson.title.en} →</Link>
      </article>)}
    {entries.length > limit && <button className="button button-secondary" onClick={more}>Show more</button>}
  </>;
}
