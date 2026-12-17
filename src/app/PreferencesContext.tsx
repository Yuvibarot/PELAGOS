import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { defaultPreferences, loadPreferences, savePreferences, type LanguagePreference, type MotionPreference, type Preferences, type Theme } from '../lib/preferences';

interface PreferencesContextValue {
  preferences: Preferences;
  setTheme: (theme: Theme) => void;
  setMotion: (motion: MotionPreference) => void;
  setLanguage: (language: LanguagePreference) => void;
  toggleSidebar: () => void;
}

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<Preferences>(() => (typeof window === 'undefined' ? defaultPreferences : loadPreferences()));

  useEffect(() => {
    savePreferences(preferences);
    document.documentElement.dataset.theme = preferences.theme;
    document.documentElement.dataset.motion = preferences.motion;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', preferences.theme === 'reading' ? '#f5f9fb' : '#04101e');
  }, [preferences]);

  const value = useMemo<PreferencesContextValue>(() => ({
    preferences,
    setTheme: (theme) => setPreferences((current) => ({ ...current, theme })),
    setMotion: (motion) => setPreferences((current) => ({ ...current, motion })),
    setLanguage: (language) => setPreferences((current) => ({ ...current, language })),
    toggleSidebar: () => setPreferences((current) => ({ ...current, sidebarCollapsed: !current.sidebarCollapsed })),
  }), [preferences]);

  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error('usePreferences must be used inside PreferencesProvider');
  return context;
}
