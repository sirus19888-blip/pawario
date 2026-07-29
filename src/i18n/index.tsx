import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import en, { type Dict } from './en';
import zh from './zh';
import ko from './ko';
import ru from './ru';
import { DEFAULT_LANG, isLangCode, type LangCode } from './types';

const DICTS: Record<LangCode, Dict> = { en, zh, ko, ru };
const STORAGE_KEY = 'dng.lang';

/** A localised string bundle carried by content data (places, routes, tips). */
export type Localised = Record<LangCode, string>;

function detectLang(): LangCode {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && isLangCode(stored)) return stored;

  const url = new URLSearchParams(window.location.search).get('lang');
  if (url && isLangCode(url)) return url;

  // navigator.languages gives us the user's real preference order; zh-CN,
  // zh-Hans and zh-SG all collapse to our single simplified-Chinese bundle.
  for (const raw of navigator.languages ?? [navigator.language]) {
    const base = raw.toLowerCase().split('-')[0];
    if (isLangCode(base)) return base;
  }
  return DEFAULT_LANG;
}

interface I18nValue {
  lang: LangCode;
  t: Dict;
  setLang: (l: LangCode) => void;
  /** Pull the right string out of a Localised bundle, falling back to English. */
  tr: (bundle: Localised | undefined) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(DEFAULT_LANG);

  // Detection touches localStorage/navigator, so it runs after mount to keep
  // the first render deterministic.
  useEffect(() => setLangState(detectLang()), []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = DICTS[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((l: LangCode) => {
    setLangState(l);
    localStorage.setItem(STORAGE_KEY, l);
  }, []);

  const tr = useCallback(
    (bundle: Localised | undefined) => (bundle ? bundle[lang] || bundle.en : ''),
    [lang],
  );

  const value = useMemo<I18nValue>(
    () => ({ lang, t: DICTS[lang], setLang, tr }),
    [lang, setLang, tr],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}

export { LANGUAGES, type LangCode } from './types';
