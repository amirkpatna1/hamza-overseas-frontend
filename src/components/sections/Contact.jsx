'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle, 
  MessageCircle,
  Building
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader, GridContainer } from '@/components/ui/Section';
import Button from '@/components/ui/Button';

export default function Contact() {
  const { t } = useTranslation();
  const { contactSection, company } = siteConfig;
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <Section id="contact">
      <SectionHeader
        badge="Contact Us"
        title={t('contact.title')}
        subtitle={t('contact.subtitle')}
      />

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          {isSubmitted ? (
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-neutral-100 text-center">
              <div className="w-20 h-20 bg-secondary-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-secondary-600" />
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-3">{t('contact.messageSent')}</h3>
              <p className="text-neutral-600 mb-6">
                {t('contact.messageSentDescription')}
              </p>
              <Button onClick={() => setIsSubmitted(false)} variant="secondary">
                {t('contact.sendAnother')}
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-8 shadow-lg border border-neutral-100">
              <h3 className="text-xl font-bold text-neutral-900 mb-6">{t('contact.sendMessage')}</h3>
              
              <div className="space-y-5">
                {contactSection.formFields.map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-semibold text-neutral-700 mb-2">
                      {field.label}
                      {field.required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        name={field.name}
                        required={field.required}
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all resize-none"
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                      />
                    ) : field.type === 'select' ? (
                      <select
                        name={field.name}
                        required={field.required}
                        className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                      >
                        <option value="">Select {field.label}</option>
                        {field.options.map((option) => (
                          <option key={option} value={option}>{option}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        name={field.name}
                        required={field.required}
                        className="w-full px-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                      />
                    )}
                  </div>
                ))}
              </div>

              <Button 
                type="submit" 
                fullWidth 
                className="mt-6"
                disabled={isSubmitting}
                icon={isSubmitting ? null : Send}
              >
                {isSubmitting ? t('common.loading') : t('contact.sendMessage')}
              </Button>
            </form>
          )}
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          {/* Quick Contact */}
          <div className="bg-gradient-to-br from-primary-600 to-primary-700 rounded-2xl p-8 text-white">
            <h3 className="text-xl font-bold mb-6">{t('contact.quickContact')}</h3>
            
            <div className="space-y-5">
              <a 
                href={`tel:${company.contact.phone.primary}`}
                className="flex items-center gap-4 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold">{company.contact.phone.primary}</div>
                  <div className="text-sm text-white/70">{t('contact.primaryLine')}</div>
                </div>
              </a>
              
              <a 
                href={`mailto:${company.contact.email.general}`}
                className="flex items-center gap-4 p-4 bg-white/10 rounded-xl hover:bg-white/20 transition-colors"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold">{company.contact.email.general}</div>
                  <div className="text-sm text-white/70">{t('contact.emailUs')}</div>
                </div>
              </a>

              <a 
                href={`https://wa.me/${company.contact.phone.whatsapp.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-secondary-500 rounded-xl hover:bg-secondary-600 transition-colors"
              >
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-semibold">{t('contact.chatWhatsapp')}</div>
                  <div className="text-sm text-white/80">{t('contact.quickResponse')}</div>
                </div>
              </a>
            </div>

            <div className="mt-6 pt-6 border-t border-white/20">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-white/70" />
                <div className="text-sm">
                  <div>Mon-Fri: {company.hours.weekdays}</div>
                  <div className="text-white/70">Sat: {company.hours.saturday}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Offices */}
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-neutral-100">
              <h3 className="text-xl font-bold text-neutral-900 mb-6 flex items-center gap-2">
              <Building className="w-5 h-5 text-primary-600" />
              {t('contact.ourOffices')}
            </h3>
            
            <div className="space-y-6">
              {contactSection.offices.map((office, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-neutral-900">{office.city}</h4>
                    <p className="text-sm text-neutral-600 mt-1">{office.address}</p>
                    <div className="flex items-center gap-4 mt-2 text-sm">
                      <a href={`tel:${office.phone}`} className="text-primary-600 hover:underline">
                        {office.phone}
                      </a>
                      <span className="text-neutral-400">|</span>
                      <span className="text-neutral-500">{office.hours}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-neutral-100 rounded-2xl h-48 flex items-center justify-center">
            <div className="text-center text-neutral-500">
              <MapPin className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">Interactive Map</p>
              <a 
                href={company.contact.address.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-600 text-sm hover:underline"
              >
                {t('contact.openInMaps')}
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

