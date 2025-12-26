'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, X } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

export default function SocialProofCounter() {
  const { liveFeatures } = siteConfig;
  const [isVisible, setIsVisible] = useState(false);
  const [currentCount, setCurrentCount] = useState(liveFeatures.socialProofCounter.todayRegistrations);

  useEffect(() => {
    // Show after 3 seconds
    const showTimer = setTimeout(() => setIsVisible(true), 3000);

    // Randomly increment count to simulate live activity
    const incrementTimer = setInterval(() => {
      if (Math.random() > 0.7) {
        setCurrentCount(prev => prev + 1);
      }
    }, 30000);

    return () => {
      clearTimeout(showTimer);
      clearInterval(incrementTimer);
    };
  }, []);

  if (!liveFeatures.socialProofCounter.enabled) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: -50 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-6 left-6 z-40"
        >
          <div className="bg-white rounded-xl shadow-xl p-4 flex items-center gap-3 border border-neutral-100">
            <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-secondary-600" />
            </div>
            <div>
              <div className="font-bold text-neutral-900">
                <motion.span
                  key={currentCount}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-block"
                >
                  {currentCount}
                </motion.span>
                {' '}people registered today
              </div>
              <div className="text-xs text-neutral-500">Join them now!</div>
            </div>
            <button 
              onClick={() => setIsVisible(false)}
              className="p-1 hover:bg-neutral-100 rounded-full transition-colors"
              aria-label="Close"
            >
              <X className="w-4 h-4 text-neutral-400" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

