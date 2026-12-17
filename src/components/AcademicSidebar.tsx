import { NavLink } from 'react-router-dom';
import { Icon, type IconName } from './Icon';

const items: Array<{ href: string; label: string; icon: IconName }> = [
  { href: '/curriculum', label: 'Curriculum explorer', icon: 'grid' },
  { href: '/knowledge-map', label: 'Prerequisite map', icon: 'orbit' },
  { href: '/departments', label: 'Department directory', icon: 'layers' },
  { href: '/careers', label: 'Career explorer', icon: 'compass' },
  { href: '/labs', label: 'Virtual laboratories', icon: 'flask' },
  { href: '/library', label: 'Research library', icon: 'book' },
  { href: '/formulas', label: 'Formula library', icon: 'chart' },
  { href: '/exams', label: 'Assessment centre', icon: 'spark' },
  { href: '/offline-assistant', label: 'Offline study assistant', icon: 'search' },
];

export function AcademicSidebar({ collapsed = false }: { collapsed?: boolean }) {
  return <aside className={`academic-sidebar ${collapsed ? 'academic-sidebar-collapsed' : ''}`} aria-label="Academic navigation">
    <div className="sidebar-label">Navigate</div>
    <nav>{items.map((item) => <NavLink className={({ isActive }) => `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`} to={item.href} key={item.href} title={collapsed ? item.label : undefined}><Icon name={item.icon} size={17} /><span>{item.label}</span></NavLink>)}</nav>
    <div className="sidebar-rule" />
    <div className="sidebar-label">Your field notebook</div>
    <nav>
      <NavLink className="sidebar-link" to="/dashboard"><Icon name="compass" size={17} /><span>Dashboard</span></NavLink>
      <NavLink className="sidebar-link" to="/offline"><Icon name="layers" size={17} /><span>Offline downloads</span></NavLink>
      <NavLink className="sidebar-link" to="/planner"><Icon name="chart" size={17} /><span>Study planner</span></NavLink>
      <NavLink className="sidebar-link" to="/notes"><Icon name="book" size={17} /><span>Notes & bookmarks</span></NavLink>
    </nav>
  </aside>;
}
