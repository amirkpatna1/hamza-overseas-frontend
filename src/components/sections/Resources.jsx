'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  BookOpen, 
  Calculator, 
  FileText, 
  Video, 
  Calendar,
  Clock,
  Users,
  ArrowRight,
  Mail,
  X,
  ExternalLink
} from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader, GridContainer } from '@/components/ui/Section';
import Button from '@/components/ui/Button';
import { iconMap } from '@/components/ui/Icons';

export default function Resources() {
  const { resources } = siteConfig;
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState(null);

  const handleDownload = (guide) => {
    setSelectedGuide(guide);
    setShowDownloadModal(true);
  };

  return (
    <Section id="resources" variant="muted">
      <SectionHeader
        badge="Learn & Prepare"
        title={resources.sectionTitle}
        subtitle={resources.sectionSubtitle}
      />

      {/* Guides */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-neutral-900 mb-8">Free Guides & Downloads</h3>
        <GridContainer cols={4} gap="md">
          {resources.guides.map((guide, index) => (
            <motion.div
              key={guide.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all group"
            >
              {/* Thumbnail */}
              <div className="aspect-[4/3] bg-gradient-to-br from-primary-100 to-primary-200 relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <FileText className="w-16 h-16 text-primary-400 group-hover:scale-110 transition-transform" />
                </div>
                {guide.featured && (
                  <span className="absolute top-3 left-3 px-2 py-1 bg-amber-500 text-white text-xs font-bold rounded-full">
                    Popular
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <span className="inline-block px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full mb-3">
                  {guide.category}
                </span>
                <h4 className="font-bold text-neutral-900 mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
                  {guide.title}
                </h4>
                <p className="text-sm text-neutral-600 line-clamp-2 mb-4">
                  {guide.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-neutral-500">{guide.pages} pages</span>
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleDownload(guide)}
                    icon={Download}
                    iconPosition="left"
                  >
                    Download
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </GridContainer>
      </div>

      {/* Tools */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-neutral-900 mb-8">Helpful Tools</h3>
        <GridContainer cols={3} gap="md">
          {resources.tools.map((tool, index) => {
            const Icon = iconMap[tool.icon];
            return (
              <motion.a
                key={tool.id}
                href={tool.href}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all flex items-start gap-4 group border border-neutral-100"
              >
                <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center group-hover:bg-primary-100 transition-colors flex-shrink-0">
                  {Icon && <Icon className="w-6 h-6 text-primary-600" />}
                </div>
                <div>
                  <h4 className="font-bold text-neutral-900 mb-1 group-hover:text-primary-600 transition-colors">
                    {tool.title}
                  </h4>
                  <p className="text-sm text-neutral-600">{tool.description}</p>
                </div>
              </motion.a>
            );
          })}
        </GridContainer>
      </div>

      {/* Upcoming Webinars */}
      <div>
        <h3 className="text-2xl font-bold text-neutral-900 mb-8">Upcoming Webinars</h3>
        <GridContainer cols={2} gap="lg">
          {resources.webinars.map((webinar, index) => (
            <motion.div
              key={webinar.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm border border-neutral-100 relative overflow-hidden"
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-50 to-transparent rounded-full -translate-y-16 translate-x-16" />

              <div className="relative">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                    <Video className="w-6 h-6 text-white" />
                  </div>
                  <span className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-600 text-sm font-semibold rounded-full">
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    {webinar.spotsLeft} spots left
                  </span>
                </div>

                <h4 className="text-xl font-bold text-neutral-900 mb-3">{webinar.title}</h4>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Calendar className="w-4 h-4 text-neutral-400" />
                    {webinar.date}
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Clock className="w-4 h-4 text-neutral-400" />
                    {webinar.time}
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Users className="w-4 h-4 text-neutral-400" />
                    {webinar.speaker}
                  </div>
                </div>

                <Button href={webinar.registrationUrl} fullWidth icon={ArrowRight}>
                  Register for Free
                </Button>
              </div>
            </motion.div>
          ))}
        </GridContainer>
      </div>

      {/* Download Modal */}
      <AnimatePresence>
        {showDownloadModal && selectedGuide && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDownloadModal(false)}
            />
            <motion.div
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-2xl shadow-2xl z-50 overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
            >
              <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6 relative">
                <button
                  onClick={() => setShowDownloadModal(false)}
                  className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/20 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
                <BookOpen className="w-12 h-12 mb-4" />
                <h3 className="text-xl font-bold mb-2">Download: {selectedGuide.title}</h3>
                <p className="text-white/80 text-sm">{selectedGuide.description}</p>
              </div>

              <form className="p-6 space-y-4">
                <p className="text-neutral-600 text-sm">
                  Enter your email to receive the download link instantly:
                </p>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    type="email"
                    placeholder="Your email address"
                    required
                    className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-neutral-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 outline-none transition-all"
                  />
                </div>
                <Button type="submit" fullWidth icon={Download} iconPosition="left">
                  Get Download Link
                </Button>
                <p className="text-xs text-neutral-500 text-center">
                  We'll also send you helpful career tips. Unsubscribe anytime.
                </p>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </Section>
  );
}

