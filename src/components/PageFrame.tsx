import type { ReactNode } from 'react';
import { usePreferences } from '../app/PreferencesContext';
import { AcademicSidebar } from './AcademicSidebar';

export function PageFrame({ children, sidebar = true }: { children: ReactNode; sidebar?: boolean }) {
  const { preferences, toggleSidebar } = usePreferences();
  return <div className={`page-layout ${sidebar ? 'page-layout-with-sidebar' : ''}`}>
    {sidebar ? <><AcademicSidebar collapsed={preferences.sidebarCollapsed} /><button className="sidebar-toggle" type="button" onClick={toggleSidebar} aria-label={preferences.sidebarCollapsed ? 'Expand academic sidebar' : 'Collapse academic sidebar'}><span>{preferences.sidebarCollapsed ? '›' : '‹'}</span></button></> : null}
    <div className="page-content">{children}</div>
  </div>;
}
