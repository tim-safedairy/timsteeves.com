# timsteeves.com — Personal Portfolio Website Plan

## Overview

Build a custom React-based personal portfolio/resume website for **Tim Steeves**, inspired by the topic areas and layout of [krutikparikh.ca](https://www.krutikparikh.ca/), using the **Tailus UI design system** (from the [Tailus-UI/astro-theme](https://github.com/Tailus-UI/astro-theme) repo) for styling, components, and visual identity.

> **Key architectural decision:** The user wants a **React** website, not Astro. The Tailus theme will serve as a **design system reference** (Tailwind config, component patterns, color tokens, typography) rather than a framework dependency. We're using **React + Vite** (not Next.js) for a lightweight, fast build with full control over the stack.

---

## Personal Profile (from LinkedInProfile.pdf)

### Hero Section
- **Name:** Tim Steeves
- **Title:** Enterprise Software Leader
- **Location:** Langley, British Columbia, Canada
- **Tagline:** "Over 20 years combined experience creating momentum in organizations by finding strategic technological opportunities with cross-functional team leadership in design, operations, engineering, and marketing teams."
- **Contact:** tsteeves@gmail.com | www.linkedin.com/in/timsteeves

### Top Skills
- Program Management
- Agentic Software Development Lifecycles
- Cross-functional Team Leadership
- Strategic Technology Opportunities
- Complex Software Architectures (Cloud & Self-Hosted)
- AI-Assisted Software Delivery
- Zero Trust Endpoint Security
- Trusted Device Architecture
- Manager of Managers
- Secure Remote Access Platforms

### Professional Journey

#### The Foundation (1997-2007)
- **Developer / IT Analyst** — Various startups (1997-2003)
- **Technical Consultant** — Convergys (2003-2004)
- **Development Lead** — Wide Angle Web (2004-2007)
  - Led 10-staff digital agency
  - Enterprise-level business solutions
  - Digital marketing strategies
  - Custom database software and IT infrastructures
  - Real Estate tools (Virtual 360, MLS integration)
  - Multi-agent CRM for mortgage brokerages
  - C#/MSSQL container & rail management system
  - PHP eCommerce System
  - CanadianMusicians.com, CMR-Online.com

#### The Evolution (2007-2017)
- **Project Manager / Senior Developer** — LearnKey (2007-2009)
  - Web-based PHP LMS analytical systems
  - Java application for MSSQL database optimization
  - Agile teams (scrums, retrospectives, kanban)
- **IT Project Manager** — Canadian Network for International Surgery (2009-2010)
  - Abstract library system for international surgery researchers
  - Online Learning Management System (LMS)
  - Budgeting and inventory systems for Universities/Hospitals
  - Live video streaming for global medical training
- **CTO** — My Yoga Online / Gaiam TV (2010-2014)
  - Served millions of page views per month
  - Apps on 8 platforms (Android, iOS, Samsung SmartTV, GoogleTV, Roku, Yahoo Connected, BlackBerry)
  - 250% website load-time performance improvements
  - RESTful API and responsive design widgets
  - Apache Mahout ML for search quality
  - Load-balanced distributed server infrastructure (Nginx, Apache, AWS Route53, KVMs)
  - **Acquired by GaiamTV (NASDAQ:GAIA), November 2013**
- **VP Product Development** — Frozen Mountain Software (2017-2020)
  - Hands-on development and operations lead
  - Oversaw Development, QA, DevOps, Infrastructure, Customer Success
  - 13 frameworks across Windows, iOS, Android, Hololens, Raspberry Pi, Google Glass
  - Oracle, Azure, and AWS infrastructure
  - Legacy telephony integration
  - Real-time analytical data through big data/telemetry

#### The Impact (2020-Present)
- **Product Owner** — HP Trust Center & Anyware Trusted Zero Client (2020-2026)
  - Leading Zero Trust endpoint security
  - Trusted device architecture with on-prem and SaaS controls
  - Secure remote access platform development
  - 7 global engineering teams
  - Verticals: Gov/Fed/Mil, Healthcare, M&E
- **Principal TPM (Agentic Acceleration)** — HP (2026-Present)
  - Enterprise Agentic SDLC and engineering intelligence
  - AI-assisted software delivery scaling
  - Governance, value stream mapping/optimization
  - Engineering transformation across large-scale development

### Education
- **Thompson Rivers University** — Physics, Computer Science (2000-2003)
- **University of the Fraser Valley** — Math, Computer Science (1999-2000)

---

## Topic Areas (from reference site)

| Section | Purpose | Content |
|---------|---------|---------|
| **Hero** | First impression | Name, title, tagline, CTA buttons |
| **Expertise / Skills** | Core competencies | Grid of skill cards with icons |
| **Professional Journey** | Career narrative | Timeline of career milestones |
| **Experience** | Work history | Detailed roles and achievements |
| **Projects / Portfolio** | Featured work | Showcase of key projects |
| **Contact** | Call to action | Contact form + social links |

---

## Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | **React 19 + Vite** | Lightweight, fast dev server, full control over the stack |
| Styling | **Tailwind CSS v4** | Matches Tailus design system; custom tokens extracted from Tailus |
| Components | **Custom React components** (Tailus-inspired) | Full control; Tailus provides design tokens, not React components |
| Icons | **Lucide React** | Clean, consistent icon set |
| Animations | **Framer Motion** | Smooth scroll/page transitions |
| Fonts | **Google Fonts** (Inter or similar) | Clean, professional typography |
| Hosting | **cPanel** (iteamtech@107.180.48.250) | Existing host with SSH access via `~/.ssh/config` |
| Form | **React Hook Form** + **Formspree** | Contact form handling |

---

## Project Structure

```
timsteeves.com/
├── public/
│   ├── favicon.svg
│   ├── og-image.png              # Open Graph image
│   └── images/
│       └── headshot.jpeg         # Professional headshot (from PDF)
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx        # Navigation (responsive, dark mode toggle)
│   │   │   ├── Footer.tsx        # Links, social icons, copyright
│   │   │   └── Section.tsx       # Reusable section wrapper
│   │   ├── hero/
│   │   │   └── Hero.tsx          # Name, title, tagline, CTAs
│   │   ├── expertise/
│   │   │   ├── ExpertiseGrid.tsx # Skill cards grid
│   │   │   └── SkillCard.tsx     # Individual skill card
│   │   ├── journey/
│   │   │   ├── JourneyTimeline.tsx
│   │   │   └── TimelineItem.tsx
│   │   ├── experience/
│   │   │   ├── ExperienceList.tsx
│   │   │   └── ExperienceCard.tsx
│   │   ├── projects/
│   │   │   ├── ProjectGrid.tsx
│   │   │   └── ProjectCard.tsx
│   │   ├── contact/
│   │   │   ├── ContactForm.tsx
│   │   │   └── SocialLinks.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── Badge.tsx
│   ├── lib/
│   │   ├── data.ts               # All content as TypeScript data (populated from PDF)
│   │   └── utils.ts              # Helper functions
│   ├── pages/
│   │   ├── Home.tsx              # Home (Hero + sections)
│   │   ├── Experience.tsx        # Detailed experience page
│   │   ├── Projects.tsx          # Projects showcase
│   │   └── Contact.tsx           # Contact form
│   ├── types/
│   │   └── index.ts              # TypeScript interfaces
│   ├── App.tsx                   # Router setup + page routing
│   ├── main.tsx                  # Entry point
│   └── index.css                 # Tailwind imports + custom properties
├── tailwind.config.ts            # Tailus-inspired design tokens
├── vite.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Design System (from Tailus UI)

Extract these from the Tailus Astro theme and apply to the React project:

### Color Palette
- Extract Tailus custom CSS variables (primary, secondary, accent, neutral, surface colors)
- Define in `globals.css` as CSS custom properties
- Map to Tailwind v4 config

### Typography
- Font families from Tailus (likely Inter, system fonts)
- Heading sizes, body text, lead text styles
- Line heights and letter spacing

### Component Patterns
- Card styles (shadows, borders, hover states)
- Button variants (primary, secondary, ghost)
- Badge/tag styles
- Section spacing and container widths

### Dark Mode
- Tailus supports light/dark themes
- Use Tailwind v4's `@media (prefers-color-scheme: dark)` + manual toggle
- Store preference in `localStorage`

---

## Page-by-Page Breakdown

### 1. Home Page (`/`)

**Sections (in order):**

1. **Hero Section**
   - Large name heading: "Tim Steeves"
   - Title: "Product Owner & Principal TPM"
   - Tagline: "Over 20 years creating momentum in organizations through strategic technology"
   - Two CTA buttons: "View My Experience" + "Let's Work Together"
   - Background: gradient or subtle pattern (Tailus style)
   - Framer Motion: staggered fade-in animations

2. **Expertise Section**
   - Grid of 6-8 skill cards (2 columns on mobile, 3-4 on desktop)
   - Each card: icon, title, short description
   - Skills to include:
     - Agentic AI & SDLC Transformation
     - Zero Trust Security Architecture
     - Product Ownership & Strategy
     - Cross-Functional Team Leadership
     - Cloud & On-Prem Infrastructure
     - Value Stream Optimization
     - Enterprise Governance
     - Trusted Device Platforms

3. **Professional Journey Section**
   - Timeline layout (vertical)
   - 3 phases: Foundation → Evolution → Impact
   - Each phase: period, title, description, key principles
   - Animated scroll-in

4. **Experience Highlights**
   - Key metrics (20+ years experience, 7 global teams, acquisition success, etc.)
   - Brief summary of career achievements

5. **Projects Preview**
   - 3-4 featured project cards
   - Links to full project details

6. **Contact CTA**
   - "Ready to collaborate?" section
   - Link to contact page

### 2. Experience Page (`/experience`)

- Full career timeline
- Each role: company, title, dates, description, achievements
- Filterable by category (if needed)
- Accessed via React Router `<Link to="/experience">`

### 3. Projects Page (`/projects`)

- Grid of project cards
- Each card: title, description, tech stack tags, link
- Filter by technology/category
- Accessed via React Router `<Link to="/projects">`

### 4. Contact Page (`/contact`)

- Contact form (name, email, message)
- Social links: GitHub, LinkedIn, Email
- Optional: calendar booking link
- Accessed via React Router `<Link to="/contact">`

---

## Content Data Structure (`src/lib/data.ts`)

```typescript
export interface Skill {
  title: string;
  description: string;
  icon: string; // Lucide icon name
}

export interface JourneyPhase {
  period: string;
  title: string;
  description: string;
  principles?: string[];
}

export interface Experience {
  company: string;
  title: string;
  period: string;
  location?: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  link: string;
  image?: string;
}

export const skills: Skill[] = [
  {
    title: "Agentic AI & SDLC",
    description: "Enterprise Agentic SDLC and engineering intelligence initiatives, scaling AI-assisted software delivery",
    icon: "bot"
  },
  {
    title: "Zero Trust Security",
    description: "Zero Trust endpoint security, trusted device architecture with on-prem and SaaS controls",
    icon: "shield"
  },
  {
    title: "Product Ownership",
    description: "Leading product strategy for HP Trust Center and Anyware Trusted Zero Client products",
    icon: "target"
  },
  {
    title: "Cross-Functional Leadership",
    description: "Managing 7+ global engineering teams across design, operations, engineering, and marketing",
    icon: "users"
  },
  {
    title: "Cloud Infrastructure",
    description: "Complex software architectures on AWS, Azure, Oracle, and self-hosted IT infrastructures",
    icon: "cloud"
  },
  {
    title: "Value Stream Optimization",
    description: "Value stream mapping and optimization for engineering transformation at scale",
    icon: "trending-up"
  },
  {
    title: "Enterprise Governance",
    description: "IT security policies, governance frameworks for Gov/Fed/Mil, Healthcare verticals",
    icon: "file-text"
  },
  {
    title: "Trusted Device Platforms",
    description: "Secure remote access platform development across 7 global engineering teams",
    icon: "smartphone"
  }
];

export const journey: JourneyPhase[] = [
  {
    period: "1997-2007",
    title: "The Foundation",
    description: "Started as a developer and IT analyst across various startups, then led a 10-staff digital agency at Wide Angle Web. Built enterprise solutions, real estate tools, CRM systems, and eCommerce platforms.",
    principles: [
      "User-Centric Design",
      "Scalable Solutions",
      "Innovation First"
    ]
  },
  {
    period: "2007-2017",
    title: "The Evolution",
    description: "Transitioned to CTO roles at My Yoga Online (acquired by GaiamTV) and VP Product Development at Frozen Mountain Software. Led teams across 13 frameworks on every platform from Windows to Hololens.",
    principles: [
      "Technical Excellence",
      "Team Building",
      "Product-Market Fit"
    ]
  },
  {
    period: "2017-Present",
    title: "The Impact",
    description: "At HP, leading Zero Trust security architecture and now Agentic SDLC transformation. Managing 7 global engineering teams serving Gov/Fed/Mil, Healthcare, and M&E verticals.",
    principles: [
      "Strategic Vision",
      "Enterprise Scale",
      "AI-First Approach"
    ]
  }
];

export const experiences: Experience[] = [
  {
    company: "HP",
    title: "Principal TPM (Agentic Acceleration)",
    period: "March 2026 - Present",
    location: "North America",
    description: "Leading enterprise Agentic SDLC and engineering intelligence initiatives.",
    achievements: [
      "Scaling AI-assisted software delivery",
      "Governance and value stream mapping/optimization",
      "Engineering transformation across large-scale development organizations"
    ],
    technologies: ["AI", "SDLC", "Governance", "VSM"]
  },
  {
    company: "HP",
    title: "Product Owner & Senior Manager",
    period: "June 2020 - March 2026",
    location: "Vancouver, BC",
    description: "Product Owner for HP Trust Center and Anyware Trusted Zero Client products.",
    achievements: [
      "Leading Zero Trust endpoint security",
      "Trusted device architecture with on-prem and SaaS controls",
      "Secure remote access platform development",
      "Managed 7 global engineering teams",
      "Served Gov/Fed/Mil, Healthcare, and M&E verticals"
    ],
    technologies: ["Zero Trust", "Security", "Cloud", "On-Prem"]
  },
  {
    company: "Frozen Mountain Software",
    title: "VP Product Development",
    period: "January 2017 - June 2020",
    description: "Hands-on development and operations lead for deployed and planned products.",
    achievements: [
      "Oversaw Development, QA, DevOps, Infrastructure, Customer Success",
      "13 frameworks across Windows, iOS, Android, Hololens, Raspberry Pi, Google Glass",
      "Oracle, Azure, and AWS infrastructure",
      "Legacy telephony integration",
      "Real-time analytical data through big data/telemetry"
    ],
    technologies: ["WebRTC", "ORTC", "Azure", "AWS", "Oracle"]
  },
  {
    company: "My Yoga Online / Gaiam TV",
    title: "Chief Technology Officer",
    period: "July 2010 - November 2013",
    location: "Vancouver, BC",
    description: "Serving millions of page views per month to hundreds of thousands of users.",
    achievements: [
      "Apps on 8 platforms (Android, iOS, SmartTV, GoogleTV, Roku, etc.)",
      "250% website load-time performance improvements",
      "RESTful API and responsive design widgets",
      "Apache Mahout ML for search quality",
      "Load-balanced distributed server infrastructure",
      "Acquired by GaiamTV (NASDAQ:GAIA), November 2013"
    ],
    technologies: ["Nginx", "Apache", "AWS", "KVM", "SQL", "React", "Bootstrap"]
  },
  {
    company: "Canadian Network for International Surgery",
    title: "IT Project Manager",
    period: "2009 - March 2010",
    location: "Vancouver, BC",
    description: "Co-managed development and marketing of web-based systems.",
    achievements: [
      "Abstract library system for international surgery researchers",
      "Online Learning Management System (LMS)",
      "Budgeting and inventory systems for Universities/Hospitals",
      "Live video streaming for global medical training"
    ],
    technologies: ["LMS", "Video Streaming", "Web Systems"]
  },
  {
    company: "LearnKey",
    title: "Project Manager / Senior Developer",
    period: "October 2007 - November 2009",
    location: "St George, Utah",
    description: "Designed and implemented analytical systems for web-based PHP LMS.",
    achievements: [
      "Java application for MSSQL database optimization",
      "Agile teams (scrums, retrospectives, kanban)",
      "Hot-fix deployment processes"
    ],
    technologies: ["PHP", "Java", "MSSQL", "Agile"]
  },
  {
    company: "Wide Angle Web",
    title: "Development Lead",
    period: "May 2004 - April 2007",
    description: "Led a 10-staff digital agency providing enterprise solutions.",
    achievements: [
      "Real Estate tools (Virtual 360, MLS integration)",
      "Multi-agent CRM for mortgage brokerages",
      "C#/MSSQL container & rail management system",
      "PHP eCommerce System",
      "CanadianMusicians.com, CMR-Online.com"
    ],
    technologies: ["C#", "MSSQL", "PHP", "Drupal", "WordPress"]
  }
];

export const projects: Project[] = [
  {
    title: "HP Trust Center & Anyware Trusted Zero Client",
    description: "Zero Trust endpoint security and trusted device architecture serving Gov/Fed/Mil, Healthcare, and M&E verticals.",
    technologies: ["Zero Trust", "Security", "Cloud", "On-Prem"],
    link: "#"
  },
  {
    title: "IceLink 3 SDK",
    description: "Multi-platform native WebRTC/ORTC stack for audio/video communications across Windows, iOS, Android, Web, and macOS.",
    technologies: ["WebRTC", "ORTC", "iOS", "Android", "Windows", "macOS"],
    link: "#"
  },
  {
    title: "My Yoga Online Platform",
    description: "Industry-leading online yoga & fitness experience serving millions of page views. Apps on 8 platforms with 250% load-time improvements.",
    technologies: ["Nginx", "AWS", "KVM", "React", "Bootstrap"],
    link: "#"
  },
  {
    title: "Container & Rail Management System",
    description: "C#/MSSQL container and rail management system for commodities transloading and transport out of Port of Vancouver.",
    technologies: ["C#", "MSSQL", "Crystal Reports"],
    link: "#"
  }
];
```

---

## Implementation Phases

### Phase 1: Project Setup (Day 1)
- [ ] Initialize Next.js 15 project with TypeScript
- [ ] Install dependencies (Tailwind v4, Framer Motion, Lucide, etc.)
- [ ] Configure Tailwind CSS with Tailus-inspired design tokens
- [ ] Set up project structure (folders, root layout)
- [ ] Configure fonts and global styles
- [ ] Set up dark mode support

### Phase 2: Layout & Navigation (Day 1-2)
- [ ] Build responsive Header with navigation
- [ ] Build Footer with social links
- [ ] Create Section wrapper component
- [ ] Implement dark mode toggle
- [ ] Test responsive behavior

### Phase 3: Home Page Sections (Day 2-3)
- [ ] Hero section with animations
- [ ] Expertise/skills grid
- [ ] Professional journey timeline
- [ ] Experience highlights with metrics
- [ ] Projects preview cards
- [ ] Contact CTA section

### Phase 4: Inner Pages (Day 3-4)
- [ ] Experience page with full timeline
- [ ] Projects page with grid and filters
- [ ] Contact page with form
- [ ] Form validation and submission

### Phase 5: Polish & Deploy (Day 4-5)
- [ ] SEO optimization (meta tags, Open Graph, sitemap)
- [ ] Performance optimization (image optimization, code splitting)
- [ ] Accessibility audit (ARIA labels, keyboard nav, contrast)
- [ ] Cross-browser testing
- [ ] Deploy to cPanel (rsync to ~/public_html/timsteeves.com/)
- [ ] Configure addon domain or subdomain

---

## cPanel Deployment Strategy

### Hosting Details
- **Host:** 107.180.48.250
- **SSH User:** iteamtech (via `ssh cpanel` from `~/.ssh/config`)
- **Document Root:** `~/public_html/`
- **Existing Sites:** admin, hilariousgear.com, iteamtech.ca, iteamtech.ca-2.0, quicklistagent.com, waw, wideangleweb.ca

### Deployment Approach

Since we need to preserve existing sites and have a clean structure:

```
~/public_html/
├── home.html          # Existing redirect (preserve)
├── timsteeves.com/    # NEW: Our site's build output
│   ├── index.html
│   ├── _next/
│   └── ...
├── hilariousgear.com/
├── iteamtech.ca/
└── ...
```

### DNS / Domain Configuration

1. **Option A (Recommended):** Add `timsteeves.com` as an addon domain in cPanel
   - Point it to `~/public_html/timsteeves.com/`
   - cPanel handles DNS automatically

2. **Option B:** Use subdomain `timsteeves.iteamtech.ca`
   - Create subdomain in cPanel
   - Point to `~/public_html/timsteeves/`

3. **Option C:** Redirect from existing `home.html`
   - Modify `~/public_html/home.html` to redirect to the new folder
   - Less clean, not recommended

### Build & Deploy Process

```bash
# 1. Build locally
npm run build

# 2. Deploy via rsync (preserves existing sites)
rsync -avz --delete \
  --exclude='.next/cache' \
  out/ \
  iteamtech@107.180.48.250:~/public_html/timsteeves.com/

# 3. Or use scp for smaller deployments
scp -r out/* iteamtech@107.180.48.250:~/public_html/timsteeves.com/
```

### cPanel Considerations

- **PHP Version:** Next.js is static output, no PHP needed
- **SSL:** Use cPanel's AutoSSL for free Let's Encrypt SSL
- **Node.js:** Not needed on server — build locally, deploy static files
- **Existing Sites:** Our site in its own folder won't affect other sites
- **Backups:** Take a backup of public_html before first deployment

---

## Dependencies

```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-router-dom": "^7.0.0",
    "tailwindcss": "^4.0.0",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.450.0",
    "react-hook-form": "^7.53.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.5.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "typescript": "^5.6.0",
    "vite": "^6.0.0"
  }
}
```

---

## Notes

- The site should be **fast, accessible, and SEO-friendly** (SSG/SSR via Next.js)
- Content should be **editable via `src/lib/data.ts`** without touching components
- Design should feel **professional but personal** — not corporate, not overly playful
- Dark mode is **essential** (matches Tailus template capability)
- Mobile-first responsive design
- Consider adding a subtle **particle/gradient animation** in the hero (Tailus style)
- Headshot will be extracted from LinkedInProfile.pdf and saved as `headshot.jpeg` (already provided)
