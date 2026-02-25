# Meridian Architects Website

A professional architectural firm website for "Meridian Architects" — a fictitious Cape Town-based practice. Built with React, TypeScript, Express, and TailwindCSS.

## Architecture

- **Frontend**: React + TypeScript + Vite
- **Backend**: Express (Node.js)
- **Styling**: TailwindCSS + Shadcn UI
- **Routing**: Wouter
- **Data Fetching**: TanStack Query
- **Forms**: React Hook Form + Zod
- **Storage**: In-memory (MemStorage) — no database needed for this mostly static site

## Pages

- `/` — Home: Hero slideshow, stats, about intro, featured projects, services grid, CTA
- `/projects` — Portfolio: Filterable project grid with featured project highlight
- `/about` — About: Philosophy, values, team, timeline, CTA
- `/services` — Services: Six service blocks with deliverables, process steps
- `/contact` — Contact: Inquiry form + office locations

## Design System

- **Typography**: Playfair Display (serif headings) + Inter (sans body)
- **Color Palette**: Warm off-white background, deep charcoal foreground, warm gold accent (#C4956A range)
- **Style**: Minimal, editorial, high-contrast — inspired by premium architectural practices
- **Dark Mode**: Supported via `.dark` class; gold becomes primary in dark mode

## API Endpoints

- `POST /api/contact` — Submit a project inquiry (name, email, phone, projectType, budget, message)
- `GET /api/contact` — Retrieve all inquiries (admin use)

## Key Files

- `client/src/pages/` — All page components
- `client/src/components/Navbar.tsx` — Sticky transparent-to-solid navbar
- `client/src/components/Footer.tsx` — Dark footer with office details
- `client/src/index.css` — Design tokens (color, font variables)
- `server/routes.ts` — API routes
- `server/storage.ts` — In-memory storage with contact inquiry support
- `shared/schema.ts` — Drizzle + Zod schemas

## User Preferences

- Professional, premium feel — no excessive animations
- Editorial typography hierarchy with serif headings
- Gold accent color throughout
