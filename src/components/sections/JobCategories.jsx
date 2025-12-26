'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  MapPin, 
  DollarSign, 
  Briefcase, 
  Clock, 
  Filter, 
  TrendingUp,
  ArrowRight,
  Lock,
  Bell,
  ChevronDown
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader, GridContainer } from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { iconMap } from '@/components/ui/Icons';

export default function JobCategories() {
  const { t } = useTranslation();
  const { jobCategories } = siteConfig;
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showRegisterModal, setShowRegisterModal] = useState(false);

  const handleViewAllJobs = () => {
    setShowRegisterModal(true);
  };

  return (
    <Section id="jobs" variant="muted">
      <SectionHeader
        badge="Career Opportunities"
        title={t('jobs.title')}
        subtitle={t('jobs.subtitle')}
      />

      {/* Categories Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {jobCategories.categories.map((category, index) => {
          const Icon = iconMap[category.icon];
          const isSelected = selectedCategory?.id === category.id;
          
          return (
            <motion.button
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedCategory(isSelected ? null : category)}
              className={`relative p-6 rounded-xl text-left transition-all duration-300 ${
                isSelected 
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25' 
                  : 'bg-white hover:shadow-lg border border-neutral-100'
              }`}
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                isSelected 
                  ? 'bg-white/20' 
                  : 'bg-primary-50'
              }`}>
                {Icon && (
                  <Icon className={`w-6 h-6 ${isSelected ? 'text-white' : 'text-primary-600'}`} />
                )}
              </div>

              {/* Name */}
              <h4 className={`font-bold mb-1 ${isSelected ? 'text-white' : 'text-neutral-900'}`}>
                {category.name}
              </h4>

              {/* Openings */}
              <div className={`text-sm ${isSelected ? 'text-white/80' : 'text-neutral-500'}`}>
                {category.openings} {t('jobs.openings')}
              </div>

              {/* Growth indicator */}
              <div className={`absolute top-4 right-4 flex items-center gap-1 text-xs font-semibold ${
                isSelected ? 'text-secondary-300' : 'text-secondary-500'
              }`}>
                <TrendingUp className="w-3 h-3" />
                {category.growth}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Category Details */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-12 overflow-hidden"
          >
            <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-100">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                    {selectedCategory.name} Jobs
                  </h3>
                  <p className="text-neutral-600">
                    {t('jobs.averageSalary', { defaultValue: 'Average Salary' })}: <span className="font-semibold text-secondary-600">{selectedCategory.avgSalary}</span>
                  </p>
                </div>
                <Button onClick={handleViewAllJobs}>
                  {t('jobs.viewAllJobs')} ({selectedCategory.openings})
                </Button>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {selectedCategory.roles.map((role, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm font-medium"
                  >
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Featured Jobs */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-neutral-900">{t('jobs.featuredPositions')}</h3>
          <Button variant="ghost" onClick={handleViewAllJobs} icon={ArrowRight}>
            {t('jobs.viewAllJobs')}
          </Button>
        </div>

        <GridContainer cols={3} gap="md">
          {jobCategories.featuredJobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all border border-neutral-100 group cursor-pointer"
              onClick={handleViewAllJobs}
            >
              {/* Urgent Badge */}
              {job.urgent && (
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full mb-4 animate-pulse">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full" />
                  {t('jobs.urgent')}
                </span>
              )}

              {/* Job Title */}
              <h4 className="text-lg font-bold text-neutral-900 mb-1 group-hover:text-primary-600 transition-colors">
                {job.title}
              </h4>
              <p className="text-primary-600 font-medium mb-4">{job.company}</p>

              {/* Details */}
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center gap-2 text-neutral-600">
                  <MapPin className="w-4 h-4 text-neutral-400" />
                  {job.location}
                </div>
                <div className="flex items-center gap-2 text-secondary-600 font-semibold">
                  <DollarSign className="w-4 h-4" />
                  {job.salary}
                </div>
              </div>

              {/* Tags */}
              <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                <div className="flex gap-2">
                  <span className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full">
                    {job.type}
                  </span>
                  <span className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full">
                    {job.experience}
                  </span>
                </div>
                <span className="text-xs text-neutral-400">{job.posted}</span>
              </div>
            </motion.div>
          ))}
        </GridContainer>
      </div>

      {/* Register CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-white text-center"
      >
        <Lock className="w-12 h-12 mx-auto mb-4 opacity-80" />
        <h3 className="text-2xl font-bold mb-2">
          {t('jobs.unlockTitle')}
        </h3>
        <p className="text-white/80 mb-6 max-w-xl mx-auto">
          {t('jobs.unlockDescription')}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button variant="white" onClick={handleViewAllJobs} icon={ArrowRight}>
            {t('jobs.registerFree')}
          </Button>
          <Button 
            variant="ghost" 
            className="text-white border-2 border-white/30 hover:bg-white/10"
            onClick={handleViewAllJobs}
            icon={Bell}
            iconPosition="left"
          >
            {t('jobs.setAlerts')}
          </Button>
        </div>
      </motion.div>

      {/* Registration Modal */}
      <AnimatePresence>
        {showRegisterModal && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowRegisterModal(false)}
            />
            <motion.div
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl z-50 p-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <button
                onClick={() => setShowRegisterModal(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-neutral-100 transition-colors"
              >
                ×
              </button>

              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-2xl font-bold text-neutral-900 mb-2">
                  {t('jobs.registerToView')}
                </h3>
                <p className="text-neutral-600">
                  {t('jobs.instantAccess')}
                </p>
              </div>

              <form className="space-y-4">
                <input
                  type="text"
                  placeholder={t('form.fullName')}
                  className="form-input"
                />
                <input
                  type="email"
                  placeholder={t('form.email')}
                  className="form-input"
                />
                <input
                  type="tel"
                  placeholder={t('form.whatsapp')}
                  className="form-input"
                />
                <select className="form-input">
                  <option value="">{t('form.select', { field: t('form.preferredCountry') })}</option>
                  {siteConfig.countries.destinations.map((c) => (
                    <option key={c.id} value={c.id}>{c.flag} {c.name}</option>
                  ))}
                </select>
                <Button type="submit" fullWidth>
                  {t('jobs.registerNow')}
                </Button>
              </form>

              <p className="text-xs text-neutral-500 text-center mt-4">
                {t('common.termsAgreement', { defaultValue: 'By registering, you agree to our Terms of Service and Privacy Policy' })}
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Section>
  );
}

