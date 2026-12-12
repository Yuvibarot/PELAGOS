import type { LanguageMode, LocalizedText } from './types';

export function getLocalizedText(text: LocalizedText, mode: LanguageMode) {
  return mode === 'hinglish' ? text.hinglish : text.en;
}
