'use client';

import { motion } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Youtube,
  Send,
  ArrowRight,
  Globe,
  Shield,
  Award
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';

const socialIcons = {
  facebook: Facebook,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
};

export default function Footer() {
  const { t } = useTranslation();
  const { company, footer } = siteConfig;
  
  return (
    <footer className="bg-gradient-to-b from-neutral-800 to-neutral-900 text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-2">{t('footer.stayUpdated')}</h3>
              <p className="text-white/70">
                {t('footer.newsletterDescription')}
              </p>
            </div>
            <form className="flex gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="email"
                  placeholder={t('footer.enterEmail')}
                  className="w-full pl-12 pr-4 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20"
                />
              </div>
              <motion.button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-secondary-500 to-secondary-600 rounded-full font-semibold hover:from-secondary-600 hover:to-secondary-700 transition-all flex items-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {t('footer.subscribe')}
                <Send className="w-4 h-4" />
              </motion.button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white to-white/80 text-primary-700 flex items-center justify-center font-bold text-xl">
                HO
              </div>
              <div>
                <div className="font-bold text-lg">{company.shortName}</div>
                <div className="text-xs text-white/60">Pvt Ltd</div>
              </div>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              {t('footer.description')}
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {Object.entries(company.contact.social).map(([platform, url]) => {
                const Icon = socialIcons[platform];
                if (!Icon) return null;
                return (
                  <motion.a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary-500 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={platform}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-6">{t('footer.quickLinks')}</h4>
            <ul className="space-y-3">
              {footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a 
                    href={link.href}
                    className="text-white/70 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6">{t('footer.ourServices')}</h4>
            <ul className="space-y-3">
              {siteConfig.services.items.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <a 
                    href="#services"
                    className="text-white/70 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <ArrowRight className="w-4 h-4 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all" />
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6">{t('footer.contactUs')}</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href={`tel:${company.contact.phone.primary}`}
                  className="flex items-start gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5 mt-0.5 text-primary-400" />
                  <div>
                    <div>{company.contact.phone.primary}</div>
                    <div className="text-sm">{company.contact.phone.secondary}</div>
                  </div>
                </a>
              </li>
              <li>
                <a 
                  href={`mailto:${company.contact.email.general}`}
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5 text-primary-400" />
                  {company.contact.email.general}
                </a>
              </li>
              <li className="flex items-start gap-3 text-white/70">
                <MapPin className="w-5 h-5 mt-0.5 text-primary-400 flex-shrink-0" />
                <div>
                  {company.contact.address.street}<br />
                  {company.contact.address.city}, {company.contact.address.country}
                </div>
              </li>
            </ul>

            {/* Operating Hours */}
            <div className="mt-6 p-4 bg-white/5 rounded-lg">
              <div className="text-sm font-medium mb-2">{t('contact.operatingHours')}</div>
              <div className="text-sm text-white/70 space-y-1">
                <div>Mon-Fri: {company.hours.weekdays}</div>
                <div>Saturday: {company.hours.saturday}</div>
                <div>Sunday: {company.hours.sunday}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-wrap items-center justify-center gap-8">
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Shield className="w-5 h-5 text-secondary-400" />
              <span>{t('footer.certifiedBadges.iso')}</span>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Award className="w-5 h-5 text-amber-400" />
              <span>{t('footer.certifiedBadges.mea')}</span>
            </div>
            <div className="flex items-center gap-2 text-white/60 text-sm">
              <Globe className="w-5 h-5 text-primary-400" />
              <span>{t('footer.certifiedBadges.ilo')}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-white/60 text-sm text-center md:text-left">
              {t('footer.copyright', { year: new Date().getFullYear() })}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {footer.legalLinks.map((link) => (
                <a 
                  key={link.href}
                  href={link.href}
                  className="text-white/60 hover:text-white text-sm transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="text-center mt-4 text-xs text-white/40">
            {footer.tagline}
          </div>
        </div>
      </div>
    </footer>
  );
}

