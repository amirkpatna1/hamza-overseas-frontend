'use client';

import { motion } from 'framer-motion';

const variants = {
  default: 'bg-white',
  muted: 'bg-neutral-50',
  dark: 'bg-primary-900 text-white',
  gradient: 'bg-gradient-to-br from-primary-800 via-primary-900 to-primary-950 text-white',
  pattern: 'bg-neutral-50 world-pattern',
};

export default function Section({
  id,
  children,
  variant = 'default',
  className = '',
  containerClass = '',
  noPadding = false,
  ...props
}) {
  return (
    <section
      id={id}
      className={`
        ${!noPadding ? 'py-16 md:py-24' : ''}
        ${variants[variant]}
        ${className}
      `}
      {...props}
    >
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${containerClass}`}>
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({ 
  title, 
  subtitle, 
  centered = true,
  light = false,
  badge,
  className = '' 
}) {
  return (
    <motion.div 
      className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {badge && (
        <motion.span 
          className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 ${
            light 
              ? 'bg-white/10 text-white/90' 
              : 'bg-primary-50 text-primary-600'
          }`}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          {badge}
        </motion.span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold font-serif mb-4 ${
        light ? 'text-white' : 'text-neutral-900'
      }`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl max-w-3xl ${centered ? 'mx-auto' : ''} ${
          light ? 'text-white/80' : 'text-neutral-600'
        }`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function SectionDivider({ variant = 'wave' }) {
  if (variant === 'wave') {
    return (
      <div className="relative h-24 -mt-1">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute bottom-0 w-full h-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 50C360 100 720 0 1080 50C1260 75 1380 100 1440 100V100H0V50Z"
            fill="currentColor"
            className="text-neutral-50"
          />
        </svg>
      </div>
    );
  }

  if (variant === 'angle') {
    return (
      <div className="relative h-16 overflow-hidden">
        <div 
          className="absolute inset-0 bg-neutral-50 origin-bottom-right"
          style={{ transform: 'skewY(-2deg)' }}
        />
      </div>
    );
  }

  return null;
}

export function GridContainer({ 
  children, 
  cols = 3, 
  gap = 'md',
  className = '' 
}) {
  const colClasses = {
    1: 'grid-cols-1',
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4',
    5: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-5',
    6: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6',
  };

  const gapClasses = {
    sm: 'gap-4',
    md: 'gap-6',
    lg: 'gap-8',
    xl: 'gap-10',
  };

  return (
    <div className={`grid ${colClasses[cols]} ${gapClasses[gap]} ${className}`}>
      {children}
    </div>
  );
}

