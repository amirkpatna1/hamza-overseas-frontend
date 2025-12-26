'use client';

import { motion } from 'framer-motion';

const variants = {
  default: 'bg-white border border-neutral-200',
  elevated: 'bg-white shadow-lg',
  glass: 'bg-white/10 backdrop-blur-md border border-white/20',
  dark: 'bg-primary-900 text-white border border-primary-700',
  gradient: 'bg-gradient-to-br from-primary-500 to-primary-700 text-white',
  outline: 'bg-transparent border-2 border-primary-500',
};

export default function Card({
  children,
  variant = 'default',
  hover = true,
  className = '',
  padding = 'md',
  onClick,
  ...props
}) {
  const paddingSizes = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  const baseStyles = `
    rounded-xl
    ${variants[variant]}
    ${paddingSizes[padding]}
    ${onClick ? 'cursor-pointer' : ''}
    ${className}
  `;

  return (
    <motion.div
      className={baseStyles}
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      whileHover={hover ? { y: -8, boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.25)' } : {}}
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Specialized Card Variants
export function FeatureCard({ icon: Icon, title, description, features = [], className = '' }) {
  return (
    <Card className={`group ${className}`} hover>
      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {Icon && <Icon className="w-7 h-7 text-white" />}
      </div>
      <h3 className="text-xl font-bold text-neutral-900 mb-3">{title}</h3>
      <p className="text-neutral-600 mb-4 leading-relaxed">{description}</p>
      {features.length > 0 && (
        <ul className="space-y-2">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-neutral-600">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary-500" />
              {feature}
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function StatCard({ value, suffix = '', label, icon: Icon }) {
  return (
    <Card variant="glass" className="text-center text-white" padding="lg">
      {Icon && (
        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <div className="text-4xl md:text-5xl font-bold font-mono mb-2">
        {value}{suffix}
      </div>
      <div className="text-white/80">{label}</div>
    </Card>
  );
}

export function CountryCard({ country, onClick }) {
  return (
    <Card 
      className="group cursor-pointer relative overflow-hidden"
      onClick={onClick}
      padding="lg"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-100 to-transparent rounded-full -translate-y-16 translate-x-16 group-hover:scale-150 transition-transform duration-500" />
      
      <div className="relative">
        <span className="text-5xl mb-4 block">{country.flag}</span>
        <h3 className="text-xl font-bold text-neutral-900 mb-2">{country.name}</h3>
        <div className="text-sm text-neutral-500 mb-4">{country.placements}+ placements</div>
        
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-neutral-500">Salary Range</span>
            <span className="font-semibold text-secondary-600">{country.salaryRange}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-neutral-500">Visa Time</span>
            <span className="font-semibold">{country.visaTime}</span>
          </div>
        </div>
        
        <div className="mt-4 flex flex-wrap gap-1">
          {country.popularJobs.slice(0, 3).map((job, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-primary-50 text-primary-700 text-xs rounded-full"
            >
              {job}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

export function JobCard({ job }) {
  return (
    <Card className="relative" padding="lg">
      {job.urgent && (
        <span className="absolute top-4 right-4 px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full animate-pulse">
          Urgent
        </span>
      )}
      
      <div className="mb-4">
        <h3 className="text-lg font-bold text-neutral-900 mb-1">{job.title}</h3>
        <p className="text-primary-600 font-medium">{job.company}</p>
      </div>
      
      <div className="space-y-2 text-sm mb-4">
        <div className="flex items-center gap-2 text-neutral-600">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {job.location}
        </div>
        <div className="flex items-center gap-2 text-secondary-600 font-semibold">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {job.salary}
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
        <div className="flex gap-2">
          <span className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full">
            {job.type}
          </span>
          <span className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-full">
            {job.experience}
          </span>
        </div>
        <span className="text-xs text-neutral-400">{job.posted}</span>
      </div>
    </Card>
  );
}

export function TestimonialCard({ testimonial }) {
  return (
    <Card className="relative" padding="lg">
      <div className="absolute top-6 right-6 text-6xl text-primary-100 font-serif">"</div>
      
      <div className="relative">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white text-xl font-bold">
            {testimonial.placeholderInitials}
          </div>
          <div>
            <h4 className="font-bold text-neutral-900">{testimonial.name}</h4>
            <p className="text-primary-600 text-sm">{testimonial.role}</p>
            <p className="text-neutral-500 text-sm">{testimonial.company}, {testimonial.location}</p>
          </div>
        </div>
        
        <p className="text-neutral-700 leading-relaxed mb-6 italic">
          "{testimonial.quote}"
        </p>
        
        <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
          <div>
            <span className="text-xs text-neutral-500">Previous: </span>
            <span className="text-sm text-neutral-700">{testimonial.previousRole}</span>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold text-secondary-500">{testimonial.salaryIncrease}</span>
            <span className="text-xs text-neutral-500 block">salary increase</span>
          </div>
        </div>
      </div>
    </Card>
  );
}

