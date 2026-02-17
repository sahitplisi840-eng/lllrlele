# TrimoO - Streamer Portfolio Website

## Overview
A personal portfolio/landing page for TrimoO (trimoo7), a professional streamer and content creator. Built with React, Vite, and Tailwind CSS with shadcn/ui components. Features pages for Home, About Me, Support & Contact, Planets, and Sponsors.

## Project Architecture
- **Frontend-only** static site (no backend)
- **Framework**: React 18 + Vite 5 + TypeScript
- **Styling**: Tailwind CSS 3 + shadcn/ui components
- **Routing**: wouter
- **State/Data**: @tanstack/react-query, @supabase/supabase-js (for edge functions like stream status)
- **Animations**: framer-motion
- **Icons**: lucide-react, react-icons

## Project Structure
```
src/
  App.tsx          - Main app with navigation and routing
  main.tsx         - Entry point
  index.css        - Global styles and Tailwind config
  assets/          - Images (profile.png, eagle-background.png)
  components/      - Shared components (MusicPlayer, LiveStreamStatus)
  components/ui/   - shadcn/ui primitives
  hooks/           - Custom hooks (use-mobile, use-toast)
  lib/             - Utilities (utils.ts)
  pages/           - Route pages (Home, AboutMe, Sponsors, SupportContact, Planets, NotFound)
```

## Key Configuration
- Dev server runs on port 5000
- Deployment: Static site, build output in `dist/`
- Path alias: `@` maps to `./src`

## Recent Changes
- 2026-02-17: Migrated from Lovable to Replit environment
  - Updated vite.config.ts: port 5000, allowedHosts: true, removed lovable-tagger
  - Configured static deployment with build in dist/
  - Updated .gitignore for Node.js project
