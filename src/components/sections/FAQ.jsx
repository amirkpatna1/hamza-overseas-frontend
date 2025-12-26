'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle, Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader } from '@/components/ui/Section';
import Button from '@/components/ui/Button';

export default function FAQ() {
  const { t } = useTranslation();
  const { faq, company } = siteConfig;
  const [openIndex, setOpenIndex] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...new Set(faq.questions.map(q => q.category))];
  
  const filteredQuestions = selectedCategory === 'all' 
    ? faq.questions 
    : faq.questions.filter(q => q.category === selectedCategory);

  return (
    <Section id="faq" variant="muted">
      <SectionHeader
        badge="Got Questions?"
        title={t('faq.title')}
        subtitle={t('faq.subtitle')}
      />

      <div className="max-w-4xl mx-auto">
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                  : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
              }`}
            >
              {category === 'all' ? t('faq.allQuestions') : category}
            </button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {filteredQuestions.map((item, index) => {
            const isOpen = openIndex === index;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <div 
                  className={`bg-white rounded-xl overflow-hidden transition-all ${
                    isOpen ? 'shadow-lg ring-2 ring-primary-500/20' : 'shadow-sm hover:shadow-md'
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                        isOpen ? 'bg-primary-100' : 'bg-neutral-100'
                      }`}>
                        <HelpCircle className={`w-5 h-5 ${isOpen ? 'text-primary-600' : 'text-neutral-500'}`} />
                      </div>
                      <div>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                          isOpen ? 'bg-primary-100 text-primary-700' : 'bg-neutral-100 text-neutral-500'
                        }`}>
                          {item.category}
                        </span>
                        <h3 className={`text-lg font-semibold mt-2 transition-colors ${
                          isOpen ? 'text-primary-900' : 'text-neutral-900'
                        }`}>
                          {item.question}
                        </h3>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        isOpen ? 'bg-primary-100' : 'bg-neutral-100'
                      }`}
                    >
                      <ChevronDown className={`w-5 h-5 ${isOpen ? 'text-primary-600' : 'text-neutral-500'}`} />
                    </motion.div>
                  </button>
                  
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 pl-20">
                          <p className="text-neutral-600 leading-relaxed">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Still have questions? */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 text-center text-white"
        >
          <MessageCircle className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h3 className="text-2xl font-bold mb-2">{t('faq.stillHaveQuestions')}</h3>
          <p className="text-white/80 mb-6 max-w-md mx-auto">
            {t('faq.contactDescription')}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              variant="white" 
              href={`https://wa.me/${company.contact.phone.whatsapp.replace(/[^0-9]/g, '')}`}
              icon={MessageCircle}
              iconPosition="left"
            >
              {t('faq.chatWhatsapp')}
            </Button>
            <Button 
              variant="ghost" 
              className="text-white border-2 border-white/30 hover:bg-white/10"
              href={`tel:${company.contact.phone.primary}`}
              icon={Phone}
              iconPosition="left"
            >
              {t('faq.callUs')}
            </Button>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

