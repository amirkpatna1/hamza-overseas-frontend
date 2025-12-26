'use client';

import { useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import i18n from '@/config/i18n';

export default function I18nProvider({ children }) {
  useEffect(() => {
    // After hydration, sync language from localStorage
    // This ensures server and client start with the same language (en)
    // Then we update to user's preference after mount
    const storedLang = localStorage.getItem('i18nextLng');
    if (storedLang && storedLang !== i18n.language && (storedLang === 'en' || storedLang === 'hi')) {
      i18n.changeLanguage(storedLang);
    }
  }, []);

  return (
    <I18nextProvider i18n={i18n}>
      {children}
    </I18nextProvider>
  );
}

