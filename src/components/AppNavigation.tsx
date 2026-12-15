import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { usePreferences } from '../app/PreferencesContext';
import { Brand } from './Brand';
import { Icon } from './Icon';
import { SearchDialog } from './SearchDialog';

const navItems = [
  { href: '/dashboard', label: 'Dashboard' },
  { href: '/exams', label: 'Assessments' },
  { href: '/curriculum', label: 'Curriculum' },
  { href: '/departments', label: 'Departments' },
  { href: '/careers', label: 'Careers' },
  { href: '/labs', label: 'Laboratories' },
  { href: '/library', label: 'Library' },
  { href: '/offline-assistant', label: 'Study assistant' },
];

export function AppNavigation() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { preferences, setTheme } = usePreferences();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes((event.target as HTMLElement).tagName)) {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return <>
    <header className="topbar">
      <Brand />
      <nav className="topbar-nav" aria-label="Main navigation">{navItems.map((item) => <NavLink key={item.href} to={item.href} className={({ isActive }) => isActive ? 'topbar-link topbar-link-active' : 'topbar-link'}>{item.label}</NavLink>)}</nav>
      <div className="topbar-actions">
        <button className="search-trigger" type="button" aria-label="Search PELAGOS" onClick={() => setSearchOpen(true)}><Icon name="search" size={16} /><span>Search the archive</span><kbd>⌘ K</kbd></button>
        <button className="theme-toggle" type="button" onClick={() => setTheme(preferences.theme === 'abyss' ? 'reading' : 'abyss')} aria-label={preferences.theme === 'abyss' ? 'Switch to academic reading mode' : 'Switch to immersive abyss mode'}><Icon name={preferences.theme === 'abyss' ? 'sun' : 'moon'} size={17} /><span className="theme-toggle-label">{preferences.theme === 'abyss' ? 'Reading' : 'Abyss'}</span></button>
        <Link className="settings-link" to="/settings" aria-label="Open settings"><Icon name="settings" size={17} /></Link>
        <button className="mobile-menu-button" type="button" onClick={() => setMobileOpen((current) => !current)} aria-expanded={mobileOpen} aria-controls="mobile-navigation" aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}><Icon name={mobileOpen ? 'close' : 'menu'} /></button>
      </div>
    </header>
    {mobileOpen ? <div className="mobile-nav-backdrop" onClick={() => setMobileOpen(false)} /> : null}
    <aside id="mobile-navigation" className={`mobile-navigation ${mobileOpen ? 'mobile-navigation-open' : ''}`} aria-label="Mobile navigation"><div className="mobile-navigation-heading"><Brand compact /><button className="icon-button" type="button" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><Icon name="close" /></button></div><nav>{navItems.map((item) => <NavLink key={item.href} to={item.href} onClick={() => setMobileOpen(false)} className="mobile-nav-link"><span>{item.label}</span><Icon name="arrow-up-right" size={16} /></NavLink>)}<Link className="mobile-nav-link" to="/settings" onClick={() => setMobileOpen(false)}><span>Settings</span><Icon name="settings" size={16} /></Link></nav><div className="mobile-nav-note"><span className="eyebrow">From the abyss to the cosmos</span><p>One local-first field notebook for ocean, Earth and beyond.</p></div></aside>
    <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
  </>;
}
