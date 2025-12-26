'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Button from '@/components/ui/Button';
import LanguageSwitcher, { LanguageSwitcherCompact } from '@/components/ui/LanguageSwitcher';

export default function Header() {
  const { t } = useTranslation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { navigation, company } = siteConfig;
  
  // Map navigation items to translation keys
  const navTranslations = {
    'Home': 'nav.home',
    'Countries': 'nav.countries',
    'Services': 'nav.services',
    'Jobs': 'nav.jobs',
    'Success Stories': 'nav.successStories',
    'About Us': 'nav.aboutUs',
    'Contact': 'nav.contact',
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-2' 
            : 'bg-transparent py-4'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#hero" className="flex items-center gap-3 group">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-xl transition-all ${
                isScrolled 
                  ? 'bg-gradient-to-br from-primary-500 to-primary-700 text-white' 
                  : 'bg-white text-primary-600'
              } group-hover:scale-105`}>
                HO
              </div>
              <div className={`hidden sm:block transition-colors ${isScrolled ? 'text-neutral-900' : 'text-white'}`}>
                <div className="font-bold text-lg leading-tight">{company.shortName}</div>
                <div className={`text-xs ${isScrolled ? 'text-neutral-500' : 'text-white/70'}`}>
                  Global Opportunities
                </div>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navigation.mainMenu.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`font-medium transition-colors relative group ${
                    isScrolled 
                      ? 'text-neutral-700 hover:text-primary-600' 
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {t(navTranslations[item.label] || item.label)}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 transition-all group-hover:w-full ${
                    isScrolled ? 'bg-primary-500' : 'bg-white'
                  }`} />
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a 
                href={`tel:${company.contact.phone.primary}`}
                className={`flex items-center gap-2 font-medium transition-colors ${
                  isScrolled ? 'text-neutral-700' : 'text-white'
                }`}
              >
                <Phone className="w-4 h-4" />
                <span className="hidden xl:block">{company.contact.phone.primary}</span>
              </a>
              <LanguageSwitcher variant={isScrolled ? 'default' : 'light'} />
              <Button 
                href={navigation.ctaButton.href}
                variant={isScrolled ? 'primary' : 'white'}
                size="md"
              >
                {t('nav.freeAssessment')}
              </Button>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <LanguageSwitcherCompact variant={isScrolled ? 'default' : 'light'} />
              <button
                className={`p-2 rounded-lg transition-colors ${
                  isScrolled ? 'text-neutral-900 hover:bg-neutral-100' : 'text-white hover:bg-white/10'
                }`}
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open menu"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/50 z-50 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              className="fixed top-0 right-0 bottom-0 w-80 max-w-full bg-white z-50 lg:hidden shadow-2xl"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 text-white flex items-center justify-center font-bold">
                      HO
                    </div>
                    <span className="font-bold text-lg">{company.shortName}</span>
                  </div>
                  <button
                    className="p-2 rounded-lg hover:bg-neutral-100 transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="space-y-2 mb-8">
                  {navigation.mainMenu.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="block py-3 px-4 rounded-lg font-medium text-neutral-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {t(navTranslations[item.label] || item.label)}
                    </a>
                  ))}
                </nav>

                <div className="space-y-4 border-t border-neutral-100 pt-6">
                  <a 
                    href={`tel:${company.contact.phone.primary}`}
                    className="flex items-center gap-3 py-3 px-4 rounded-lg bg-neutral-50 text-neutral-700"
                  >
                    <Phone className="w-5 h-5 text-primary-500" />
                    {company.contact.phone.primary}
                  </a>
                  <Button 
                    href={navigation.ctaButton.href}
                    fullWidth
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {t('nav.freeAssessment')}
                  </Button>
                </div>

                <div className="absolute bottom-6 left-6 right-6 text-center text-sm text-neutral-500">
                  <p>Since {company.foundedYear}</p>
                  <p className="text-xs mt-1">{company.tagline}</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

