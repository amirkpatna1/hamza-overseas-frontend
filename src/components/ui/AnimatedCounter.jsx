'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function AnimatedCounter({ 
  value, 
  suffix = '', 
  prefix = '',
  duration = 2,
  delay = 0,
  className = '' 
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      
      const startTime = Date.now();
      const endValue = typeof value === 'number' ? value : parseInt(value, 10);
      
      const timer = setInterval(() => {
        const elapsed = (Date.now() - startTime - delay * 1000) / 1000;
        
        if (elapsed < 0) {
          setCount(0);
          return;
        }
        
        const progress = Math.min(elapsed / duration, 1);
        // Easing function for smooth animation
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentValue = Math.floor(easeOutQuart * endValue);
        
        setCount(currentValue);
        
        if (progress >= 1) {
          clearInterval(timer);
          setCount(endValue);
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration, delay]);

  const formatNumber = (num) => {
    if (num >= 1000) {
      return num.toLocaleString();
    }
    return num;
  };

  return (
    <motion.span 
      ref={ref}
      className={`font-mono tabular-nums ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
    >
      {prefix}{formatNumber(count)}{suffix}
    </motion.span>
  );
}

// Compact version for stats
export function StatCounter({ 
  value, 
  suffix = '', 
  label, 
  icon: Icon,
  light = false,
  className = '' 
}) {
  return (
    <motion.div 
      className={`text-center ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      {Icon && (
        <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${
          light ? 'bg-white/20' : 'bg-primary-100'
        }`}>
          <Icon className={`w-6 h-6 ${light ? 'text-white' : 'text-primary-600'}`} />
        </div>
      )}
      <div className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-2 ${
        light ? 'text-white' : 'text-neutral-900'
      }`}>
        <AnimatedCounter value={value} suffix={suffix} />
      </div>
      <div className={`text-sm md:text-base ${light ? 'text-white/80' : 'text-neutral-600'}`}>
        {label}
      </div>
    </motion.div>
  );
}

