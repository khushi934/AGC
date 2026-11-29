import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

export function useTranslation() {
  const ctx = useLanguage();
  const t = TRANSLATIONS[ctx.language] || TRANSLATIONS.en;
  return { ...ctx, t };
}
