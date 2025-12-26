'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Star, Play, TrendingUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader } from '@/components/ui/Section';
import Button from '@/components/ui/Button';

export default function Testimonials() {
  const { t } = useTranslation();
  const { testimonials } = siteConfig;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  const featuredStories = testimonials.stories.filter(s => s.featured);

  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featuredStories.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoPlaying, featuredStories.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    goToSlide((currentIndex + 1) % featuredStories.length);
  };

  const prevSlide = () => {
    goToSlide((currentIndex - 1 + featuredStories.length) % featuredStories.length);
  };

  return (
    <Section id="testimonials" variant="muted">
      <SectionHeader
        badge="Success Stories"
        title={t('testimonials.title')}
        subtitle={t('testimonials.subtitle')}
      />

      {/* Featured Carousel */}
      <div className="relative max-w-5xl mx-auto mb-16">
        <div className="overflow-hidden rounded-3xl">
          <AnimatePresence mode="wait">
            {featuredStories.map((story, index) => (
              index === currentIndex && (
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -100 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white rounded-3xl shadow-xl overflow-hidden"
                >
                  <div className="grid md:grid-cols-5">
                    {/* Left side - Photo/Avatar */}
                    <div className="md:col-span-2 bg-gradient-to-br from-primary-600 to-primary-800 p-8 flex flex-col justify-center items-center text-white">
                      {/* Avatar */}
                      <div className="w-32 h-32 rounded-full bg-white/20 flex items-center justify-center mb-6 text-4xl font-bold border-4 border-white/30">
                        {story.placeholderInitials}
                      </div>
                      
                      <h4 className="text-2xl font-bold text-center mb-1">{story.name}</h4>
                      <p className="text-white/80 mb-4">{story.role}</p>
                      
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-3xl">{siteConfig.countries.destinations.find(c => c.id === story.country)?.flag}</span>
                        <span>{story.location}</span>
                      </div>
                      
                      <div className="text-sm text-white/70">{story.company}</div>

                      {/* Stars */}
                      <div className="flex gap-1 mt-6">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>

                    {/* Right side - Content */}
                    <div className="md:col-span-3 p-8 md:p-10 relative">
                      {/* Quote icon */}
                      <Quote className="absolute top-8 right-8 w-16 h-16 text-primary-100" />

                      {/* Quote */}
                      <blockquote className="text-xl md:text-2xl text-neutral-700 leading-relaxed mb-8 relative z-10 italic">
                        "{story.quote}"
                      </blockquote>

                      {/* Before/After */}
                      <div className="grid grid-cols-2 gap-6 pt-6 border-t border-neutral-100">
                        <div>
                          <div className="text-sm text-neutral-500 mb-1">{t('testimonials.before')}</div>
                          <div className="font-semibold text-neutral-700">{story.previousRole}</div>
                          <div className="text-sm text-neutral-500">{story.previousSalary}</div>
                        </div>
                        <div>
                          <div className="text-sm text-neutral-500 mb-1">{t('testimonials.after')}</div>
                          <div className="font-semibold text-primary-600">{story.role}</div>
                          <div className="text-sm font-semibold text-secondary-600">{story.currentSalary}</div>
                        </div>
                      </div>

                      {/* Salary Increase Badge */}
                      <div className="absolute bottom-8 right-8 flex items-center gap-2 px-4 py-2 bg-secondary-100 text-secondary-700 rounded-full font-bold">
                        <TrendingUp className="w-5 h-5" />
                        {story.salaryIncrease} {t('testimonials.salaryIncrease')}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-neutral-50 transition-colors z-10"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-6 h-6 text-neutral-700" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-neutral-50 transition-colors z-10"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-6 h-6 text-neutral-700" />
        </button>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-6">
          {featuredStories.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentIndex 
                  ? 'bg-primary-600 w-8' 
                  : 'bg-neutral-300 hover:bg-neutral-400'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* More Testimonials Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.stories.filter(s => !s.featured).slice(0, 3).map((story, index) => (
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-all border border-neutral-100"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-lg font-bold">
                {story.placeholderInitials}
              </div>
              <div>
                <h4 className="font-bold text-neutral-900">{story.name}</h4>
                <p className="text-sm text-primary-600">{story.role}</p>
              </div>
            </div>
            
            <p className="text-neutral-600 text-sm leading-relaxed mb-4 line-clamp-4">
              "{story.quote}"
            </p>
            
            <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
              <div className="flex items-center gap-1 text-sm">
                <span className="text-xl">{siteConfig.countries.destinations.find(c => c.id === story.country)?.flag}</span>
                <span className="text-neutral-500">{story.location.split(',')[0]}</span>
              </div>
              <div className="text-sm font-bold text-secondary-600">+{story.salaryIncrease}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div 
        className="text-center mt-12"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-neutral-600 mb-6">
          {t('testimonials.joinCta')}
        </p>
        <Button href="#assessment">
          {t('testimonials.startStory')}
        </Button>
      </motion.div>
    </Section>
  );
}

