import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { searchPelagos, searchPelagosWithLessons, type SearchRecord } from '../lib/search';
import { Icon } from './Icon';

export function SearchDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const [results, setResults] = useState<SearchRecord[]>(() => searchPelagos(''));

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setResults(searchPelagos(''));
    void searchPelagosWithLessons('').then(setResults).catch(() => undefined);
    window.setTimeout(() => inputRef.current?.focus(), 20);
    const handleKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    let active = true;
    setResults(searchPelagos(query));
    void searchPelagosWithLessons(query).then((next) => { if (active) setResults(next); }).catch(() => undefined);
    return () => { active = false; };
  }, [query]);

  if (!open) return null;
  return <div className="search-overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="search-dialog" role="dialog" aria-modal="true" aria-labelledby="search-title">
      <div className="search-dialog-top"><div><span className="eyebrow">Local index</span><h2 id="search-title">Find your next current.</h2></div><button className="icon-button" type="button" aria-label="Close search" onClick={onClose}><Icon name="close" /></button></div>
      <div className="search-input-wrap"><Icon name="search" size={20} /><input ref={inputRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search departments, lessons, instruments..." aria-label="Search PELAGOS" /><kbd>ESC</kbd></div>
      <div className="search-results" aria-live="polite">{results.length ? results.map((result) => <SearchResult result={result} onClose={onClose} key={result.id} />) : <div className="empty-search"><Icon name="wave" size={24} /><p>No indexed records match that signal.</p><span>Try “hydrography”, “robotics” or “oceanography”.</span></div>}</div>
      <div className="search-footer"><span><kbd>↵</kbd> open record</span><span><kbd>ESC</kbd> close</span><span>{query ? `${results.length} results` : 'Local curriculum index'}</span></div>
    </section>
  </div>;
}

function SearchResult({ result, onClose }: { result: SearchRecord; onClose: () => void }) {
  return <Link to={result.href} className="search-result" onClick={onClose}><span className="search-result-icon"><Icon name={result.kind === 'department' ? 'layers' : 'book'} size={17} /></span><span><small>{result.eyebrow}</small><strong>{result.title}</strong><span>{result.description}</span></span><Icon name="arrow-up-right" size={16} /></Link>;
}
