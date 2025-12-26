'use client';

import { motion } from 'framer-motion';
import { siteConfig } from '@/config/site.config';

export default function CountriesTicker() {
  const { countries } = siteConfig;
  
  // Double the destinations for seamless loop
  const allCountries = [...countries.destinations, ...countries.destinations];

  return (
    <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-primary-700 py-4 overflow-hidden">
      <motion.div
        className="flex gap-8 items-center"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ 
          duration: 40, 
          repeat: Infinity, 
          ease: 'linear' 
        }}
      >
        {allCountries.map((country, i) => (
          <div 
            key={i} 
            className="flex items-center gap-3 px-5 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 flex-shrink-0"
          >
            <span className="text-2xl">{country.flag}</span>
            <span className="text-white font-medium whitespace-nowrap">{country.name}</span>
            <span className="text-white/60 text-sm whitespace-nowrap">{country.placements}+ placed</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

