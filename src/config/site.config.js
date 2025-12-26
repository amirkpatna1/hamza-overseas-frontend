// ============================================
// HAMZA OVERSEAS PVT LTD - SITE CONFIGURATION
// ============================================
// This file contains all configurable content for the website.
// Modify values here to update content across the entire site.

export const siteConfig = {
  // ==========================================
  // COMPANY INFORMATION
  // ==========================================
  company: {
    name: "Hamza Overseas Pvt Ltd",
    shortName: "Hamza Overseas",
    tagline: "Your Gateway to Global Opportunities",
    description: "Premier international job placement consultancy connecting skilled professionals with life-changing overseas employment opportunities worldwide.",
    foundedYear: 2008,
    registrationNumber: "CIN: U74999MH2008PTC123456",
    
    // Contact Information
    contact: {
      phone: {
        primary: "+91 98765 43210",
        secondary: "+91 22 4567 8900",
        whatsapp: "+91 98765 43210",
      },
      email: {
        general: "info@hamzaoverseas.com",
        careers: "careers@hamzaoverseas.com",
        support: "support@hamzaoverseas.com",
      },
      address: {
        street: "Office 501, Trade Centre, BKC",
        city: "Mumbai",
        state: "Maharashtra",
        country: "India",
        postalCode: "400051",
        mapUrl: "https://maps.google.com/?q=19.0596,72.8295",
      },
      social: {
        facebook: "https://facebook.com/hamzaoverseas",
        linkedin: "https://linkedin.com/company/hamzaoverseas",
        twitter: "https://twitter.com/hamzaoverseas",
        instagram: "https://instagram.com/hamzaoverseas",
        youtube: "https://youtube.com/@hamzaoverseas",
      },
    },
    
    // Operating Hours
    hours: {
      weekdays: "9:00 AM - 6:00 PM",
      saturday: "10:00 AM - 4:00 PM",
      sunday: "Closed",
      timezone: "IST (Indian Standard Time)",
    },
  },

  // ==========================================
  // NAVIGATION
  // ==========================================
  navigation: {
    mainMenu: [
      { label: "Home", href: "#hero" },
      { label: "Countries", href: "#countries" },
      { label: "Services", href: "#services" },
      { label: "Jobs", href: "#jobs" },
      { label: "Success Stories", href: "#testimonials" },
      { label: "About Us", href: "#why-choose-us" },
      { label: "Contact", href: "#contact" },
    ],
    ctaButton: {
      label: "Free Assessment",
      href: "#assessment",
    },
  },

  // ==========================================
  // HERO SECTION
  // ==========================================
  hero: {
    headline: "Transform Your Career Across Borders",
    subheadline: "Connect with premium employers in Canada, Australia, UK, UAE, Germany & 20+ countries. Your dream job abroad is closer than you think.",
    
    primaryCta: {
      label: "Start Your Journey",
      href: "#assessment",
    },
    secondaryCta: {
      label: "View Open Positions",
      href: "#jobs",
    },
    
    // Animated trust indicators
    stats: [
      { value: 17, suffix: "+", label: "Years Experience", icon: "calendar" },
      { value: 15000, suffix: "+", label: "Successful Placements", icon: "users" },
      { value: 98, suffix: "%", label: "Client Satisfaction", icon: "thumbsUp" },
      { value: 500, suffix: "+", label: "Global Employers", icon: "building" },
    ],
    
    // Background settings
    background: {
      type: "gradient", // "image", "video", or "gradient"
      gradientColors: ["#0f172a", "#1e3a5f", "#0c4a6e"],
      overlayOpacity: 0.7,
    },
    
    // Scrolling announcement
    announcement: {
      enabled: true,
      text: "🎉 New: Now processing visas for Luxembourg & Malta! Limited slots available for Q1 2025.",
      link: "#countries",
    },
  },

  // ==========================================
  // COUNTRIES WE SERVE
  // ==========================================
  countries: {
    sectionTitle: "Countries We Serve",
    sectionSubtitle: "Explore life-changing opportunities across the globe. We've placed thousands of professionals in these top destinations.",
    
    destinations: [
      {
        id: "canada",
        name: "Canada",
        flag: "🇨🇦",
        flagCode: "CA",
        salaryRange: "$50,000 - $120,000",
        currency: "CAD",
        popularJobs: ["Healthcare", "IT", "Engineering", "Skilled Trades"],
        visaTime: "4-8 months",
        description: "World-class healthcare, multicultural society, and excellent work-life balance.",
        featured: true,
        placements: 3500,
      },
      {
        id: "australia",
        name: "Australia",
        flag: "🇦🇺",
        flagCode: "AU",
        salaryRange: "$55,000 - $130,000",
        currency: "AUD",
        popularJobs: ["Healthcare", "Mining", "IT", "Hospitality"],
        visaTime: "3-6 months",
        description: "High quality of life, stunning nature, and robust job market.",
        featured: true,
        placements: 2800,
      },
      {
        id: "uk",
        name: "United Kingdom",
        flag: "🇬🇧",
        flagCode: "GB",
        salaryRange: "£30,000 - £85,000",
        currency: "GBP",
        popularJobs: ["Healthcare", "Finance", "IT", "Education"],
        visaTime: "2-4 months",
        description: "Historic culture, global business hub, and excellent career progression.",
        featured: true,
        placements: 2200,
      },
      {
        id: "uae",
        name: "United Arab Emirates",
        flag: "🇦🇪",
        flagCode: "AE",
        salaryRange: "AED 8,000 - 45,000/mo",
        currency: "AED",
        popularJobs: ["Construction", "Hospitality", "Finance", "IT"],
        visaTime: "2-4 weeks",
        description: "Tax-free income, luxury lifestyle, and rapid career growth.",
        featured: true,
        placements: 4500,
      },
      {
        id: "germany",
        name: "Germany",
        flag: "🇩🇪",
        flagCode: "DE",
        salaryRange: "€40,000 - €95,000",
        currency: "EUR",
        popularJobs: ["Engineering", "IT", "Healthcare", "Manufacturing"],
        visaTime: "3-5 months",
        description: "Europe's economic powerhouse with excellent social benefits.",
        featured: true,
        placements: 1800,
      },
      {
        id: "singapore",
        name: "Singapore",
        flag: "🇸🇬",
        flagCode: "SG",
        salaryRange: "S$45,000 - S$150,000",
        currency: "SGD",
        popularJobs: ["Finance", "IT", "Healthcare", "Logistics"],
        visaTime: "2-6 weeks",
        description: "Asia's financial hub with world-class infrastructure.",
        featured: false,
        placements: 1200,
      },
      {
        id: "newzealand",
        name: "New Zealand",
        flag: "🇳🇿",
        flagCode: "NZ",
        salaryRange: "NZ$50,000 - NZ$100,000",
        currency: "NZD",
        popularJobs: ["Healthcare", "Agriculture", "IT", "Construction"],
        visaTime: "4-8 months",
        description: "Breathtaking landscapes and excellent work-life balance.",
        featured: false,
        placements: 900,
      },
      {
        id: "qatar",
        name: "Qatar",
        flag: "🇶🇦",
        flagCode: "QA",
        salaryRange: "QAR 8,000 - 40,000/mo",
        currency: "QAR",
        popularJobs: ["Construction", "Oil & Gas", "Hospitality", "Healthcare"],
        visaTime: "2-4 weeks",
        description: "Rapid development, tax-free salaries, and modern infrastructure.",
        featured: false,
        placements: 2100,
      },
      {
        id: "saudiarabia",
        name: "Saudi Arabia",
        flag: "🇸🇦",
        flagCode: "SA",
        salaryRange: "SAR 6,000 - 35,000/mo",
        currency: "SAR",
        popularJobs: ["Healthcare", "Engineering", "IT", "Education"],
        visaTime: "3-6 weeks",
        description: "Vision 2030 creating massive opportunities across sectors.",
        featured: false,
        placements: 3200,
      },
      {
        id: "ireland",
        name: "Ireland",
        flag: "🇮🇪",
        flagCode: "IE",
        salaryRange: "€35,000 - €90,000",
        currency: "EUR",
        popularJobs: ["IT", "Pharmaceuticals", "Finance", "Healthcare"],
        visaTime: "3-5 months",
        description: "Tech hub of Europe with friendly culture and growing economy.",
        featured: false,
        placements: 750,
      },
      {
        id: "malaysia",
        name: "Malaysia",
        flag: "🇲🇾",
        flagCode: "MY",
        salaryRange: "MYR 5,000 - 25,000/mo",
        currency: "MYR",
        popularJobs: ["IT", "Manufacturing", "Healthcare", "Education"],
        visaTime: "2-4 weeks",
        description: "Affordable living with diverse culture and growing tech scene.",
        featured: false,
        placements: 650,
      },
      {
        id: "oman",
        name: "Oman",
        flag: "🇴🇲",
        flagCode: "OM",
        salaryRange: "OMR 400 - 3,000/mo",
        currency: "OMR",
        popularJobs: ["Oil & Gas", "Healthcare", "Hospitality", "Construction"],
        visaTime: "2-4 weeks",
        description: "Growing economy with excellent expat benefits.",
        featured: false,
        placements: 1400,
      },
    ],
  },

  // ==========================================
  // SERVICES
  // ==========================================
  services: {
    sectionTitle: "Our Services",
    sectionSubtitle: "End-to-end support for your international career journey. From resume optimization to post-landing assistance, we've got you covered.",
    
    items: [
      {
        id: "job-matching",
        title: "Job Matching & Placement",
        description: "AI-powered matching with our network of 500+ verified international employers. We connect you with opportunities that align with your skills, experience, and career goals.",
        icon: "briefcase",
        features: ["Personalized job recommendations", "Direct employer connections", "Salary negotiation support"],
      },
      {
        id: "resume-optimization",
        title: "Resume & CV Optimization",
        description: "Transform your resume to meet international standards. Our experts craft ATS-optimized CVs tailored for specific countries and industries.",
        icon: "fileText",
        features: ["Country-specific formatting", "ATS optimization", "LinkedIn profile enhancement"],
      },
      {
        id: "interview-prep",
        title: "Interview Preparation",
        description: "Master international interviews with mock sessions, cultural coaching, and industry-specific preparation from experienced mentors.",
        icon: "video",
        features: ["Mock video interviews", "Cultural etiquette training", "Technical assessment prep"],
      },
      {
        id: "visa-assistance",
        title: "Visa Assistance & Documentation",
        description: "Navigate complex visa processes with our expert team. We handle documentation, applications, and follow-ups for a stress-free experience.",
        icon: "stamp",
        features: ["Complete documentation support", "Application tracking", "Embassy interview preparation"],
      },
      {
        id: "pre-departure",
        title: "Pre-Departure Orientation",
        description: "Comprehensive briefings on your destination country—culture, laws, banking, housing, and everything you need to hit the ground running.",
        icon: "compass",
        features: ["Cultural orientation", "Financial planning", "Housing guidance"],
      },
      {
        id: "post-landing",
        title: "Post-Landing Support",
        description: "Our support doesn't end at the airport. Get assistance with settling in, understanding local systems, and building your new life abroad.",
        icon: "home",
        features: ["Airport pickup coordination", "Local orientation", "Emergency support line"],
      },
    ],
  },

  // ==========================================
  // JOB CATEGORIES
  // ==========================================
  jobCategories: {
    sectionTitle: "Explore Job Categories",
    sectionSubtitle: "Find opportunities in your field across multiple countries. We specialize in placing professionals across these high-demand sectors.",
    
    categories: [
      {
        id: "healthcare",
        name: "Healthcare",
        icon: "heart",
        openings: 342,
        roles: ["Nurses", "Doctors", "Medical Technicians", "Pharmacists", "Caregivers"],
        avgSalary: "$55,000 - $150,000",
        growth: "+24%",
      },
      {
        id: "it",
        name: "Information Technology",
        icon: "code",
        openings: 518,
        roles: ["Software Engineers", "Data Scientists", "DevOps", "Cybersecurity", "Cloud Architects"],
        avgSalary: "$70,000 - $180,000",
        growth: "+32%",
      },
      {
        id: "engineering",
        name: "Engineering",
        icon: "cog",
        openings: 287,
        roles: ["Civil Engineers", "Mechanical Engineers", "Electrical Engineers", "Project Managers"],
        avgSalary: "$60,000 - $140,000",
        growth: "+18%",
      },
      {
        id: "hospitality",
        name: "Hospitality & Tourism",
        icon: "utensils",
        openings: 423,
        roles: ["Hotel Managers", "Chefs", "Restaurant Staff", "Tour Guides", "Event Planners"],
        avgSalary: "$30,000 - $80,000",
        growth: "+28%",
      },
      {
        id: "construction",
        name: "Construction & Trades",
        icon: "hardHat",
        openings: 356,
        roles: ["Electricians", "Plumbers", "Welders", "Heavy Equipment Operators", "Supervisors"],
        avgSalary: "$40,000 - $100,000",
        growth: "+22%",
      },
      {
        id: "finance",
        name: "Finance & Accounting",
        icon: "calculator",
        openings: 198,
        roles: ["Accountants", "Financial Analysts", "Auditors", "Investment Bankers", "CFOs"],
        avgSalary: "$55,000 - $200,000",
        growth: "+15%",
      },
      {
        id: "education",
        name: "Education & Training",
        icon: "graduationCap",
        openings: 156,
        roles: ["Teachers", "Professors", "Trainers", "Educational Consultants", "Administrators"],
        avgSalary: "$35,000 - $90,000",
        growth: "+12%",
      },
      {
        id: "manufacturing",
        name: "Manufacturing",
        icon: "factory",
        openings: 234,
        roles: ["Production Managers", "Quality Controllers", "Technicians", "Supply Chain Managers"],
        avgSalary: "$40,000 - $110,000",
        growth: "+16%",
      },
    ],
    
    // Featured job listings
    featuredJobs: [
      {
        id: "job-001",
        title: "Registered Nurse",
        company: "St. Mary's Hospital",
        location: "Toronto, Canada",
        country: "canada",
        salary: "$72,000 - $95,000",
        type: "Full-time",
        experience: "2-5 years",
        posted: "2 days ago",
        urgent: true,
      },
      {
        id: "job-002",
        title: "Senior Software Engineer",
        company: "Tech Solutions Ltd",
        location: "London, UK",
        country: "uk",
        salary: "£65,000 - £85,000",
        type: "Full-time",
        experience: "5+ years",
        posted: "1 day ago",
        urgent: false,
      },
      {
        id: "job-003",
        title: "Project Manager - Construction",
        company: "Emirates Construction",
        location: "Dubai, UAE",
        country: "uae",
        salary: "AED 25,000 - 35,000/mo",
        type: "Full-time",
        experience: "7+ years",
        posted: "3 days ago",
        urgent: true,
      },
      {
        id: "job-004",
        title: "Executive Chef",
        company: "Marriott International",
        location: "Singapore",
        country: "singapore",
        salary: "S$8,000 - S$12,000/mo",
        type: "Full-time",
        experience: "10+ years",
        posted: "5 days ago",
        urgent: false,
      },
      {
        id: "job-005",
        title: "Mechanical Engineer",
        company: "Siemens AG",
        location: "Munich, Germany",
        country: "germany",
        salary: "€65,000 - €85,000",
        type: "Full-time",
        experience: "3-7 years",
        posted: "1 day ago",
        urgent: true,
      },
      {
        id: "job-006",
        title: "Financial Analyst",
        company: "ANZ Bank",
        location: "Sydney, Australia",
        country: "australia",
        salary: "A$85,000 - A$110,000",
        type: "Full-time",
        experience: "4+ years",
        posted: "4 days ago",
        urgent: false,
      },
    ],
  },

  // ==========================================
  // WHY CHOOSE US
  // ==========================================
  whyChooseUs: {
    sectionTitle: "Why Choose Hamza Overseas?",
    sectionSubtitle: "We're not just a recruitment agency—we're your partners in building a successful international career.",
    
    valueProps: [
      {
        title: "17+ Years of Excellence",
        description: "Since 2008, we've been the trusted choice for professionals seeking overseas opportunities. Our experience means fewer hurdles and faster placements for you.",
        icon: "award",
      },
      {
        title: "500+ Global Employer Network",
        description: "Direct relationships with verified employers across 25+ countries. No middlemen, no delays—just genuine opportunities.",
        icon: "globe",
      },
      {
        title: "98% Success Rate",
        description: "Our rigorous screening and preparation process ensures the highest placement success rate in the industry.",
        icon: "trendingUp",
      },
      {
        title: "End-to-End Support",
        description: "From your first consultation to your first day at work abroad—and beyond. We're with you every step of the way.",
        icon: "handshake",
      },
      {
        title: "Transparent Pricing",
        description: "No hidden fees, no surprises. Our fee structure is clear, competitive, and often includes a 'no placement, no fee' guarantee.",
        icon: "shield",
      },
      {
        title: "24/7 Candidate Support",
        description: "Questions at 2 AM? Visa concerns on a weekend? Our support team is available around the clock via WhatsApp and phone.",
        icon: "headphones",
      },
    ],
    
    certifications: [
      { name: "ISO 9001:2015 Certified", logo: "iso" },
      { name: "Ministry of External Affairs Approved", logo: "mea" },
      { name: "IATA Approved", logo: "iata" },
      { name: "ILO Partner", logo: "ilo" },
    ],
    
    partners: [
      { name: "Recruit Holdings", country: "Japan" },
      { name: "Hays Recruitment", country: "UK" },
      { name: "Adecco Group", country: "Switzerland" },
      { name: "ManpowerGroup", country: "USA" },
      { name: "Randstad", country: "Netherlands" },
    ],
  },

  // ==========================================
  // SUCCESS STORIES / TESTIMONIALS
  // ==========================================
  testimonials: {
    sectionTitle: "Success Stories",
    sectionSubtitle: "Real people, real transformations. Hear from professionals who achieved their international career dreams with our help.",
    
    stories: [
      {
        id: "testimonial-001",
        name: "Rahul Sharma",
        photo: "/testimonials/rahul.jpg",
        placeholderInitials: "RS",
        role: "Senior Software Engineer",
        company: "Google",
        location: "Toronto, Canada",
        country: "canada",
        previousRole: "Software Developer in Bangalore",
        previousSalary: "₹12,00,000/year",
        currentSalary: "CAD 145,000/year",
        salaryIncrease: "780%",
        quote: "Hamza Overseas didn't just find me a job—they found me a new life. The team guided me through every step, from resume building to my first day at Google. I couldn't have done this alone.",
        videoUrl: null,
        featured: true,
        year: 2023,
      },
      {
        id: "testimonial-002",
        name: "Priya Patel",
        photo: "/testimonials/priya.jpg",
        placeholderInitials: "PP",
        role: "Registered Nurse",
        company: "NHS",
        location: "London, UK",
        country: "uk",
        previousRole: "Staff Nurse in Mumbai",
        previousSalary: "₹4,50,000/year",
        currentSalary: "£38,000/year",
        salaryIncrease: "520%",
        quote: "The visa process for UK healthcare workers is complex, but Hamza Overseas made it seamless. From IELTS preparation to CBT exam guidance, they were there at every turn.",
        videoUrl: null,
        featured: true,
        year: 2024,
      },
      {
        id: "testimonial-003",
        name: "Arjun Singh",
        photo: "/testimonials/arjun.jpg",
        placeholderInitials: "AS",
        role: "Construction Project Manager",
        company: "Emaar Properties",
        location: "Dubai, UAE",
        country: "uae",
        previousRole: "Site Engineer in Delhi",
        previousSalary: "₹8,00,000/year",
        currentSalary: "AED 30,000/month",
        salaryIncrease: "600%",
        quote: "Within 3 weeks of registration, I had three interview calls. Hamza Overseas has the best connections in the Gulf. My family's life has transformed completely.",
        videoUrl: null,
        featured: true,
        year: 2023,
      },
      {
        id: "testimonial-004",
        name: "Sneha Reddy",
        photo: "/testimonials/sneha.jpg",
        placeholderInitials: "SR",
        role: "Data Scientist",
        company: "Atlassian",
        location: "Sydney, Australia",
        country: "australia",
        previousRole: "Data Analyst in Hyderabad",
        previousSalary: "₹15,00,000/year",
        currentSalary: "AUD 165,000/year",
        salaryIncrease: "450%",
        quote: "The pre-departure orientation was invaluable. I knew exactly what to expect when I landed in Sydney. The post-landing support helped me settle in quickly.",
        videoUrl: null,
        featured: false,
        year: 2024,
      },
      {
        id: "testimonial-005",
        name: "Vikram Kumar",
        photo: "/testimonials/vikram.jpg",
        placeholderInitials: "VK",
        role: "Mechanical Engineer",
        company: "BMW Group",
        location: "Munich, Germany",
        country: "germany",
        previousRole: "Design Engineer in Pune",
        previousSalary: "₹9,00,000/year",
        currentSalary: "€72,000/year",
        salaryIncrease: "520%",
        quote: "Learning German was challenging, but Hamza Overseas connected me with language resources and found me a position where English was the primary working language.",
        videoUrl: null,
        featured: false,
        year: 2023,
      },
      {
        id: "testimonial-006",
        name: "Meera Nair",
        photo: "/testimonials/meera.jpg",
        placeholderInitials: "MN",
        role: "Executive Chef",
        company: "Hilton Hotels",
        location: "Singapore",
        country: "singapore",
        previousRole: "Sous Chef in Chennai",
        previousSalary: "₹6,00,000/year",
        currentSalary: "SGD 8,500/month",
        salaryIncrease: "680%",
        quote: "As a woman in hospitality, I had concerns about working abroad. Hamza Overseas found me a reputable employer and ensured my safety and comfort throughout.",
        videoUrl: null,
        featured: false,
        year: 2024,
      },
    ],
    
    // Statistics
    successStats: {
      totalPlacements: 15000,
      averageSalaryIncrease: "450%",
      returnClients: "35%",
      countriesPlaced: 25,
    },
  },

  // ==========================================
  // PROCESS / HOW IT WORKS
  // ==========================================
  process: {
    sectionTitle: "How It Works",
    sectionSubtitle: "Your journey to international employment in 6 simple steps. We handle the complexity so you can focus on your career.",
    
    steps: [
      {
        number: 1,
        title: "Free Registration",
        description: "Create your profile in minutes. Upload your resume, specify your preferences, and let us know your dream destinations.",
        icon: "userPlus",
        duration: "5 minutes",
      },
      {
        number: 2,
        title: "Profile Assessment",
        description: "Our experts evaluate your qualifications, experience, and eligibility for various countries. You'll receive a detailed assessment report.",
        icon: "clipboardCheck",
        duration: "24-48 hours",
      },
      {
        number: 3,
        title: "Job Matching",
        description: "Based on your profile, we match you with suitable opportunities from our network of 500+ employers. You choose where to apply.",
        icon: "search",
        duration: "1-2 weeks",
      },
      {
        number: 4,
        title: "Interview & Selection",
        description: "We prepare you for interviews, coordinate with employers, and support you through the selection process until you receive your offer letter.",
        icon: "video",
        duration: "2-4 weeks",
      },
      {
        number: 5,
        title: "Visa Processing",
        description: "Our visa experts handle documentation, applications, and follow-ups. We keep you updated at every stage until your visa is approved.",
        icon: "stamp",
        duration: "2-8 weeks",
      },
      {
        number: 6,
        title: "Pre-Departure & Arrival",
        description: "Attend our comprehensive orientation, pack your bags, and embark on your new adventure. Our support continues after you land.",
        icon: "plane",
        duration: "Ongoing support",
      },
    ],
  },

  // ==========================================
  // ASSESSMENT TOOL
  // ==========================================
  assessment: {
    sectionTitle: "Free Eligibility Assessment",
    sectionSubtitle: "Find out which countries and opportunities match your profile. Takes just 3 minutes!",
    
    benefits: [
      "Instant preliminary eligibility report",
      "Personalized country recommendations",
      "Estimated salary ranges for your profile",
      "Free consultation call booking",
    ],
    
    // Form fields configuration
    fields: {
      personal: [
        { name: "fullName", label: "Full Name", type: "text", required: true },
        { name: "email", label: "Email Address", type: "email", required: true },
        { name: "phone", label: "Phone (WhatsApp)", type: "tel", required: true },
        { name: "age", label: "Age", type: "select", options: ["18-25", "26-35", "36-45", "46-55", "55+"], required: true },
      ],
      education: [
        { 
          name: "highestEducation", 
          label: "Highest Education", 
          type: "select", 
          options: ["High School", "Diploma", "Bachelor's Degree", "Master's Degree", "PhD", "Professional Certification"],
          required: true 
        },
        { name: "fieldOfStudy", label: "Field of Study", type: "text", required: true },
      ],
      experience: [
        { 
          name: "yearsOfExperience", 
          label: "Years of Experience", 
          type: "select", 
          options: ["Fresher (0-1)", "1-3 years", "3-5 years", "5-10 years", "10+ years"],
          required: true 
        },
        { name: "currentRole", label: "Current Job Title", type: "text", required: true },
        { 
          name: "industry", 
          label: "Industry", 
          type: "select", 
          options: ["Healthcare", "IT & Software", "Engineering", "Finance", "Hospitality", "Construction", "Education", "Manufacturing", "Other"],
          required: true 
        },
      ],
      preferences: [
        { 
          name: "preferredCountries", 
          label: "Preferred Countries (Select up to 3)", 
          type: "multiselect", 
          options: ["Canada", "Australia", "UK", "UAE", "Germany", "Singapore", "New Zealand", "Qatar", "Saudi Arabia"],
          required: true,
          maxSelections: 3 
        },
        { 
          name: "timeline", 
          label: "When do you want to relocate?", 
          type: "select", 
          options: ["ASAP", "Within 3 months", "Within 6 months", "Within 1 year", "Just exploring"],
          required: true 
        },
      ],
      language: [
        { 
          name: "englishLevel", 
          label: "English Proficiency", 
          type: "select", 
          options: ["Basic", "Intermediate", "Fluent", "Native", "IELTS 6+", "IELTS 7+"],
          required: true 
        },
        { name: "otherLanguages", label: "Other Languages", type: "text", required: false },
      ],
    },
    
    successMessage: {
      title: "Assessment Submitted!",
      description: "Thank you for your submission. Our team will analyze your profile and contact you within 24 hours with your personalized eligibility report.",
    },
  },

  // ==========================================
  // RESOURCES SECTION
  // ==========================================
  resources: {
    sectionTitle: "Resources & Guides",
    sectionSubtitle: "Prepare for your international career with our comprehensive guides, tools, and expert insights.",
    
    guides: [
      {
        id: "guide-001",
        title: "The Ultimate Guide to Working in Canada",
        description: "Everything you need to know about Canadian work permits, Express Entry, and settling in.",
        type: "PDF Guide",
        pages: 45,
        downloadUrl: "/resources/canada-guide.pdf",
        thumbnail: "/resources/thumbnails/canada.jpg",
        category: "Country Guides",
        featured: true,
      },
      {
        id: "guide-002",
        title: "IELTS Preparation Masterclass",
        description: "Score 7+ with our proven strategies. Includes practice tests and sample answers.",
        type: "PDF Guide",
        pages: 60,
        downloadUrl: "/resources/ielts-guide.pdf",
        thumbnail: "/resources/thumbnails/ielts.jpg",
        category: "Exam Prep",
        featured: true,
      },
      {
        id: "guide-003",
        title: "Salary Comparison: Gulf vs Western Countries",
        description: "Detailed breakdown of salaries, taxes, and cost of living across popular destinations.",
        type: "PDF Guide",
        pages: 25,
        downloadUrl: "/resources/salary-comparison.pdf",
        thumbnail: "/resources/thumbnails/salary.jpg",
        category: "Research",
        featured: false,
      },
      {
        id: "guide-004",
        title: "International Resume Templates",
        description: "ATS-optimized resume templates for different countries and industries.",
        type: "Template Pack",
        pages: 15,
        downloadUrl: "/resources/resume-templates.zip",
        thumbnail: "/resources/thumbnails/resume.jpg",
        category: "Tools",
        featured: true,
      },
    ],
    
    tools: [
      {
        id: "tool-001",
        title: "Cost of Living Calculator",
        description: "Compare living costs between your current city and your dream destination.",
        icon: "calculator",
        href: "#cost-calculator",
      },
      {
        id: "tool-002",
        title: "Salary Conversion Tool",
        description: "Convert salaries between currencies and adjust for purchasing power.",
        icon: "dollarSign",
        href: "#salary-converter",
      },
      {
        id: "tool-003",
        title: "Visa Eligibility Checker",
        description: "Quick check if you meet basic requirements for various visa types.",
        icon: "checkCircle",
        href: "#visa-checker",
      },
    ],
    
    // Upcoming webinars
    webinars: [
      {
        id: "webinar-001",
        title: "How to Get a Healthcare Job in Canada in 2025",
        date: "January 15, 2025",
        time: "7:00 PM IST",
        speaker: "Dr. Sarah Mitchell, Healthcare Recruitment Specialist",
        registrationUrl: "#webinar-register",
        spotsLeft: 45,
      },
      {
        id: "webinar-002",
        title: "Express Entry Draw Updates & Strategy Session",
        date: "January 22, 2025",
        time: "6:00 PM IST",
        speaker: "Rajesh Verma, Immigration Consultant",
        registrationUrl: "#webinar-register",
        spotsLeft: 23,
      },
    ],
  },

  // ==========================================
  // TRUST BUILDERS
  // ==========================================
  trustBuilders: {
    sectionTitle: "Trusted by Thousands",
    sectionSubtitle: "Our track record speaks for itself. See why professionals and employers alike choose Hamza Overseas.",
    
    stats: [
      { label: "Candidates Placed", value: 15000, suffix: "+" },
      { label: "Partner Employers", value: 500, suffix: "+" },
      { label: "Countries Covered", value: 25, suffix: "" },
      { label: "Years in Business", value: 17, suffix: "+" },
      { label: "Client Satisfaction", value: 98, suffix: "%" },
      { label: "Success Rate", value: 94, suffix: "%" },
    ],
    
    awards: [
      { name: "Best Overseas Recruitment Agency 2024", organization: "India HR Awards" },
      { name: "Excellence in Ethical Recruitment", organization: "ILO Fair Recruitment Initiative" },
      { name: "Top 10 Immigration Consultants", organization: "Ministry of External Affairs" },
      { name: "Customer Service Excellence", organization: "India Customer Association" },
    ],
    
    mediaFeatures: [
      { outlet: "Times of India", type: "Featured Article" },
      { outlet: "NDTV", type: "Interview" },
      { outlet: "Economic Times", type: "Cover Story" },
      { outlet: "Business Standard", type: "Industry Report" },
    ],
    
    memberships: [
      "Ministry of External Affairs (MEA) Registered",
      "International Labour Organization (ILO) Partner",
      "Federation of Indian Export Organisations (FIEO)",
      "Associated Chambers of Commerce of India (ASSOCHAM)",
    ],
  },

  // ==========================================
  // FAQ SECTION
  // ==========================================
  faq: {
    sectionTitle: "Frequently Asked Questions",
    sectionSubtitle: "Got questions? We've got answers. Can't find what you're looking for? Chat with us or call our support team.",
    
    questions: [
      {
        id: "faq-001",
        question: "How much do your services cost?",
        answer: "Our fee structure varies based on the destination country and service package. We offer a free initial consultation and assessment. Our packages typically range from ₹50,000 to ₹3,00,000, with many including a 'no placement, no fee' guarantee. Contact us for a personalized quote.",
        category: "Pricing",
      },
      {
        id: "faq-002",
        question: "How long does the entire process take?",
        answer: "The timeline varies by country and visa type. On average: Gulf countries (2-6 weeks), Canada/Australia (4-8 months), UK (2-4 months), Europe (3-6 months). After registration, you'll receive a detailed timeline specific to your case.",
        category: "Process",
      },
      {
        id: "faq-003",
        question: "What is your success rate?",
        answer: "We have a 94% success rate for candidates who complete our full program. This high rate is because we carefully assess eligibility before accepting candidates and provide comprehensive preparation at every stage.",
        category: "Success Rate",
      },
      {
        id: "faq-004",
        question: "Do I need IELTS to work abroad?",
        answer: "It depends on the country and profession. IELTS is required for Canada, Australia, and UK in most cases. Gulf countries often don't require IELTS. We offer IELTS preparation support and can advise on language requirements for your specific case.",
        category: "Requirements",
      },
      {
        id: "faq-005",
        question: "Can you help with family visas?",
        answer: "Yes! Many of our placements include family visa support. Once your work visa is approved, we can guide you through the dependent visa process for your spouse and children.",
        category: "Visa",
      },
      {
        id: "faq-006",
        question: "What if I don't get a job?",
        answer: "We offer a 'No Placement, No Fee' guarantee on select packages. If we're unable to place you within the agreed timeframe, you'll receive a full refund of placement fees (visa processing fees may be non-refundable based on government policies).",
        category: "Guarantee",
      },
      {
        id: "faq-007",
        question: "Are the jobs genuine? How do you verify employers?",
        answer: "Absolutely. We have a rigorous employer verification process. All employers in our network are verified through government registrations, site visits (where possible), and reference checks. We've been in business for 17+ years—our reputation depends on genuine placements.",
        category: "Trust",
      },
      {
        id: "faq-008",
        question: "Do you provide accommodation?",
        answer: "Many of our employer partners, especially in Gulf countries, provide accommodation or housing allowances. For other destinations, we provide pre-departure guidance on finding housing and can connect you with our network of candidates already in the destination country.",
        category: "Support",
      },
      {
        id: "faq-009",
        question: "I'm a fresher with no experience. Can you help?",
        answer: "Yes, we have opportunities for freshers, particularly in Gulf countries for roles in hospitality, retail, and entry-level IT. We also have graduate trainee programs with select employers. Book a consultation to discuss your options.",
        category: "Eligibility",
      },
      {
        id: "faq-010",
        question: "What documents do I need?",
        answer: "Basic requirements include: valid passport, educational certificates, experience letters, updated CV, passport photos, and IELTS score (if applicable). Specific requirements vary by country and profession. After registration, we provide a personalized document checklist.",
        category: "Documents",
      },
    ],
  },

  // ==========================================
  // CONTACT SECTION
  // ==========================================
  contactSection: {
    sectionTitle: "Get in Touch",
    sectionSubtitle: "Ready to take the first step? Our team is here to answer your questions and guide you toward your international career.",
    
    formFields: [
      { name: "name", label: "Full Name", type: "text", required: true },
      { name: "email", label: "Email Address", type: "email", required: true },
      { name: "phone", label: "Phone Number", type: "tel", required: true },
      { name: "country", label: "Preferred Country", type: "select", options: ["Canada", "Australia", "UK", "UAE", "Germany", "Singapore", "Other"], required: true },
      { name: "message", label: "Your Message", type: "textarea", required: true },
    ],
    
    offices: [
      {
        city: "Mumbai (Head Office)",
        address: "Office 501, Trade Centre, BKC, Bandra Kurla Complex",
        phone: "+91 22 4567 8900",
        email: "mumbai@hamzaoverseas.com",
        hours: "Mon-Sat: 9 AM - 6 PM",
      },
      {
        city: "Delhi",
        address: "Floor 12, Connaught Place Tower, New Delhi",
        phone: "+91 11 4567 8901",
        email: "delhi@hamzaoverseas.com",
        hours: "Mon-Sat: 9 AM - 6 PM",
      },
      {
        city: "Bangalore",
        address: "Level 5, MG Road Business Hub, MG Road",
        phone: "+91 80 4567 8902",
        email: "bangalore@hamzaoverseas.com",
        hours: "Mon-Sat: 9 AM - 6 PM",
      },
    ],
  },

  // ==========================================
  // FOOTER
  // ==========================================
  footer: {
    description: "Your trusted partner for international career opportunities. Connecting skilled professionals with global employers since 2008.",
    
    quickLinks: [
      { label: "About Us", href: "#why-choose-us" },
      { label: "Services", href: "#services" },
      { label: "Countries", href: "#countries" },
      { label: "Jobs", href: "#jobs" },
      { label: "Success Stories", href: "#testimonials" },
      { label: "Contact", href: "#contact" },
    ],
    
    legalLinks: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Refund Policy", href: "/refund" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
    
    copyright: "© 2025 Hamza Overseas Pvt Ltd. All rights reserved.",
    tagline: "Registered with Ministry of External Affairs, Government of India. Registration No: B-0123/MUM/PER/1000+/2008",
  },

  // ==========================================
  // POPUPS & MODALS
  // ==========================================
  popups: {
    exitIntent: {
      enabled: true,
      title: "Wait! Don't Miss Your Opportunity",
      description: "Get your FREE eligibility assessment and discover which countries match your profile.",
      ctaLabel: "Get Free Assessment",
      image: "/popups/exit-intent.jpg",
    },
    
    timedPopup: {
      enabled: true,
      delay: 30000, // 30 seconds
      title: "Free Download: Working Abroad Guide 2025",
      description: "Get our comprehensive 50-page guide covering visa processes, salary comparisons, and insider tips for 10+ countries.",
      ctaLabel: "Download Now",
      emailCapture: true,
    },
    
    limitedSlots: {
      enabled: true,
      message: "⚠️ Only 12 slots remaining for January 2025 processing",
    },
  },

  // ==========================================
  // LIVE FEATURES
  // ==========================================
  liveFeatures: {
    whatsappWidget: {
      enabled: true,
      number: "+919876543210",
      message: "Hi! I'm interested in overseas job opportunities. Can you help?",
      position: "bottom-right",
    },
    
    socialProofCounter: {
      enabled: true,
      todayRegistrations: 47,
      message: "{count} people registered today",
    },
    
    jobsTicker: {
      enabled: true,
      messages: [
        "🔥 New: 15 Nursing positions in Canada - Apply Now",
        "💼 Hot: Software Engineers needed in Germany - €70K+",
        "🏗️ Urgent: Construction Supervisors for Qatar - Fast Processing",
        "⭐ Featured: Hotel Staff for UAE - Free Accommodation",
      ],
    },
    
    upcomingEvents: [
      {
        title: "Free Career Counseling Session",
        date: "Every Saturday",
        time: "11:00 AM - 2:00 PM",
        location: "Mumbai Office",
      },
      {
        title: "Canada Immigration Seminar",
        date: "January 18, 2025",
        time: "6:00 PM",
        location: "Online Webinar",
      },
    ],
  },

  // ==========================================
  // SEO & META
  // ==========================================
  seo: {
    title: "Hamza Overseas Pvt Ltd | International Job Placement Consultancy",
    description: "Premier international job placement consultancy connecting skilled professionals with life-changing overseas employment opportunities in Canada, Australia, UK, UAE, Germany & 20+ countries.",
    keywords: "overseas jobs, international recruitment, work abroad, Canada jobs, UAE jobs, Australia migration, visa assistance, job placement agency India",
    ogImage: "/og-image.jpg",
    twitterHandle: "@hamzaoverseas",
  },

  // ==========================================
  // THEME CONFIGURATION
  // ==========================================
  theme: {
    colors: {
      primary: {
        50: "#e6f4f9",
        100: "#cce9f3",
        200: "#99d3e7",
        300: "#66bcdb",
        400: "#33a6cf",
        500: "#0090c3", // Main primary
        600: "#00739c",
        700: "#005675",
        800: "#003a4e",
        900: "#001d27",
      },
      secondary: {
        50: "#e8f5e9",
        100: "#c8e6c9",
        200: "#a5d6a7",
        300: "#81c784",
        400: "#66bb6a",
        500: "#4caf50", // Main secondary (growth green)
        600: "#43a047",
        700: "#388e3c",
        800: "#2e7d32",
        900: "#1b5e20",
      },
      accent: {
        gold: "#f59e0b",
        coral: "#f97316",
        purple: "#8b5cf6",
      },
      neutral: {
        50: "#fafafa",
        100: "#f5f5f5",
        200: "#e5e5e5",
        300: "#d4d4d4",
        400: "#a3a3a3",
        500: "#737373",
        600: "#525252",
        700: "#404040",
        800: "#262626",
        900: "#171717",
      },
    },
    
    fonts: {
      heading: "Playfair Display",
      body: "DM Sans",
      accent: "JetBrains Mono",
    },
    
    borderRadius: {
      sm: "0.375rem",
      md: "0.5rem",
      lg: "0.75rem",
      xl: "1rem",
      full: "9999px",
    },
  },
};

export default siteConfig;
