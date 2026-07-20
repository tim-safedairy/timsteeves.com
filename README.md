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
