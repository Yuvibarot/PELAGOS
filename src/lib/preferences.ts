export type Theme = 'abyss' | 'reading';
export type MotionPreference = 'system' | 'reduced' | 'full';
export type LanguagePreference = 'english' | 'hinglish' | 'bilingual';

export interface Preferences {
  theme: Theme;
  motion: MotionPreference;
  language: LanguagePreference;
  sidebarCollapsed: boolean;
}

export const defaultPreferences: Preferences = {
  theme: 'abyss',
  motion: 'system',
  language: 'bilingual',
  sidebarCollapsed: false,
};

const STORAGE_KEY = 'pelagos.shell-preferences.v1';

export function loadPreferences(): Preferences {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return defaultPreferences;
    return { ...defaultPreferences, ...JSON.parse(stored) } as Preferences;
  } catch {
    return defaultPreferences;
  }
}

export function savePreferences(preferences: Preferences) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
}
