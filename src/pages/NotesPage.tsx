import { FieldArt } from '../components/FieldArt';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AcademicSidebar } from '../components/AcademicSidebar';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { getLesson } from '../data/curriculum';
import { getLearnerRecords, type BookmarkRecord, type NoteRecord } from '../data/learnerDb';

export function NotesPage() {
  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [bookmarks, setBookmarks] = useState<BookmarkRecord[]>([]);
  const [error, setError] = useState<string>();

  useEffect(() => {
    void Promise.all([
      getLearnerRecords<NoteRecord>('notes'),
      getLearnerRecords<BookmarkRecord>('bookmarks'),
    ]).then(([nextNotes, nextBookmarks]) => {
      setNotes(nextNotes.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)));
      setBookmarks(nextBookmarks.sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
    }).catch((reason: unknown) => setError(reason instanceof Error ? reason.message : 'Local notebook data is unavailable.'));
  }, []);

  return <div className="catalogue-page notes-page"><AcademicSidebar /><div className="catalogue-main">
    <Breadcrumbs items={[{ label: 'PELAGOS', href: '/' }, { label: 'Notes & bookmarks' }]} />
    <header className="dashboard-header study-mast"><FieldArt id="D20" /><div><span className="eyebrow">Private local notebook</span><h1>Notes & bookmarks.</h1><p>Only records saved in this browser appear here. Nothing is inferred from an empty notebook.</p></div></header>
    {error ? <div className="data-error-panel" role="alert"><span className="eyebrow">Local data unavailable</span><p>{error} No notes or bookmarks are fabricated.</p></div> : <div className="dashboard-grid notes-grid">
      <section className="dashboard-section"><div className="dashboard-section-heading"><span className="eyebrow">{notes.length} saved</span><h2>Notes</h2></div>{notes.length ? <div className="dashboard-list">{notes.map((note) => <article className="dashboard-row notes-row" key={note.id}><div><span className="eyebrow">{note.updatedAt.slice(0, 10)}</span><strong>{getLesson(note.lessonId)?.title.en ?? note.lessonId}</strong><p>{note.body}</p></div><Link className="text-link" to={`/lessons/${note.lessonId}`}>Open lesson ↗</Link></article>)}</div> : <NotebookEmpty text="Save a note from a lesson to keep a private local reminder." />}</section>
      <section className="dashboard-section"><div className="dashboard-section-heading"><span className="eyebrow">{bookmarks.length} saved</span><h2>Bookmarks</h2></div>{bookmarks.length ? <div className="dashboard-list">{bookmarks.map((bookmark) => <Link className="dashboard-row" to={`/lessons/${bookmark.lessonId}`} key={bookmark.id}><span className="eyebrow">Bookmarked {bookmark.createdAt.slice(0, 10)}</span><strong>{bookmark.label ?? getLesson(bookmark.lessonId)?.title.en ?? bookmark.lessonId}</strong><span>Open lesson ↗</span></Link>)}</div> : <NotebookEmpty text="Bookmark a lesson when you want a local return point." />}</section>
    </div>}
  </div></div>;
}

function NotebookEmpty({ text }: { text: string }) {
  return <div className="dashboard-empty"><span className="signal-dot" /><strong>Nothing saved yet.</strong><p>{text}</p><Link className="text-link" to="/departments">Browse departments ↗</Link></div>;
}
