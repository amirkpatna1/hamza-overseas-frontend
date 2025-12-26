'use client';

import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader, GridContainer } from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { iconMap } from '@/components/ui/Icons';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export default function WhyChooseUs() {
  const { t } = useTranslation();
  const { whyChooseUs, testimonials } = siteConfig;

  return (
    <Section id="why-choose-us" variant="gradient">
      <SectionHeader
        badge="Why Us"
        title={t('whyChooseUs.title')}
        subtitle={t('whyChooseUs.subtitle')}
        light
      />

      {/* Value Props */}
      <GridContainer cols={3} gap="lg" className="mb-16">
        {whyChooseUs.valueProps.map((prop, index) => {
          const Icon = iconMap[prop.icon];
          
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 h-full hover:bg-white/20 transition-all group">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  {Icon && <Icon className="w-7 h-7 text-white" />}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {prop.title}
                </h3>

                {/* Description */}
                <p className="text-white/80 leading-relaxed">
                  {prop.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </GridContainer>

      {/* Stats Bar */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 mb-16"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: testimonials.successStats.totalPlacements, label: 'Placements', suffix: '+' },
            { value: testimonials.successStats.averageSalaryIncrease.replace('%', ''), label: 'Avg. Salary Increase', suffix: '%' },
            { value: testimonials.successStats.countriesPlaced, label: 'Countries', suffix: '+' },
            { value: testimonials.successStats.returnClients.replace('%', ''), label: 'Return Clients', suffix: '%' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                <AnimatedCounter value={parseInt(stat.value)} suffix={stat.suffix} />
              </div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Certifications & Partners */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8"
        >
          <h4 className="text-xl font-bold text-white mb-6">Certifications & Accreditations</h4>
          <div className="space-y-4">
            {whyChooseUs.certifications.map((cert, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-secondary-400" />
                </div>
                <span className="text-white/90">{cert.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Partners */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8"
        >
          <h4 className="text-xl font-bold text-white mb-6">Global Recruitment Partners</h4>
          <div className="space-y-4">
            {whyChooseUs.partners.map((partner, index) => (
              <div key={index} className="flex items-center justify-between">
                <span className="text-white/90 font-medium">{partner.name}</span>
                <span className="text-white/60 text-sm">{partner.country}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* CTA */}
      <motion.div 
        className="text-center mt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Button href="#assessment" variant="white" icon={ArrowRight}>
          Start Your Journey Today
        </Button>
      </motion.div>
    </Section>
  );
}

