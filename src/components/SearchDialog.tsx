import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { searchPelagos, type SearchRecord } from '../lib/search';
import { Icon } from './Icon';

export function SearchDialog({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = searchPelagos(query);
  const navigate = useNavigate();

  useEffect(() => {
    const node = dialog.current!;
    node.showModal();
    inputRef.current?.focus();
    return () => node.close();
  }, []);

  return <dialog ref={dialog} className="search-overlay" aria-labelledby="search-title" onCancel={onClose} onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="search-dialog">
      <div className="search-dialog-top"><div><span className="eyebrow">Local index</span><h2 id="search-title">Search PELAGOS</h2></div><button className="icon-button" type="button" aria-label="Close search" onClick={onClose}><Icon name="close" /></button></div>
      <div className="search-input-wrap"><Icon name="search" size={20} /><input ref={inputRef} onKeyDown={(event) => {
        if (event.key === 'Enter' && !event.nativeEvent.isComposing && results.length) {
          navigate(results[0].href);
          onClose();
        }
      }} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search departments, lessons, instruments..." aria-label="Search PELAGOS" /><kbd>ESC</kbd></div>
      <div className="search-results" aria-live="polite">{results.length ? results.map((result) => <SearchResult result={result} onClose={onClose} key={result.id} />) : <div className="empty-search"><Icon name="wave" size={24} /><p>No matching records.</p><span>Try “hydrography”, “robotics” or “oceanography”.</span></div>}</div>
      <div className="search-footer"><span><kbd>↵</kbd> open record</span><span><kbd>ESC</kbd> close</span><span>{query ? `${results.length} results` : 'Local curriculum index'}</span></div>
    </section>
  </dialog>;
}

function SearchResult({ result, onClose }: { result: SearchRecord; onClose: () => void }) {
  return <Link to={result.href} className="search-result" onClick={onClose}><span className="search-result-icon"><Icon name={result.kind === 'department' ? 'layers' : 'book'} size={17} /></span><span><small>{result.eyebrow}</small><strong>{result.title}</strong><span>{result.description}</span></span><Icon name="arrow-up-right" size={16} /></Link>;
}
