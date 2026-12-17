import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { usePreferences } from '../app/PreferencesContext';
import { Brand } from './Brand';
import { Icon } from './Icon';
import { SearchDialog } from './SearchDialog';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/departments', label: 'Departments' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/labs', label: 'Labs' },
  { href: '/exams', label: 'Assessments' },
  { href: '/careers', label: 'Careers' },
  { href: '/library', label: 'Library' },
  { href: '/offline-assistant', label: 'Study assistant' },
];

export function AppNavigation() {
  const [searchOpen, setSearchOpen] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { preferences, setTheme } = usePreferences();

  useEffect(() => {
    if (!mobileOpen) return;
    const trigger = toggle.current;
    const node = menu.current!;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    node.querySelector('button')?.focus();
    function trap(event: KeyboardEvent) {
      if (event.key !== 'Tab' || searchOpen) return;
      const items = node.querySelectorAll<HTMLElement>('a, button');
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
    function resize() { if (window.innerWidth > 1240) setMobileOpen(false); }
    window.addEventListener('resize', resize);
    document.addEventListener('keydown', trap);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener('resize', resize);
      document.removeEventListener('keydown', trap);
      trigger?.focus({ preventScroll: true });
    };
  }, [mobileOpen, searchOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !searchOpen) setMobileOpen(false);
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setMobileOpen(false);
        setSearchOpen(true);
      }
      if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes((event.target as HTMLElement).tagName)) {
        event.preventDefault();
        setMobileOpen(false);
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen]);

  return <>
    <header className="topbar">
      <Brand />
      <nav className="topbar-nav" aria-label="Main navigation">{navItems.map((item) => <NavLink key={item.href} to={item.href} className={({ isActive }) => isActive ? 'topbar-link topbar-link-active' : 'topbar-link'}>{item.label}</NavLink>)}</nav>
      <div className="topbar-actions">
        <button className="search-trigger" type="button" aria-label="Search PELAGOS" onClick={() => setSearchOpen(true)}><Icon name="search" size={16} /><span>Search</span><kbd>⌘ K</kbd></button>
        <button className="theme-toggle" type="button" onClick={() => setTheme(preferences.theme === 'abyss' ? 'reading' : 'abyss')} aria-label={preferences.theme === 'abyss' ? 'Switch to academic reading mode' : 'Switch to immersive abyss mode'}><Icon name={preferences.theme === 'abyss' ? 'sun' : 'moon'} size={17} /><span className="theme-toggle-label">{preferences.theme === 'abyss' ? 'Reading' : 'Abyss'}</span></button>
        <Link className="settings-link" to="/settings" aria-label="Open settings"><Icon name="settings" size={17} /></Link>
        <button ref={toggle} className="mobile-menu-button" type="button" onClick={() => setMobileOpen((current) => !current)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}><Icon name={mobileOpen ? 'close' : 'menu'} /></button>
      </div>
    </header>
    {mobileOpen ? <div className="mobile-nav-backdrop" onClick={() => setMobileOpen(false)} /> : null}
    <aside ref={menu} onClick={(event) => {
      if ((event.target as Element).closest('a')) setMobileOpen(false);
    }} inert={!mobileOpen} id="mobile-navigation" className={`mobile-navigation ${mobileOpen ? 'mobile-navigation-open' : ''}`} aria-label="Mobile navigation"><div className="mobile-navigation-heading"><Brand compact /><button className="icon-button" type="button" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><Icon name="close" /></button></div><nav>{[...navItems,
      { href: '/offline', label: 'Offline downloads' }, { href: '/planner', label: 'Study planner' },
      { href: '/notes', label: 'Notes & bookmarks' }, { href: '/formulas', label: 'Formulas' },
    ].map((item) => <NavLink key={item.href} to={item.href} onClick={() => setMobileOpen(false)} className="mobile-nav-link"><span>{item.label}</span><Icon name="arrow-up-right" size={16} /></NavLink>)}<Link className="mobile-nav-link" to="/settings" onClick={() => setMobileOpen(false)}><span>Settings</span><Icon name="settings" size={16} /></Link></nav><div className="mobile-nav-note"><span className="eyebrow">From the abyss to the cosmos</span><p>One local-first field notebook for ocean, Earth and beyond.</p></div></aside>
    <UpdateNotice />
    {searchOpen && <SearchDialog onClose={() => setSearchOpen(false)} />}
  </>;
}

function UpdateNotice() {
  const [available, setAvailable] = useState(false);
  useEffect(() => {
    if (import.meta.env.DEV || !('serviceWorker' in navigator)) return;
    const controller = new AbortController();
    const { signal } = controller;
    void navigator.serviceWorker.ready.then((registration) => {
      if (signal.aborted) return;
      function watchUpdate() {
        if (registration.waiting) setAvailable(true);
        const worker = registration.installing;
        worker?.addEventListener('statechange', () => {
          if (worker.state === 'installed') setAvailable(true);
        }, { signal });
      }
      watchUpdate();
      registration.addEventListener('updatefound', watchUpdate, { signal });
    });
    return () => controller.abort();
  }, []);
  if (!available) return null;
  return <aside className="update-notice" aria-label="Application update">
    <div role="status"><strong>Update ready</strong>
      Finish your session, then close all PELAGOS tabs and reopen after a few seconds.
    </div>
    <button type="button" className="icon-button" aria-label="Dismiss update notice" onClick={() => setAvailable(false)}>
      <Icon name="close" />
    </button>
  </aside>;
}
