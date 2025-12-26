'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader } from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { iconMap } from '@/components/ui/Icons';

export default function Process() {
  const { t } = useTranslation();
  const { process } = siteConfig;

  return (
    <Section id="process">
      <SectionHeader
        badge="Simple & Transparent"
        title={t('process.title')}
        subtitle={t('process.subtitle')}
      />

      {/* Process Steps */}
      <div className="relative">
        {/* Connection Line - Desktop */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-primary-200 via-primary-400 to-secondary-400 -translate-y-1/2 z-0" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 relative z-10">
          {process.steps.map((step, index) => {
            const Icon = iconMap[step.icon];
            const isLast = index === process.steps.length - 1;
            
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="relative"
              >
                {/* Card */}
                <div className="bg-white rounded-2xl p-6 shadow-lg border border-neutral-100 hover:shadow-xl transition-all group h-full">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-primary-500/30">
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 rounded-xl bg-primary-50 flex items-center justify-center mx-auto mt-4 mb-4 group-hover:bg-primary-100 transition-colors">
                    {Icon && <Icon className="w-7 h-7 text-primary-600" />}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-neutral-900 text-center mb-2">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-neutral-600 text-center leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Duration */}
                  <div className="text-center">
                    <span className="inline-block px-3 py-1 bg-secondary-50 text-secondary-700 text-xs font-semibold rounded-full">
                      {step.duration}
                    </span>
                  </div>
                </div>

                {/* Arrow - Mobile/Tablet */}
                {!isLast && (
                  <div className="flex justify-center my-4 lg:hidden">
                    <ArrowRight className="w-6 h-6 text-primary-400 rotate-90 md:rotate-0" />
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Timeline Summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-16 bg-gradient-to-r from-primary-50 to-secondary-50 rounded-2xl p-8"
      >
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-neutral-900 mb-4">
              {t('process.avgTime')}
            </h3>
            <p className="text-neutral-600 mb-6">
              {t('process.avgTimeDescription')}
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                t('process.features.freeRegistration'),
                t('process.features.noHiddenFees'),
                t('process.features.dedicatedManager'),
                t('process.features.support247')
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-secondary-500" />
                  <span className="text-sm font-medium text-neutral-700">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="text-center md:text-right">
            <Button href="#assessment" icon={ArrowRight}>
              {t('process.startRegistration')}
            </Button>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

