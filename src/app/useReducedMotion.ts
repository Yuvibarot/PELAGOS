import { useEffect, useState } from 'react';
import { usePreferences } from './PreferencesContext';

/** Respect a system request for reduced motion even if a saved preference predates it. */
export function useReducedMotion() {
  const { preferences } = usePreferences();
  const [systemReduced, setSystemReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    function update() { setSystemReduced(query.matches); }
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return preferences.motion === 'reduced' || systemReduced;
}
