# Hamza Overseas Pvt Ltd - International Job Placement Consultancy Website

A modern, professional, and fully config-driven website for an international job placement consultancy that connects job seekers with overseas employment opportunities worldwide.

## 🚀 Features

### Sections
- **Hero Section** - Compelling headline with animated counters and trust indicators
- **Countries We Serve** - Interactive grid with 12+ country destinations
- **Services** - 6 comprehensive service offerings with icons
- **Job Categories** - 8 job categories with featured listings and filters
- **Why Choose Us** - Value propositions, certifications, and partner logos
- **Success Stories** - Testimonials carousel with before/after salary comparisons
- **Process/How It Works** - 6-step visual journey
- **Free Assessment Tool** - Multi-step eligibility checker form
- **Resources** - Guides, tools, and upcoming webinars
- **Trust Builders** - Stats dashboard, awards, media features
- **FAQ** - Expandable accordion with category filtering
- **Contact** - Contact form with office locations

### Live Features
- ✅ WhatsApp chat widget with pulse animation
- ✅ Social proof counter ("X people registered today")
- ✅ Jobs ticker with scrolling job opportunities
- ✅ Sticky consultation button (mobile)
- ✅ Exit-intent popup for lead capture
- ✅ Limited slots urgency bar

### Design Features
- 🎨 Professional blue/green color scheme
- 📱 Fully mobile responsive
- ⚡ Smooth animations with Framer Motion
- 🔤 Beautiful typography (Playfair Display, DM Sans, JetBrains Mono)
- 🌙 CSS custom properties for easy theming
- ♿ Accessibility compliant

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (via next/font)

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles & CSS variables
│   ├── layout.js        # Root layout with fonts & metadata
│   └── page.js          # Main page combining all sections
├── components/
│   ├── ui/              # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Section.jsx
│   │   ├── AnimatedCounter.jsx
│   │   └── Icons.jsx
│   ├── layout/          # Layout components
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   ├── sections/        # Page sections
│   │   ├── Hero.jsx
│   │   ├── Countries.jsx
│   │   ├── Services.jsx
│   │   ├── JobCategories.jsx
│   │   ├── WhyChooseUs.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Process.jsx
│   │   ├── Assessment.jsx
│   │   ├── Resources.jsx
│   │   ├── TrustBuilders.jsx
│   │   ├── FAQ.jsx
│   │   └── Contact.jsx
│   └── features/        # Interactive features
│       ├── WhatsAppWidget.jsx
│       ├── SocialProofCounter.jsx
│       ├── JobsTicker.jsx
│       ├── StickyConsultationButton.jsx
│       ├── ExitIntentPopup.jsx
│       └── LimitedSlotsBar.jsx
└── config/
    └── site.config.js   # ⭐ All content is config-driven!
```

## ⚙️ Configuration

All website content is managed through a single configuration file: `src/config/site.config.js`

You can easily update:
- Company information (name, contact, social links)
- Navigation menu items
- Hero section content
- Countries and their details
- Services offered
- Job categories and featured jobs
- Testimonials and success stories
- Process steps
- Assessment form fields
- FAQ questions
- And much more!

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd hamza-overseas

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
npm start
```

## 📝 Customization Guide

### Updating Content

1. Open `src/config/site.config.js`
2. Find the section you want to update
3. Modify the values
4. Save and the changes will reflect immediately

### Adding a New Country

```javascript
// In site.config.js under countries.destinations
{
  id: "newcountry",
  name: "Country Name",
  flag: "🏳️",
  flagCode: "XX",
  salaryRange: "$X,XXX - $XX,XXX",
  currency: "XXX",
  popularJobs: ["Job1", "Job2", "Job3"],
  visaTime: "X-X months",
  description: "Country description",
  featured: false,
  placements: 1000,
}
```

### Adding a New Testimonial

```javascript
// In site.config.js under testimonials.stories
{
  id: "testimonial-xxx",
  name: "Person Name",
  placeholderInitials: "PN",
  role: "Job Title",
  company: "Company",
  location: "City, Country",
  country: "countryid",
  previousRole: "Previous Role",
  previousSalary: "PKR X/month",
  currentSalary: "$XX,XXX/year",
  salaryIncrease: "XXX%",
  quote: "Testimonial quote...",
  featured: true,
  year: 2024,
}
```

### Changing Colors

Update the CSS custom properties in `src/app/globals.css` or the theme configuration in `site.config.js`.

## 📧 Contact

For questions or support, contact the development team.

## 📄 License

© 2025 Hamza Overseas Pvt Ltd. All rights reserved.
