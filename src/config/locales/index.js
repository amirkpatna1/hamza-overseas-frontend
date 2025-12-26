// ============================================
// LOCALIZATION INDEX - i18next compatible
// ============================================

import en from './en';
import hi from './hi';

export const locales = { en, hi };

export const defaultLocale = 'en';

export const supportedLocales = [
  { code: 'en', name: 'English', nameNative: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nameNative: 'हिंदी', flag: '🇮🇳' },
];

export { en, hi };
export default locales;
