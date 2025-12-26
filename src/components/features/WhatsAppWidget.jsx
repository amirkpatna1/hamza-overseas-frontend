'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send } from 'lucide-react';
import { siteConfig } from '@/config/site.config';

export default function WhatsAppWidget() {
  const { liveFeatures } = siteConfig;
  const [isOpen, setIsOpen] = useState(false);
  const [showBubble, setShowBubble] = useState(false);

  useEffect(() => {
    // Show the attention bubble after 5 seconds
    const timer = setTimeout(() => {
      setShowBubble(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  if (!liveFeatures.whatsappWidget.enabled) return null;

  const whatsappUrl = `https://wa.me/${liveFeatures.whatsappWidget.number.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(liveFeatures.whatsappWidget.message)}`;

  return (
    <>
      {/* Chat Bubble */}
      <div className="fixed bottom-6 right-6 z-40">
        <AnimatePresence>
          {showBubble && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="absolute bottom-16 right-0 bg-white rounded-xl p-4 shadow-xl w-64 mb-4"
            >
              <button 
                onClick={() => setShowBubble(false)}
                className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-600"
              >
                <X className="w-4 h-4" />
              </button>
              <p className="text-sm text-neutral-700 pr-4">
                👋 Hi! Need help with overseas opportunities? Chat with us on WhatsApp!
              </p>
              <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white rotate-45 shadow-lg" />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-xl hover:shadow-2xl hover:scale-110 transition-all"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Chat on WhatsApp"
        >
          <MessageCircle className="w-8 h-8 text-white" />
          
          {/* Pulse animation */}
          <span className="absolute w-full h-full rounded-full bg-[#25D366] animate-ping opacity-25" />
        </motion.a>
      </div>
    </>
  );
}

