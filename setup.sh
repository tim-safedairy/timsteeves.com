#!/bin/bash
# Automated setup script for timsteeves.com
# Run: bash setup.sh

set -e

echo "=== Setting up timsteeves.com ==="

# 1. Initialize git repo and connect to GitHub
echo "1. Initializing git repository..."
git init
git remote add origin https://github.com/tim-safedairy/timsteeves.com.git
git branch -M main
echo "   ✓ Git initialized and remote configured"

# 2. Create project structure
echo "2. Creating project structure..."
mkdir -p public/images
mkdir -p src/components/{layout,hero,expertise,journey,experience,projects,contact,ui}
mkdir -p src/pages
mkdir -p src/lib
mkdir -p src/types

echo "   ✓ Project structure created"

# 3. Create package.json
echo "3. Creating package.json..."
cat > package.json << 'PKGJSON'
{
  "name": "timsteeves.com",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "deploy": "vite build && rsync -avz --delete dist/ iteamtech@107.180.48.250:~/public_html/timsteeves.com/"
  },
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
PKGJSON
echo "   ✓ package.json created"

# 4. Create vite.config.ts
echo "4. Creating vite.config.ts..."
cat > vite.config.ts << 'VITECONFIG'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
  },
})
VITECONFIG
echo "   ✓ vite.config.ts created"

# 5. Create tsconfig.json
echo "5. Creating tsconfig.json..."
cat > tsconfig.json << 'TSCONFIG'
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "isolatedModules": true,
    "moduleDetection": "force",
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"]
}
TSCONFIG
echo "   ✓ tsconfig.json created"

# 6. Create tailwind config
echo "6. Creating tailwind config..."
cat > tailwind.config.ts << 'TAILWIND'
import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Tailus-inspired palette
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}

export default config
TAILWIND
echo "   ✓ tailwind.config.ts created"

# 7. Create postcss.config.js
echo "7. Creating postcss.config.js..."
cat > postcss.config.js << 'POSTCSS'
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
POSTCSS
echo "   ✓ postcss.config.js created"

# 8. Create index.html
echo "8. Creating index.html..."
cat > index.html << 'INDEXHTML'
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Tim Steeves - Product Owner & Principal TPM. Over 20 years creating momentum in organizations through strategic technology." />
    <meta name="keywords" content="Tim Steeves, Product Owner, TPM, Software Engineer, Zero Trust, AI, Agentic SDLC" />
    <meta property="og:title" content="Tim Steeves - Product Owner & Principal TPM" />
    <meta property="og:description" content="Over 20 years creating momentum in organizations through strategic technology." />
    <meta property="og:type" content="website" />
    <title>Tim Steeves - Product Owner & Principal TPM</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  </head>
  <body class="bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
INDEXHTML
echo "   ✓ index.html created"

# 9. Create src/index.css
echo "9. Creating src/index.css..."
cat > src/index.css << 'INDEXCSS'
@import "tailwindcss";

@layer base {
  html {
    scroll-behavior: smooth;
  }
  
  body {
    @apply antialiased;
  }
}

@layer components {
  .container {
    @apply max-w-7xl mx-auto px-4 sm:px-6 lg:px-8;
  }
  
  .section {
    @apply py-20 md:py-32;
  }
  
  .gradient-text {
    @apply bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent;
  }
}
INDEXCSS
echo "   ✓ src/index.css created"

# 10. Create src/main.tsx
echo "10. Creating src/main.tsx..."
cat > src/main.tsx << 'MAIN'
import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
MAIN
echo "   ✓ src/main.tsx created"

# 11. Create src/App.tsx
echo "11. Creating src/App.tsx..."
cat > src/App.tsx << 'APP'
import { Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/experience" element={<Experience />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
APP
echo "   ✓ src/App.tsx created"

# 12. Create src/types/index.ts
echo "12. Creating src/types/index.ts..."
cat > src/types/index.ts << 'TYPES'
export interface Skill {
  title: string
  description: string
  icon: string
}

export interface JourneyPhase {
  period: string
  title: string
  description: string
  principles?: string[]
}

export interface Experience {
  company: string
  title: string
  period: string
  location?: string
  description: string
  achievements: string[]
  technologies: string[]
}

export interface Project {
  title: string
  description: string
  technologies: string[]
  link: string
  image?: string
}
TYPES
echo "   ✓ src/types/index.ts created"

# 13. Create src/lib/data.ts
echo "13. Creating src/lib/data.ts..."
cat > src/lib/data.ts << 'DATA'
import { Skill, JourneyPhase, Experience, Project } from '@/types'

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
]

export const journey: JourneyPhase[] = [
  {
    period: "1997-2007",
    title: "The Foundation",
    description: "Started as a developer and IT analyst across various startups, then led a 10-staff digital agency at Wide Angle Web. Built enterprise solutions, real estate tools, CRM systems, and eCommerce platforms.",
    principles: ["User-Centric Design", "Scalable Solutions", "Innovation First"]
  },
  {
    period: "2007-2017",
    title: "The Evolution",
    description: "Transitioned to CTO roles at My Yoga Online (acquired by GaiamTV) and VP Product Development at Frozen Mountain Software. Led teams across 13 frameworks on every platform from Windows to Hololens.",
    principles: ["Technical Excellence", "Team Building", "Product-Market Fit"]
  },
  {
    period: "2017-Present",
    title: "The Impact",
    description: "At HP, leading Zero Trust security architecture and now Agentic SDLC transformation. Managing 7 global engineering teams serving Gov/Fed/Mil, Healthcare, and M&E verticals.",
    principles: ["Strategic Vision", "Enterprise Scale", "AI-First Approach"]
  }
]

