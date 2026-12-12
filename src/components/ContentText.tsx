import type { ReactNode } from 'react';
import { usePreferences } from '../app/PreferencesContext';
import type { LocalizedText } from '../content/types';
import { getLocalizedText } from '../content/localization';
import { EquationRenderer } from './EquationRenderer';

export function LocalizedTextBlock({ text, className = '' }: { text: LocalizedText; className?: string }) {
  const { preferences } = usePreferences();
  if (preferences.language === 'bilingual') {
    return <div className={`localized-block localized-bilingual ${className}`}><div><span className="language-label">English</span><RichText text={text.en} /></div><div><span className="language-label">Hinglish</span><RichText text={text.hinglish} /></div></div>;
  }
  return <div className={`localized-block ${className}`}><RichText text={getLocalizedText(text, preferences.language)} /></div>;
}

export function LocalizedList({ items, className = '' }: { items: LocalizedText[]; className?: string }) {
  const { preferences } = usePreferences();
  if (preferences.language === 'bilingual') {
    return <div className={`localized-list localized-bilingual ${className}`}><div><span className="language-label">English</span><ul>{items.map((item, index) => <li key={`en-${index}`}><RichText text={item.en} /></li>)}</ul></div><div><span className="language-label">Hinglish</span><ul>{items.map((item, index) => <li key={`hi-${index}`}><RichText text={item.hinglish} /></li>)}</ul></div></div>;
  }
  return <ul className={`localized-list ${className}`}>{items.map((item, index) => <li key={index}><RichText text={getLocalizedText(item, preferences.language)} /></li>)}</ul>;
}

export function RichText({ text }: { text: string }) {
  const pieces = text.split(/(\$\$[\s\S]*?\$\$|\$[^$]+\$)/g).filter(Boolean);
  return <>{pieces.map((piece, index) => {
    if (piece.startsWith('$$') && piece.endsWith('$$')) return <EquationRenderer key={index} latex={piece.slice(2, -2)} display />;
    if (piece.startsWith('$') && piece.endsWith('$')) return <EquationRenderer key={index} latex={piece.slice(1, -1)} />;
    return <span key={index}>{piece}</span>;
  })}</>;
}

export function LocalizedPair({ text, children }: { text: LocalizedText; children?: (value: string) => ReactNode }) {
  const { preferences } = usePreferences();
  if (preferences.language === 'bilingual') {
    return <span className="localized-pair"><span><span className="language-label">EN</span>{children ? children(text.en) : text.en}</span><span><span className="language-label">HI</span>{children ? children(text.hinglish) : text.hinglish}</span></span>;
  }
  const value = getLocalizedText(text, preferences.language);
  return <>{children ? children(value) : value}</>;
}
