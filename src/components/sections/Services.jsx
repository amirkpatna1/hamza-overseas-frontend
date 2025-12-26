'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader, GridContainer } from '@/components/ui/Section';
import { iconMap } from '@/components/ui/Icons';
import Button from '@/components/ui/Button';

export default function Services() {
  const { t } = useTranslation();
  const { services } = siteConfig;

  return (
    <Section id="services">
      <SectionHeader
        badge="What We Offer"
        title={t('services.title')}
        subtitle={t('services.subtitle')}
      />

      <GridContainer cols={3} gap="lg">
        {services.items.map((service, index) => {
          const Icon = iconMap[service.icon];
          
          return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group"
            >
              <div className="relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-neutral-100 h-full">
                {/* Number indicator */}
                <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-sm font-bold text-neutral-400 group-hover:bg-primary-100 group-hover:text-primary-600 transition-colors">
                  {String(index + 1).padStart(2, '0')}
                </div>

                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform shadow-lg shadow-primary-500/25">
                  {Icon && <Icon className="w-8 h-8 text-white" />}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-neutral-900 mb-3 group-hover:text-primary-600 transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-neutral-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-neutral-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Hover indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-b-2xl" />
              </div>
            </motion.div>
          );
        })}
      </GridContainer>

      {/* CTA */}
      <motion.div 
        className="text-center mt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-neutral-600 mb-6">
          {t('services.ctaSubtext')}
        </p>
        <Button href="#assessment" icon={ArrowRight}>
          {t('services.cta')}
        </Button>
      </motion.div>
    </Section>
  );
}

