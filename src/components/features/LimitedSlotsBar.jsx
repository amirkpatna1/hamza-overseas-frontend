'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';

export default function LimitedSlotsBar() {
  const { t, i18n } = useTranslation();
  const { popups } = siteConfig;
  const [isVisible, setIsVisible] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!popups.limitedSlots.enabled) return null;

  const handleClose = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsVisible(false);
  };

  // Prevent hydration mismatch by using default language until mounted
  if (!mounted) {
    return (
      <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 px-4 relative z-[100]">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm font-medium pr-10">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <span className="text-center">⚠️ Only 12 slots remaining for January 2025 processing</span>
          <a href="#assessment" className="underline hover:no-underline ml-2 whitespace-nowrap">
            Apply Now →
          </a>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50, height: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 px-4 relative z-[100]"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 text-sm font-medium pr-10">
            <AlertTriangle className="w-4 h-4 flex-shrink-0" />
            <span className="text-center">{t('popups.limitedSlots.message')}</span>
            <a href="#assessment" className="underline hover:no-underline ml-2 whitespace-nowrap">
              {t('popups.limitedSlots.applyNow')}
            </a>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/20 rounded-full transition-colors z-10"
            aria-label="Close banner"
          >
            <X className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
