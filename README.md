# ProXtart Landing Page — proxtart.com

[![Build & Validate](https://github.com/ProgrammerKR/ProXtart-Web/actions/workflows/build.yml/badge.svg)](https://github.com/ProgrammerKR/ProXtart-Web/actions/workflows/build.yml)

> Enterprise-grade, modern React + TypeScript Landing Page for **ProXtart** — The Autonomous AI Startup Operating System, powered by **ProXentix**.

---

## ⚡ Tech Stack & Architecture

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Bundler & Tooling**: [Vite 6](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) with native `@tailwindcss/vite`
- **Icons**: [Lucide React](https://lucide.dev/)
- **Isolation**: Standalone, independent application completely decoupled from the root Next.js dashboard.

---

## 📁 Directory Structure

```text
landing-page/
├── public/
│   └── assets/
│       ├── icon.svg            # ProXtart brand emblem
│       └── logo.svg            # Official ProXtart vector logo
├── src/
│   ├── components/
│   │   ├── Navbar.tsx          # Sticky glass nav with live telemetry & latency jitter
│   │   ├── Hero.tsx            # High-converting hero with interactive cockpit preview
│   │   ├── ExecutiveBoard.tsx  # 8 Autonomous AI Officers interactive C-Suite showcase
│   │   ├── DeliberationArena.tsx # Interactive multi-agent consensus deliberation chamber
│   │   ├── HealthScorecard.tsx # 10-Vector Startup Health Radar & composite index
│   │   ├── RoiCalculator.tsx   # Real-time runway & executive savings calculator
│   │   ├── ArchitectureFeatures.tsx # 4 Enterprise Pillars & TypeScript architecture code
│   │   ├── Pricing.tsx         # Monthly pricing tiers
│   │   ├── FaqSection.tsx      # Smooth accordion with search & category questions
│   │   ├── ConversionCta.tsx   # High-conversion bottom workspace deployment banner
│   │   ├── WaitlistModal.tsx   # Priority founder onboarding modal with PostgreSQL state
│   │   ├── Toast.tsx           # Floating real-time notification toast
│   │   └── Footer.tsx          # Telemetry, links, and ProXentix parent emblem
│   ├── data/
│   │   ├── officers.ts         # Specifications for Alex, Atlas, Nova, Ethan, Maya, Oliver, Sophia, James
│   │   ├── deliberations.ts    # Scenario transcripts (Pivot, Seed Round, SOC-2)
│   │   ├── healthVectors.ts    # 10 diagnostic startup vectors
│   │   └── pricing.ts          # Tier definitions and FAQ entries
│   ├── types/
│   │   └── index.ts            # Strict TypeScript interfaces
│   ├── App.tsx                 # Main application layout
│   ├── index.css               # Tailwind v4 import & custom glassmorphism styles
│   └── main.tsx                # React DOM createRoot entry
├── index.html                  # SEO & OpenGraph meta tags, fonts, favicon
├── vite.config.ts              # Vite + React + Tailwind v4 configuration
├── tsconfig.json               # Strict TypeScript configuration
└── package.json                # Dependencies and npm scripts
```

---

## 🚀 Quick Start & Development

```bash
# Navigate to the landing-page directory
cd landing-page

# Install dependencies (if not already installed)
npm install

# Start the Vite development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

---

## 🌐 Production Deployment

The project builds to the `dist/` directory, which can be deployed directly to:
- Cloudflare Pages
- Vercel
- Netlify
- AWS S3 + CloudFront
- Nginx / Apache
