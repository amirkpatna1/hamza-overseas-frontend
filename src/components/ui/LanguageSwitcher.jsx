'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { supportedLocales } from '@/config/locales';

export default function LanguageSwitcher({ variant = 'default' }) {
  const { i18n, t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const dropdownRef = useRef(null);

  const currentLocale = supportedLocales.find(l => l.code === i18n.language) || supportedLocales[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const changeLanguage = (langCode) => {
    i18n.changeLanguage(langCode);
    setIsOpen(false);
  };

  // Don't render until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-lg bg-white/10 animate-pulse" />
    );
  }

  const isLight = variant === 'light';

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
          isLight
            ? 'bg-white/10 hover:bg-white/20 text-white'
            : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
        }`}
        aria-label="Change language"
        aria-expanded={isOpen}
      >
        <span className="text-lg">{currentLocale.flag}</span>
        <span className="hidden sm:block text-sm font-medium">
          {currentLocale.nameNative}
        </span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-neutral-100 overflow-hidden z-50"
          >
            <div className="p-2">
              <div className="px-3 py-2 text-xs font-semibold text-neutral-500 uppercase">
                {t('language.selectLanguage')}
              </div>
              {supportedLocales.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => changeLanguage(lang.code)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                    i18n.language === lang.code
                      ? 'bg-primary-50 text-primary-700'
                      : 'hover:bg-neutral-50 text-neutral-700'
                  }`}
                >
                  <span className="text-xl">{lang.flag}</span>
                  <div className="flex-1 text-left">
                    <div className="font-medium">{lang.nameNative}</div>
                    <div className="text-xs text-neutral-500">{lang.name}</div>
                  </div>
                  {i18n.language === lang.code && (
                    <Check className="w-4 h-4 text-primary-600" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Compact version for mobile
export function LanguageSwitcherCompact({ variant = 'default' }) {
  const { i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);

  const currentLocale = supportedLocales.find(l => l.code === i18n.language) || supportedLocales[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-8 h-8 rounded-full bg-neutral-200 animate-pulse" />;
  }

  const nextLocale = supportedLocales.find(l => l.code !== i18n.language) || supportedLocales[0];

  const changeLanguage = () => {
    i18n.changeLanguage(nextLocale.code);
  };

  return (
    <button
      onClick={changeLanguage}
      className={`flex items-center gap-1 px-2 py-1 rounded-full transition-colors ${
        variant === 'light'
          ? 'bg-white/10 hover:bg-white/20 text-white'
          : 'bg-neutral-100 hover:bg-neutral-200 text-neutral-700'
      }`}
      aria-label={`Switch to ${nextLocale.name}`}
      title={`Switch to ${nextLocale.name}`}
    >
      <span className="text-lg">{currentLocale.flag}</span>
      <span className="text-xs font-medium">{currentLocale.code.toUpperCase()}</span>
    </button>
  );
}
