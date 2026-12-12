import { beforeEach, describe, expect, it } from 'vitest';
import { defaultPreferences, loadPreferences, savePreferences } from './preferences';

describe('shell preferences', () => {
  beforeEach(() => window.localStorage.clear());

  it('round-trips a locally stored reading mode', () => {
    savePreferences({ ...defaultPreferences, theme: 'reading', motion: 'reduced' });
    expect(loadPreferences()).toMatchObject({ theme: 'reading', motion: 'reduced' });
  });

  it('falls back to defaults when storage is malformed', () => {
    window.localStorage.setItem('pelagos.shell-preferences.v1', '{nope');
    expect(loadPreferences()).toEqual(defaultPreferences);
  });
});
