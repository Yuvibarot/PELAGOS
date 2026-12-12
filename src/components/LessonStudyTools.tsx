import { useEffect, useState } from 'react';
import { getLearnerRecord, saveNote, toggleBookmark, type BookmarkRecord, type NoteRecord } from '../data/learnerDb';

export function LessonStudyTools({ lessonId }: { lessonId: string }) {
  const [bookmarked, setBookmarked] = useState(false);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);
  useEffect(() => { void Promise.all([getLearnerRecord<BookmarkRecord>('bookmarks', lessonId), getLearnerRecord<NoteRecord>('notes', lessonId)]).then(([bookmark, existingNote]) => { setBookmarked(Boolean(bookmark)); setNote(existingNote?.body ?? ''); }).catch(() => undefined); }, [lessonId]);
  async function bookmark() { try { setBookmarked(await toggleBookmark(lessonId, 'Lesson bookmark')); } catch { setSaved(false); } }
  async function save() { try { await saveNote(lessonId, note); setSaved(true); window.setTimeout(() => setSaved(false), 1500); } catch { setSaved(false); } }
  return <section className="study-tools" aria-label="Private study tools"><div className="study-tools-heading"><div><span className="eyebrow">Private field notes</span><h2>Make this lesson yours.</h2></div><button className={`button ${bookmarked ? 'button-primary' : 'button-secondary'}`} type="button" onClick={() => void bookmark()} aria-pressed={bookmarked}>{bookmarked ? 'Bookmarked' : 'Bookmark lesson'}</button></div><label className="note-editor">Note<textarea value={note} onChange={(event) => setNote(event.target.value)} placeholder="Write a local note about this lesson…" rows={4} /></label><div className="study-tools-footer"><button className="button button-quiet" type="button" onClick={() => void save()}>Save note locally</button>{saved ? <span className="status-pill status-teal">Saved</span> : <span>Never sent to a server.</span>}</div></section>;
}
