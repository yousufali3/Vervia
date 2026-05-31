# Vervia

**Discover innovation in VR design.** Vervia is a modern portfolio and marketing site for an immersive design studio specializing in virtual spaces, custom simulators, and interactive WebXR experiences.

Public repository: [github.com/yousufali3/Vervia](https://github.com/yousufali3/Vervia)

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)

## Overview

Vervia showcases spatial architecture, immersive simulators, and browser-based 3D experiences through a single-page site with cinematic motion, scroll-aware navigation, and a dark obsidian aesthetic accented with cyan and gold.

### Highlights

- **Cinematic hero** — Full-screen looping video background with animated typography and CTAs
- **Project portfolio** — Searchable showcase with expandable case-study details
- **Services** — Accordion-style service cards with feature lists
- **Testimonials & team** — Client reviews and leadership profiles
- **Contact form** — Interactive inquiry section
- **Responsive navigation** — Sticky header with mobile menu, active section tracking via `IntersectionObserver`, and project search

## Tech Stack

| Layer | Technologies |
|-------|--------------|
| UI | React 19, TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS 4 |
| Animation | Motion (Framer Motion) |
| Icons | Lucide React |

## Project Structure

```
vervia/
├── src/
│   ├── components/     # UI sections (Header, Hero, FeaturedProducts, etc.)
│   ├── App.tsx         # Main layout and scroll/section state
│   ├── data.ts         # Projects, services, testimonials, team data
│   ├── types.ts        # Shared TypeScript interfaces
│   ├── main.tsx        # App entry point
│   └── index.css       # Global styles and design tokens
├── index.html
├── vite.config.ts
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or later
- npm (included with Node.js)

### Installation

```bash
# Clone the repository
git clone https://github.com/yousufali3/Vervia.git
cd Vervia

# Install dependencies
npm install
```

### Environment Variables

Copy the example env file if you extend the app with Gemini API features:

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `GEMINI_API_KEY` | Optional — Gemini API key for AI Studio integrations |
| `APP_URL` | Optional — Hosted app URL for OAuth and callbacks |

### Development

```bash
npm run dev
```

The dev server starts at [http://localhost:3000](http://localhost:3000).

### Other Scripts

```bash
npm run build    # Production build to dist/
npm run preview  # Preview the production build locally
npm run lint     # Type-check with TypeScript (tsc --noEmit)
npm run clean    # Remove dist/ and server.js
```

## Sections

| Section | Description |
|---------|-------------|
| **Home** | Hero with video background and primary CTAs |
| **Projects** | Featured VR/WebXR portfolio with search and detail panels |
| **Services** | Spatial architecture, simulators, WebXR portals, UX consulting |
| **About** | Studio philosophy and team grid |
| **Contact** | Inquiry form |

## Deployment

Build static assets and deploy the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages, etc.):

```bash
npm run build
```

## License

This repository is **public** on GitHub. Source code is available for viewing and forking. Add a `LICENSE` file (e.g. MIT) if you want to define reuse terms explicitly.

---

Built with React and Vite · [Vervia on GitHub](https://github.com/yousufali3/Vervia)
