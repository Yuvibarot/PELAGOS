import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PreferencesProvider } from './app/PreferencesContext';
import { RouteBoundary } from './components/RouteBoundary';
import { AppNavigation } from './components/AppNavigation';
import { PageFrame } from './components/PageFrame';
import { DepartmentsPage } from './pages/DepartmentsPage';
import { DesignSystemPage } from './pages/DesignSystemPage';
import { AcademicPage } from './pages/AcademicPage';
import { LandingPage } from './pages/LandingPage';
import { SettingsPage } from './pages/SettingsPage';
import { UtilityPage } from './pages/UtilityPage';
const LessonPage = lazy(() => import('./pages/LessonPage').then((module) => ({ default: module.LessonPage })));
const DepartmentPage = lazy(() => import('./pages/DepartmentPage').then((module) => ({ default: module.DepartmentPage })));
const HierarchyPage = lazy(() => import('./pages/HierarchyPage').then((module) => ({ default: module.HierarchyPage })));
const DashboardPage = lazy(() => import('./pages/DashboardPage').then((module) => ({ default: module.DashboardPage })));
const PlannerPage = lazy(() => import('./pages/PlannerPage').then((module) => ({ default: module.PlannerPage })));
const OfflinePage = lazy(() => import('./pages/OfflinePage').then((module) => ({ default: module.OfflinePage })));
const CareerPage = lazy(() => import('./pages/CareerPage').then((module) => ({ default: module.CareerPage })));
const AssessmentPage = lazy(() => import('./pages/AssessmentPage').then((module) => ({ default: module.AssessmentPage })));
const StudyAssistantPage = lazy(() => import('./pages/StudyAssistantPage').then((module) => ({ default: module.StudyAssistantPage })));
const NotesPage = lazy(() => import('./pages/NotesPage').then((module) => ({ default: module.NotesPage })));

export default function App() {
  return <PreferencesProvider><BrowserRouter basename={import.meta.env.BASE_URL}><div className="app-root"><a href="#route-content" className="skip-navigation" onClick={(event) => {
    const heading = document.querySelector<HTMLElement>('#route-content h1');
    if (heading) {
      event.preventDefault();
      heading.tabIndex = -1;
      heading.focus();
      heading.scrollIntoView({ block: 'start' });
    }
  }}>Skip to content</a><AppNavigation /><div id="route-content" tabIndex={-1}><RouteBoundary><Suspense fallback={<div className="route-loading"><span className="signal-dot" />Loading local record…</div>}><Routes><Route path="/" element={<LandingPage />} /><Route path="/dashboard" element={<DashboardPage />} /><Route path="/planner" element={<PlannerPage />} /><Route path="/exams" element={<AssessmentPage />} /><Route path="/quiz" element={<AssessmentPage />} /><Route path="/offline-assistant" element={<StudyAssistantPage />} /><Route path="/ai-tutor" element={<StudyAssistantPage />} /><Route path="/offline" element={<OfflinePage />} /><Route path="/careers" element={<CareerPage />} /><Route path="/departments" element={<DepartmentsPage />} /><Route path="/departments/:departmentId" element={<DepartmentPage />} /><Route path="/levels/:levelId" element={<HierarchyPage kind="level" />} /><Route path="/modules/:moduleId" element={<HierarchyPage kind="module" />} /><Route path="/chapters/:chapterId" element={<HierarchyPage kind="chapter" />} /><Route path="/lessons/:lessonId" element={<LessonPage />} /><Route path="/notes" element={<NotesPage />} /><Route path="/settings" element={<SettingsPage />} /><Route path="/design-system" element={<DesignSystemPage />} /><Route path="/about" element={<UtilityPage />} /><Route path="/sources" element={<UtilityPage />} /><Route path="/review-queue" element={<UtilityPage />} /><Route path="/curriculum" element={<AcademicPage />} /><Route path="/knowledge-map" element={<AcademicPage />} /><Route path="/labs" element={<AcademicPage />} /><Route path="/library" element={<AcademicPage />} /><Route path="/formulas" element={<AcademicPage />} /><Route path="*" element={<ShellPlaceholder />} /></Routes></Suspense></RouteBoundary></div><footer className="site-footer"><span>PELAGOS / Institute of Ocean, Earth & Beyond</span><span>Independent educational resource · no operational certification</span></footer></div></BrowserRouter></PreferencesProvider>;
}

function ShellPlaceholder() {
  return <PageFrame sidebar={false}><UtilityPage /></PageFrame>;
}
