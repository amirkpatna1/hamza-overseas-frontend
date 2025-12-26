'use client';

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Import translations
import en from './locales/en';
import hi from './locales/hi';

// Check if we're on the client side
const isClient = typeof window !== 'undefined';

// Get initial language - always use 'en' for SSR to prevent hydration mismatch
// Client will update after mount
const getInitialLanguage = () => {
  // Always start with 'en' to ensure server and client match
  // Language will be updated on client after mount
  return 'en';
};

// i18next configuration - only initialize if not already initialized
if (!i18n.isInitialized) {
  i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        en: { translation: en },
        hi: { translation: hi },
      },
      fallbackLng: 'en',
      supportedLngs: ['en', 'hi'],
      defaultNS: 'translation',
      lng: getInitialLanguage(), // Set initial language explicitly
      
      detection: {
        order: isClient ? ['localStorage', 'navigator', 'htmlTag'] : [],
        caches: isClient ? ['localStorage'] : [],
        lookupLocalStorage: 'i18nextLng',
        checkWhitelist: true,
      },
      
      interpolation: {
        escapeValue: false, // React already escapes values
      },
      
      react: {
        useSuspense: false, // Disable suspense for SSR compatibility
      },
      
      debug: false, // Set to true for debugging
    });
}

export default i18n;

