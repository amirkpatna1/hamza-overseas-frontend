'use client';

import { motion } from 'framer-motion';
import { Award, Newspaper, Building2, Shield, Star, Trophy, ExternalLink } from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import Section, { SectionHeader, GridContainer } from '@/components/ui/Section';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

export default function TrustBuilders() {
  const { trustBuilders } = siteConfig;

  return (
    <Section id="trust">
      <SectionHeader
        badge="Our Track Record"
        title={trustBuilders.sectionTitle}
        subtitle={trustBuilders.sectionSubtitle}
      />

      {/* Stats Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-primary-900 to-primary-800 rounded-3xl p-8 md:p-12 mb-16"
      >
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          {trustBuilders.stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-2 font-mono">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-white/70 text-sm md:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 mb-16">
        {/* Awards */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-neutral-100"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900">Awards & Recognition</h3>
          </div>
          
          <div className="space-y-4">
            {trustBuilders.awards.map((award, index) => (
              <div key={index} className="flex items-start gap-4 p-4 rounded-xl bg-neutral-50 hover:bg-amber-50 transition-colors">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-neutral-900">{award.name}</h4>
                  <p className="text-sm text-neutral-500">{award.organization}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Media Features */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl p-8 shadow-lg border border-neutral-100"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center">
              <Newspaper className="w-6 h-6 text-primary-600" />
            </div>
            <h3 className="text-xl font-bold text-neutral-900">As Featured In</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {trustBuilders.mediaFeatures.map((media, index) => (
              <div 
                key={index} 
                className="p-4 rounded-xl bg-neutral-50 hover:bg-primary-50 transition-colors group cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-bold text-neutral-700 group-hover:text-primary-600 transition-colors">
                    {media.outlet}
                  </span>
                  <ExternalLink className="w-4 h-4 text-neutral-400 group-hover:text-primary-500 transition-colors" />
                </div>
                <span className="text-sm text-neutral-500">{media.type}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Memberships */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-neutral-50 to-primary-50 rounded-2xl p-8"
      >
        <div className="flex items-center gap-3 mb-8 justify-center">
          <Shield className="w-8 h-8 text-primary-600" />
          <h3 className="text-xl font-bold text-neutral-900">Professional Memberships</h3>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {trustBuilders.memberships.map((membership, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-4 text-center shadow-sm hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center mx-auto mb-3">
                <Building2 className="w-5 h-5 text-primary-600" />
              </div>
              <p className="text-sm text-neutral-700 font-medium">{membership}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Client Rating */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-12"
      >
        <div className="inline-flex items-center gap-4 px-8 py-4 bg-white rounded-full shadow-lg">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <div className="text-left">
            <div className="font-bold text-neutral-900">4.9/5 Rating</div>
            <div className="text-sm text-neutral-500">Based on 2,500+ reviews</div>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}

