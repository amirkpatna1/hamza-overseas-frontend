'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site.config';

export default function JobsTicker() {
  const { liveFeatures } = siteConfig;

  if (!liveFeatures.jobsTicker.enabled) return null;

  const messages = liveFeatures.jobsTicker.messages;
  // Double the messages for seamless infinite scroll
  const doubledMessages = [...messages, ...messages];

  return (
    <div className="bg-gradient-to-r from-primary-700 to-primary-800 text-white py-3 overflow-hidden">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: [0, -50 * messages.length + '%'] }}
        transition={{
          x: {
            duration: 30,
            repeat: Infinity,
            ease: 'linear',
          },
        }}
      >
        {doubledMessages.map((message, index) => (
          <span key={index} className="mx-8 text-sm font-medium">
            {message}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