export const experiences: Experience[] = [
  {
    company: "HP",
    title: "Principal TPM (Agentic Acceleration)",
    period: "March 2026 - Present",
    location: "North America",
    description: "Leading enterprise Agentic SDLC and engineering intelligence initiatives.",
    achievements: ["Scaling AI-assisted software delivery", "Governance and value stream mapping/optimization", "Engineering transformation across large-scale development organizations"],
    technologies: ["AI", "SDLC", "Governance", "VSM"]
  },
  {
    company: "HP",
    title: "Product Owner & Senior Manager",
    period: "June 2020 - March 2026",
    location: "Vancouver, BC",
    description: "Product Owner for HP Trust Center and Anyware Trusted Zero Client products.",
    achievements: ["Leading Zero Trust endpoint security", "Trusted device architecture with on-prem and SaaS controls", "Secure remote access platform development", "Managed 7 global engineering teams", "Served Gov/Fed/Mil, Healthcare, and M&E verticals"],
    technologies: ["Zero Trust", "Security", "Cloud", "On-Prem"]
  },
  {
    company: "Frozen Mountain Software",
    title: "VP Product Development",
    period: "January 2017 - June 2020",
    description: "Hands-on development and operations lead for deployed and planned products.",
    achievements: ["Oversaw Development, QA, DevOps, Infrastructure, Customer Success", "13 frameworks across Windows, iOS, Android, Hololens, Raspberry Pi, Google Glass", "Oracle, Azure, and AWS infrastructure", "Legacy telephony integration", "Real-time analytical data through big data/telemetry"],
    technologies: ["WebRTC", "ORTC", "Azure", "AWS", "Oracle"]
  },
  {
    company: "My Yoga Online / Gaiam TV",
    title: "Chief Technology Officer",
    period: "July 2010 - November 2013",
    location: "Vancouver, BC",
    description: "Serving millions of page views per month to hundreds of thousands of users.",
    achievements: ["Apps on 8 platforms (Android, iOS, SmartTV, GoogleTV, Roku, etc.)", "250% website load-time performance improvements", "RESTful API and responsive design widgets", "Apache Mahout ML for search quality", "Load-balanced distributed server infrastructure", "Acquired by GaiamTV (NASDAQ:GAIA), November 2013"],
    technologies: ["Nginx", "Apache", "AWS", "KVM", "SQL", "React", "Bootstrap"]
  },
  {
    company: "Canadian Network for International Surgery",
    title: "IT Project Manager",
    period: "2009 - March 2010",
    location: "Vancouver, BC",
    description: "Co-managed development and marketing of web-based systems.",
    achievements: ["Abstract library system for international surgery researchers", "Online Learning Management System (LMS)", "Budgeting and inventory systems for Universities/Hospitals", "Live video streaming for global medical training"],
    technologies: ["LMS", "Video Streaming", "Web Systems"]
  },
  {
    company: "LearnKey",
    title: "Project Manager / Senior Developer",
    period: "October 2007 - November 2009",
    location: "St George, Utah",
    description: "Designed and implemented analytical systems for web-based PHP LMS.",
    achievements: ["Java application for MSSQL database optimization", "Agile teams (scrums, retrospectives, kanban)", "Hot-fix deployment processes"],
    technologies: ["PHP", "Java", "MSSQL", "Agile"]
  },
  {
    company: "Wide Angle Web",
    title: "Development Lead",
    period: "May 2004 - April 2007",
    description: "Led a 10-staff digital agency providing enterprise solutions.",
    achievements: ["Real Estate tools (Virtual 360, MLS integration)", "Multi-agent CRM for mortgage brokerages", "C#/MSSQL container & rail management system", "PHP eCommerce System", "CanadianMusicians.com, CMR-Online.com"],
    technologies: ["C#", "MSSQL", "PHP", "Drupal", "WordPress"]
  }
]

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
]
DATA
echo "   ✓ src/lib/data.ts created"

# 14. Create .gitignore
echo "14. Creating .gitignore..."
cat > .gitignore << 'GITIGNORE'
node_modules/
dist/
.env
.DS_Store
*.log
GITIGNORE
echo "   ✓ .gitignore created"

# 15. Create README.md
echo "15. Creating README.md..."
cat > README.md << 'README'
# timsteeves.com

Personal portfolio/resume website for Tim Steeves.

## Tech Stack

- **React 19** + **Vite** for fast development and optimized builds
- **Tailwind CSS v4** for styling (Tailus UI-inspired design system)
- **React Router v7** for client-side navigation
- **Framer Motion** for animations
- **Lucide React** for icons

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

```bash
# Deploy to cPanel
npm run deploy
```

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Page components
├── lib/            # Data and utilities
├── types/          # TypeScript interfaces
├── App.tsx         # Router setup
├── main.tsx        # Entry point
└── index.css       # Tailwind imports
```

## Content

All content is managed in `src/lib/data.ts`. Edit this file to update:
- Skills and expertise
- Professional journey
- Work experience
- Projects

## Design System

Built with Tailus UI-inspired design tokens. Extracted from [Tailus-UI/astro-theme](https://github.com/Tailus-UI/astro-theme).

## License

Private - All rights reserved.
README
echo "   ✓ README.md created"

# 16. Initial commit
echo "16. Making initial commit..."
git add .
git commit -m "Initial project setup: React + Vite + Tailwind CSS"
git push -u origin main

echo ""
echo "=== Setup Complete! ==="
echo "Repository: https://github.com/tim-safedairy/timsteeves.com"
echo ""
echo "Next steps:"
echo "1. Add your headshot to public/images/headshot.jpeg"
echo "2. Run 'npm run dev' to start development"
echo "3. Customize content in src/lib/data.ts"
echo "4. Run 'npm run deploy' when ready to deploy to cPanel"
