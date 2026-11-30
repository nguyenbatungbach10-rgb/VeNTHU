// Owner: Thinh
// Language toggle (English / Traditional Chinese).
// Use it in any component:
//   const { t, pick, lang } = useLanguage();
//   t('nav.browse')                -> "Browse" or "查詢課程"
//   t('card.reviews', { n: 5 })    -> "5 reviews" (fills {n} in the text)
//   t('card.reviews', { n: 1 })    -> "1 review"  (uses the key 'card.reviews_one' when n is 1, if it exists)
//   pick({ en: 'Math', zh: '數學' }) -> the label in the current language
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translations } from './translations';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'venthu.lang';

export const LANGUAGES = [
  { id: 'en', label: 'EN', htmlLang: 'en' },
  { id: 'zh', label: '中文', htmlLang: 'zh-Hant-TW' },
];

function readSavedLang() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) return saved;
  } catch {
    // localStorage can be blocked (private mode). Fall through to the browser language.
  }
  if (typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('zh')) return 'zh';
  return 'en';
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(readSavedLang);

  useEffect(() => {
    document.documentElement.lang = LANGUAGES.find((option) => option.id === lang).htmlLang;
    // The heavy Chinese headline font is only downloaded by people who read Chinese.
    if (lang === 'zh') import('@fontsource/noto-sans-tc/900.css');
  }, [lang]);

  const setLang = useCallback((next) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore: the choice just won't be remembered
    }
  }, []);

  const value = useMemo(() => {
    const t = (key, vars) => {
      const one = vars?.n === 1 && translations[lang]?.[`${key}_one`] ? `${key}_one` : key;
      let text = translations[lang]?.[one] ?? translations.en[one] ?? key;
      if (vars) {
        Object.entries(vars).forEach(([name, val]) => {
          text = text.replaceAll(`{${name}}`, String(val));
        });
      }
      return text;
    };
    const pick = (labels) => (labels ? labels[lang] ?? labels.en ?? '' : '');
    return { lang, setLang, t, pick };
  }, [lang, setLang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
