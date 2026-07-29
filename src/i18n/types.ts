export const LANGUAGES = [
  { code: 'en', label: 'English', native: 'English', flag: '🇬🇧' },
  { code: 'zh', label: 'Chinese (Simplified)', native: '简体中文', flag: '🇨🇳' },
  { code: 'ko', label: 'Korean', native: '한국어', flag: '🇰🇷' },
  { code: 'ru', label: 'Russian', native: 'Русский', flag: '🇷🇺' },
] as const;

export type LangCode = (typeof LANGUAGES)[number]['code'];

export const DEFAULT_LANG: LangCode = 'en';

export function isLangCode(v: string): v is LangCode {
  return LANGUAGES.some((l) => l.code === v);
}
