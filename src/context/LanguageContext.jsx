import { createContext, useContext, useMemo, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const LanguageContext = createContext(null);

/**
 * Strips the `/hi` prefix from a pathname to obtain the base English route.
 * @param {string} pathname
 * @returns {string}
 */
export function getBasePath(pathname) {
  if (pathname === '/hi' || pathname === '/hi/') return '/';
  if (pathname.startsWith('/hi/')) return pathname.slice(3);
  return pathname || '/';
}

/**
 * Builds a localized route path for the given language ('en' | 'hi').
 * @param {string} basePath
 * @param {'en'|'hi'} lang
 * @returns {string}
 */
export function buildLocalizedPath(basePath, lang) {
  const normalized = basePath.startsWith('/') ? basePath : `/${basePath}`;
  if (lang === 'hi') {
    return normalized === '/' ? '/hi' : `/hi${normalized}`;
  }
  return normalized;
}

export function LanguageProvider({ children }) {
  const location = useLocation();
  const navigate = useNavigate();

  const language = location.pathname === '/hi' || location.pathname.startsWith('/hi/')
    ? 'hi'
    : 'en';

  const basePath = useMemo(() => getBasePath(location.pathname), [location.pathname]);

  const setLanguage = useCallback(
    (nextLang) => {
      if (nextLang !== 'en' && nextLang !== 'hi') return;
      const targetPath = buildLocalizedPath(basePath, nextLang);
      if (targetPath !== location.pathname) {
        navigate(`${targetPath}${location.search}${location.hash}`);
      }
    },
    [basePath, location.pathname, location.search, location.hash, navigate]
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  }, [language, setLanguage]);

  const localizePath = useCallback(
    (path) => buildLocalizedPath(getBasePath(path), language),
    [language]
  );

  const value = useMemo(
    () => ({
      language,
      isHindi: language === 'hi',
      basePath,
      setLanguage,
      toggleLanguage,
      localizePath,
    }),
    [language, basePath, setLanguage, toggleLanguage, localizePath]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
