'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, ArrowRight, Mail } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import Button from '@/components/ui/Button';

export default function ExitIntentPopup() {
  const { popups } = siteConfig;
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    if (!popups.exitIntent.enabled || hasShown) return;

    const handleMouseLeave = (e) => {
      // Detect when mouse leaves the viewport from the top
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseout', handleMouseLeave);
    return () => document.removeEventListener('mouseout', handleMouseLeave);
  }, [hasShown, popups.exitIntent.enabled]);

  if (!popups.exitIntent.enabled) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 z-50"
            onClick={() => setIsVisible(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <button
              onClick={() => setIsVisible(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 transition-colors z-10"
            >
              <X className="w-6 h-6 text-neutral-500" />
            </button>

            {/* Header */}
            <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-8 text-center relative overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16" />
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-12 translate-y-12" />
              
              <div className="relative">
                <Sparkles className="w-12 h-12 mx-auto mb-4 text-amber-300" />
                <h2 className="text-2xl font-bold mb-2">{popups.exitIntent.title}</h2>
                <p className="text-white/80">{popups.exitIntent.description}</p>
              </div>
            </div>

            {/* Content */}
            <div className="p-8">
              <form className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                    required
                  />
                </div>
                <Button type="submit" fullWidth icon={ArrowRight}>
                  {popups.exitIntent.ctaLabel}
                </Button>
              </form>

              <p className="text-center text-sm text-neutral-500 mt-4">
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

