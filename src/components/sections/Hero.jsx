'use client';

import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Play, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Button from '@/components/ui/Button';
import { StatCounter } from '@/components/ui/AnimatedCounter';
import { iconMap } from '@/components/ui/Icons';

export default function Hero() {
  const { t } = useTranslation();
  const { hero, company } = siteConfig;
  
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 animated-bg" />
      
      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating circles */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary-500/20 rounded-full blur-3xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary-950/80" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 md:pt-32 pb-20">
        <div className="text-center max-w-4xl mx-auto">
          {/* Announcement Banner */}
          {hero.announcement.enabled && (
            <motion.a
              href={hero.announcement.link}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 backdrop-blur-md border border-amber-500/30 rounded-full text-amber-200 text-sm font-medium hover:bg-amber-500/30 transition-colors mb-6"
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">{hero.announcement.text}</span>
              <span className="sm:hidden">{t('hero.announcement.short', { defaultValue: 'New opportunities available!' })}</span>
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          )}

          {/* Trust Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white/90 text-sm font-medium mb-8"
          >
            <span className="w-2 h-2 bg-secondary-400 rounded-full animate-pulse" />
            {t('hero.badge', { year: company.foundedYear })}
          </motion.div>

          {/* Headline */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 font-serif leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            {t('hero.headline').split(' ').map((word, i) => (
              <span key={i}>
                {i === 2 ? (
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-400 to-secondary-300">
                    {word}{' '}
                  </span>
                ) : (
                  word + ' '
                )}
              </span>
            ))}
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            {t('hero.subheadline')}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <Button 
              href={hero.primaryCta.href}
              variant="white"
              size="lg"
              icon={ArrowRight}
            >
              {t('hero.primaryCta')}
            </Button>
            <Button 
              href={hero.secondaryCta.href}
              variant="ghost"
              size="lg"
              className="text-white border-2 border-white/30 hover:bg-white/10 hover:border-white/50"
              icon={Play}
              iconPosition="left"
            >
              {t('hero.secondaryCta')}
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
              {hero.stats.map((stat, index) => {
              const Icon = iconMap[stat.icon];
              // Map stat labels to translation keys
              const labelMap = {
                'Years Experience': 'hero.stats.yearsExperience',
                'Successful Placements': 'hero.stats.successfulPlacements',
                'Client Satisfaction': 'hero.stats.clientSatisfaction',
                'Global Employers': 'hero.stats.globalEmployers',
              };
              const translationKey = labelMap[stat.label] || stat.label;
              return (
                <StatCounter
                  key={index}
                  value={stat.value}
                  suffix={stat.suffix}
                  label={t(translationKey)}
                  icon={Icon}
                  light
                />
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <a 
          href="#countries"
          className="flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
        >
          <span className="text-sm font-medium">{t('hero.scrollToExplore')}</span>
          <ChevronDown className="w-6 h-6" />
        </a>
      </motion.div>
    </section>
  );
}

