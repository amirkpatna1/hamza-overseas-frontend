'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, ArrowRight, Users, Clock, DollarSign, Briefcase, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader, GridContainer } from '@/components/ui/Section';
import Button from '@/components/ui/Button';

export default function Countries() {
  const { t } = useTranslation();
  const { countries } = siteConfig;
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const displayedCountries = showAll 
    ? countries.destinations 
    : countries.destinations.slice(0, 6);

  return (
    <Section id="countries" variant="muted">
      <SectionHeader
        badge="Global Reach"
        title={t('countries.title')}
        subtitle={t('countries.subtitle')}
      />

      {/* Featured Countries Grid */}
      <GridContainer cols={3} gap="lg">
        {displayedCountries.map((country, index) => (
          <motion.div
            key={country.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedCountry(country)}
            className="group cursor-pointer"
          >
            <div className="relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-100 overflow-hidden">
              {/* Background decoration */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-primary-100/50 to-transparent rounded-full group-hover:scale-150 transition-transform duration-500" />
              
              {/* Featured badge */}
              {country.featured && (
                <div className="absolute top-4 right-4 px-2 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full">
                  {t('countries.popular')}
                </div>
              )}

              <div className="relative">
                {/* Flag */}
                <span className="text-6xl block mb-4 group-hover:scale-110 transition-transform">
                  {country.flag}
                </span>

                {/* Country Name */}
                <h3 className="text-xl font-bold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
                  {country.name}
                </h3>

                {/* Placements */}
                <div className="flex items-center gap-2 text-sm text-neutral-500 mb-4">
                  <Users className="w-4 h-4" />
                  <span>{country.placements.toLocaleString()}+ {t('countries.placements')}</span>
                </div>

                {/* Stats */}
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-500 flex items-center gap-2">
                      <DollarSign className="w-4 h-4" />
                      {t('countries.salaryRange')}
                    </span>
                    <span className="font-semibold text-secondary-600">{country.salaryRange}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-500 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      {t('countries.visaTime')}
                    </span>
                    <span className="font-semibold text-neutral-700">{country.visaTime}</span>
                  </div>
                </div>

                {/* Popular Jobs */}
                <div className="mt-4 pt-4 border-t border-neutral-100">
                  <div className="flex flex-wrap gap-2">
                    {country.popularJobs.slice(0, 3).map((job, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-medium rounded-full"
                      >
                        {job}
                      </span>
                    ))}
                    {country.popularJobs.length > 3 && (
                      <span className="px-3 py-1 bg-neutral-100 text-neutral-500 text-xs rounded-full">
                        +{country.popularJobs.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                {/* Learn More */}
                <div className="mt-4 flex items-center text-primary-600 font-medium group-hover:gap-3 gap-2 transition-all">
                  {t('common.learnMore')}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </GridContainer>

      {/* Show More Button */}
      {!showAll && countries.destinations.length > 6 && (
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Button
            variant="secondary"
            onClick={() => setShowAll(true)}
            icon={Globe}
            iconPosition="left"
          >
            {t('countries.viewAllCountries', { count: countries.destinations.length })}
          </Button>
        </motion.div>
      )}

      {/* Country Detail Modal */}
      <AnimatePresence>
        {selectedCountry && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCountry(null)}
            />
            <motion.div
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6 relative">
                <button
                  onClick={() => setSelectedCountry(null)}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <span className="text-6xl block mb-4">{selectedCountry.flag}</span>
                <h3 className="text-3xl font-bold mb-2">{selectedCountry.name}</h3>
                <p className="text-white/80">{selectedCountry.description}</p>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-neutral-50 rounded-xl p-4">
                    <div className="text-sm text-neutral-500 mb-1">{t('countries.salaryRange')}</div>
                    <div className="text-xl font-bold text-secondary-600">{selectedCountry.salaryRange}</div>
                    <div className="text-xs text-neutral-400">per year ({selectedCountry.currency})</div>
                  </div>
                  <div className="bg-neutral-50 rounded-xl p-4">
                    <div className="text-sm text-neutral-500 mb-1">{t('countries.visaTime')}</div>
                    <div className="text-xl font-bold text-neutral-900">{selectedCountry.visaTime}</div>
                    <div className="text-xs text-neutral-400">{t('misc.averageTime')}</div>
                  </div>
                  <div className="bg-neutral-50 rounded-xl p-4">
                    <div className="text-sm text-neutral-500 mb-1">{t('countries.placements')}</div>
                    <div className="text-xl font-bold text-primary-600">{selectedCountry.placements.toLocaleString()}+</div>
                    <div className="text-xs text-neutral-400">{t('misc.successfulCandidates')}</div>
                  </div>
                  <div className="bg-neutral-50 rounded-xl p-4">
                    <div className="text-sm text-neutral-500 mb-1">{t('common.status', { defaultValue: 'Status' })}</div>
                    <div className="text-xl font-bold text-green-600">{t('countries.nowHiring')}</div>
                    <div className="text-xs text-neutral-400">{t('countries.activeOpportunities')}</div>
                  </div>
                </div>

                {/* Popular Jobs */}
                <div className="mb-6">
                  <div className="text-sm font-semibold text-neutral-700 mb-3">{t('countries.popularJobs')}</div>
                  <div className="flex flex-wrap gap-2">
                    {selectedCountry.popularJobs.map((job, idx) => (
                      <span
                        key={idx}
                        className="px-4 py-2 bg-primary-50 text-primary-700 font-medium rounded-full flex items-center gap-2"
                      >
                        <Briefcase className="w-4 h-4" />
                        {job}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-4">
                  <Button href="#assessment" fullWidth>
                    {t('countries.checkEligibility', { country: selectedCountry.name })}
                  </Button>
                  <Button href="#jobs" variant="secondary" fullWidth>
                    {t('countries.viewJobs')}
                  </Button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Section>
  );
}

