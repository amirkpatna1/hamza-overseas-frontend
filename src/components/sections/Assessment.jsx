'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  FileText, 
  Globe, 
  User,
  GraduationCap,
  Briefcase,
  Target,
  MessageSquare,
  Loader2
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader } from '@/components/ui/Section';
import Button from '@/components/ui/Button';

const stepIcons = [User, GraduationCap, Briefcase, Target, MessageSquare];

export default function Assessment() {
  const { t } = useTranslation();
  const { assessment, countries } = siteConfig;
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const steps = [
    { title: 'Personal Info', fields: assessment.fields.personal },
    { title: 'Education', fields: assessment.fields.education },
    { title: 'Experience', fields: assessment.fields.experience },
    { title: 'Preferences', fields: assessment.fields.preferences },
    { title: 'Language', fields: assessment.fields.language },
  ];

  const handleInputChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const renderField = (field) => {
    const baseInputClass = "w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all bg-white text-neutral-900";
    
    switch (field.type) {
      case 'select':
        return (
          <select
            name={field.name}
            required={field.required}
            className={baseInputClass}
            value={formData[field.name] || ''}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
          >
            <option value="">Select {field.label}</option>
            {field.options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      
      case 'multiselect':
        const selectedCountries = formData[field.name] || [];
        return (
          <div className="space-y-2">
            <div className="flex flex-wrap gap-2 min-h-[44px] p-2 border-2 border-neutral-200 rounded-xl bg-white">
              {selectedCountries.map((country) => (
                <span 
                  key={country}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                >
                  {countries.destinations.find(c => c.name === country)?.flag} {country}
                  <button
                    type="button"
                    onClick={() => handleInputChange(field.name, selectedCountries.filter(c => c !== country))}
                    className="hover:text-primary-900"
                  >
                    ×
                  </button>
                </span>
              ))}
              {selectedCountries.length === 0 && (
                <span className="text-neutral-400 text-sm">Select up to {field.maxSelections} countries</span>
              )}
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              {field.options.map((option) => {
                const isSelected = selectedCountries.includes(option);
                const isDisabled = !isSelected && selectedCountries.length >= field.maxSelections;
                const country = countries.destinations.find(c => c.name === option);
                
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => {
                      if (isSelected) {
                        handleInputChange(field.name, selectedCountries.filter(c => c !== option));
                      } else {
                        handleInputChange(field.name, [...selectedCountries, option]);
                      }
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all ${
                      isSelected 
                        ? 'bg-primary-600 text-white' 
                        : isDisabled
                          ? 'bg-neutral-100 text-neutral-400 cursor-not-allowed'
                          : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                    }`}
                  >
                    <span>{country?.flag}</span>
                    {option}
                  </button>
                );
              })}
            </div>
          </div>
        );
      
      case 'textarea':
        return (
          <textarea
            name={field.name}
            required={field.required}
            className={`${baseInputClass} min-h-[120px] resize-none`}
            placeholder={`Enter ${field.label.toLowerCase()}`}
            value={formData[field.name] || ''}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
          />
        );
      
      default:
        return (
          <input
            type={field.type}
            name={field.name}
            required={field.required}
            className={baseInputClass}
            placeholder={`Enter ${field.label.toLowerCase()}`}
            value={formData[field.name] || ''}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
          />
        );
    }
  };

  if (isSubmitted) {
    return (
      <Section id="assessment" variant="gradient">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-24 h-24 bg-secondary-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {t('assessment.successTitle')}
          </h2>
          <p className="text-xl text-white/80 mb-8">
            {t('assessment.successDescription')}
          </p>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <p className="text-white/90 mb-4">{t('assessment.whatsNext')}</p>
            <ul className="space-y-3 text-left">
              {[
                t('assessment.nextSteps.step1'),
                t('assessment.nextSteps.step2'),
                t('assessment.nextSteps.step3'),
                t('assessment.nextSteps.step4')
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-white/80">
                  <CheckCircle className="w-5 h-5 text-secondary-400 mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </Section>
    );
  }

  return (
    <Section id="assessment" variant="gradient">
      <SectionHeader
        badge="Free Assessment"
        title={t('assessment.title')}
        subtitle={t('assessment.subtitle')}
        light
      />

      <div className="max-w-4xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left side - Benefits */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <Sparkles className="w-6 h-6 text-amber-400" />
                <h3 className="text-lg font-bold text-white">{t('assessment.youllGet')}</h3>
              </div>
              <ul className="space-y-4">
                {assessment.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-secondary-400 mt-0.5 flex-shrink-0" />
                    <span className="text-white/90">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* Trust indicators */}
              <div className="mt-8 pt-6 border-t border-white/20">
                <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
                  <FileText className="w-4 h-4" />
                  <span>{t('assessment.trustIndicators.time')}</span>
                </div>
                <div className="flex items-center gap-2 text-white/70 text-sm mb-2">
                  <Globe className="w-4 h-4" />
                  <span>{t('assessment.trustIndicators.assessed')}</span>
                </div>
                <div className="flex items-center gap-2 text-white/70 text-sm">
                  <CheckCircle className="w-4 h-4" />
                  <span>{t('assessment.trustIndicators.confidential')}</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
              {/* Progress Bar */}
              <div className="bg-neutral-50 p-4">
                <div className="flex items-center justify-between mb-2">
                  {steps.map((step, idx) => {
                    const StepIcon = stepIcons[idx];
                    const isActive = idx === currentStep;
                    const isCompleted = idx < currentStep;
                    
                    return (
                      <div key={idx} className="flex items-center">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                          isActive 
                            ? 'bg-primary-600 text-white' 
                            : isCompleted 
                              ? 'bg-secondary-500 text-white'
                              : 'bg-neutral-200 text-neutral-500'
                        }`}>
                          {isCompleted ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <StepIcon className="w-5 h-5" />
                          )}
                        </div>
                        {idx < steps.length - 1 && (
                          <div className={`w-8 md:w-16 h-1 mx-1 ${
                            isCompleted ? 'bg-secondary-500' : 'bg-neutral-200'
                          }`} />
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="text-center">
                  <span className="text-sm font-medium text-neutral-700">
                    {t('assessment.stepOf', { current: currentStep + 1, total: steps.length })}: {t(`assessment.steps.${steps[currentStep].title.toLowerCase().replace(/\s+/g, '')}`, { defaultValue: steps[currentStep].title })}
                  </span>
                </div>
              </div>

              {/* Form Content */}
              <form onSubmit={handleSubmit} className="p-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="space-y-6">
                      {steps[currentStep].fields.map((field) => (
                        <div key={field.name}>
                          <label className="block text-sm font-semibold text-neutral-700 mb-2">
                            {field.label}
                            {field.required && <span className="text-red-500 ml-1">*</span>}
                          </label>
                          {renderField(field)}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-neutral-100">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={handlePrev}
                    disabled={currentStep === 0}
                    icon={ArrowLeft}
                    iconPosition="left"
                    className={currentStep === 0 ? 'opacity-0 pointer-events-none' : ''}
                  >
                    {t('common.previous')}
                  </Button>

                  {currentStep < steps.length - 1 ? (
                    <Button
                      type="button"
                      onClick={handleNext}
                      icon={ArrowRight}
                    >
                      {t('common.next')}
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      variant="success"
                      disabled={isSubmitting}
                      icon={isSubmitting ? Loader2 : CheckCircle}
                      className={isSubmitting ? '[&>svg]:animate-spin' : ''}
                    >
                      {isSubmitting ? t('assessment.submitting') : t('assessment.getReport')}
                    </Button>
                  )}
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  );
}

