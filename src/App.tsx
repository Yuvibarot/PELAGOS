import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PreferencesProvider } from './app/PreferencesContext';
import { AppNavigation } from './components/AppNavigation';
import { PageFrame } from './components/PageFrame';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { DepartmentPage } from './pages/DepartmentPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { AcademicPage } from './pages/AcademicPage';
import { LandingPage } from './pages/LandingPage';
import { SettingsPage } from './pages/SettingsPage';
import { UtilityPage } from './pages/UtilityPage';

export default function App() {
  return <PreferencesProvider><BrowserRouter><div className="app-root"><AppNavigation /><Routes><Route path="/" element={<LandingPage />} /><Route path="/departments" element={<DepartmentsPage />} /><Route path="/departments/:departmentId" element={<DepartmentPage />} /><Route path="/settings" element={<SettingsPage />} /><Route path="/design-system" element={<DesignSystemPage />} /><Route path="/about" element={<UtilityPage />} /><Route path="/sources" element={<UtilityPage />} /><Route path="/review-queue" element={<UtilityPage />} /><Route path="/curriculum" element={<AcademicPage />} /><Route path="/knowledge-map" element={<AcademicPage />} /><Route path="/labs" element={<AcademicPage />} /><Route path="/library" element={<AcademicPage />} /><Route path="/formulas" element={<AcademicPage />} /><Route path="*" element={<ShellPlaceholder />} /></Routes><footer className="site-footer"><span>PELAGOS / Institute of Ocean, Earth & Beyond</span><span>Independent educational resource · no operational certification</span></footer></div></BrowserRouter></PreferencesProvider>;
}

function ShellPlaceholder() {
  return <PageFrame sidebar={false}><UtilityPage /></PageFrame>;
}
