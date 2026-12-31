<div align="center">

# Ovijit Halder — Full Stack & MERN Stack Portfolio

**A modern, fast, modular developer portfolio built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.**

[![Next.js](https://img.shields.io/badge/Next.js-16.5-0b111e?style=for-the-badge&logo=next.js&logoColor=2dd4bf)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-0b111e?style=for-the-badge&logo=react&logoColor=38bdf8)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-0b111e?style=for-the-badge&logo=typescript&logoColor=3178c6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-0b111e?style=for-the-badge&logo=tailwindcss&logoColor=38bdf8)](https://tailwindcss.com/)

[Features](#-features) • [Tech Stack](#-tech-stack) • [Project Structure](#-project-structure) • [Getting Started](#-getting-started) • [Customization](#-customization)

</div>

---

## Overview

Personal portfolio website of **Ovijit Halder** — **Full Stack & MERN Stack Developer** (Paid Frontend Developer Intern at **ZSI.AI**).

Designed with an original **Midnight Obsidian (`#0b111e`) + Electric Teal (`#2dd4bf`) + Soft Cyan (`#38bdf8`)** dark palette and a paired **Porcelain Light (`#f6f9fc`) + Deep Teal (`#0d9488`)** light theme, built entirely with **pure Tailwind CSS v4 utilities** and cleanly separated modular components.

---

## ✨ Features

- **Dark / Light Mode Toggle** — Instant theme switching with `localStorage` persistence, multi-tab sync (`useSyncExternalStore`), and zero hydration mismatch.
- **60 FPS Canvas Background Animation** — Theme-aware offscreen-sprite crystalline snowfall animation that automatically scales for Retina displays, pauses on hidden browser tabs, and respects `prefers-reduced-motion`.
- **Command Palette (`Ctrl+K` / `Cmd+K`)** — Keyboard-first fuzzy search modal for jumping between sections, toggling Dark/Light theme, switching languages, and opening social links.
- **Bilingual Support (English & বাংলা)** — Instant language switcher in the header covering every section of the portfolio.
- **Live ScrollSpy Navigation** — Sticky frosted-glass header with animated gradient underline tracking the active section and a responsive mobile drawer.
- **2-Column Work Experience Showcase** — Dedicated **ZSI.AI — Frontend Developer (Paid Internship)** highlight card with custom desk illustration, responsibilities list, and brand tech badges, followed by an animated scroll-rail Education timeline.
- **2×2 Skills Bento Grid** — Categorized **Frontend**, **Backend**, **Database & ORM**, and **Tools & Platforms** cards featuring 26 custom brand SVG icons and subtle corner watermarks.
- **Filterable MERN & Full-Stack Projects Carousel** — Category filter pills (`All`, `MERN Stack`, `Next.js Full Stack`, `Backend & APIs`), progress indicator, mouse drag-to-scroll, keyboard arrow support, and browser-frame UI previews.
- **Interactive Blog & Case Studies** — Bento grid of Full-Stack / MERN engineering notes with an accessible article reader modal.
- **Interactive Contact Panel** — Direct email with 1-click copy, frosted toast notifications, live **Dhaka (`GMT+6`)** local clock, and validated contact form with confirmation state.
- **Floating UX Polish** — Smart `"Open to Full-Stack roles"` chip and circular **Back-to-Top** button with a live SVG scroll-progress ring.

---

## 🛠 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js 16.5 (App Router, Turbopack), React 19 |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/turbopack`, `@custom-variant dark`) |
| **Typography** | `Bricolage Grotesque`, `Instrument Sans`, `Great Vibes` via `next/font/google` |
| **Animation** | HTML5 Canvas 2D API, IntersectionObserver, CSS Keyframes |
| **Linting & Quality** | ESLint 10 (`eslint-config-next`), TypeScript strict typechecking |

---

## 📁 Project Structure

```text
my-portfolio/
├── public/
│   └── images/
│       ├── hero-avatar.jpg              # Hero & About developer portrait
│       └── experience-dev.jpg           # Work Experience desk illustration
└── src/
    ├── app/
    │   ├── globals.css                  # Minimal Tailwind v4 entry, dark variant & keyframes
    │   ├── layout.tsx                   # Google Fonts, metadata & theme root
    │   └── page.tsx                     # Home entry combining background + shell
    ├── config/
    │   ├── site.ts                      # Hero copy, nav links & social profiles (EN / BN)
    │   └── portfolio.ts                 # About, ZSI.AI Experience, Skills, Projects, Blog, Contact (EN / BN)
    ├── lib/
    │   └── theme.ts                     # Persistent Dark/Light external store
    └── components/
        ├── PortfolioShell.tsx           # ScrollSpy, Ctrl+K shortcut, locale & theme orchestration
        ├── background/
        │   └── SnowfallBackground.tsx   # 60 FPS theme-aware crystalline canvas animation
        ├── header/
        │   ├── Header.tsx               # Sticky frosted-glass navigation bar
        │   ├── Logo.tsx                 # OH monogram with twinkling string lights
        │   ├── NavLinks.tsx             # Desktop nav & mobile slide menu
        │   ├── ThemeToggle.tsx          # Dark / Light mode toggle button
        │   ├── LanguageMenu.tsx         # EN / বাংলা dropdown switcher
        │   └── CommandPalette.tsx       # Ctrl+K / Cmd+K fuzzy command menu
        ├── home/
        │   ├── HomeHero.tsx             # Hero section wrapper
        │   ├── HeroContent.tsx          # Display heading, MERN tagline & CTA buttons
        │   ├── HeroVisual.tsx           # Parallax portrait & seasonal script greeting
        │   ├── SocialDock.tsx           # Rounded social pill with tooltips
        │   └── HireChip.tsx             # Floating bottom-left availability chip
        ├── about/
        │   └── AboutSection.tsx         # Framed portrait, bio & highlight metrics
        ├── experience/
        │   ├── ExperienceSection.tsx    # Work Experience showcase + Education timeline
        │   ├── ExperienceVisualCard.tsx # Left showcase card with illustration & ZSI.AI highlight
        │   ├── ExperienceDetails.tsx    # Right panel with responsibilities & tech badges
        │   ├── TimelineRail.tsx         # Scroll-filled gradient timeline rail
        │   └── TimelineCard.tsx         # Expandable accordion timeline card
        ├── skills/
        │   ├── SkillsSection.tsx        # 2×2 Skills Bento Grid section
        │   ├── SkillCategoryCard.tsx    # Category container with watermark icon
        │   ├── SkillTile.tsx            # Individual technology tile
        │   └── SkillIcons.tsx           # 26 custom brand SVG icons + category icons
        ├── projects/
        │   ├── ProjectsSection.tsx      # Filter pills + drag/arrow carousel
        │   ├── ProjectCard.tsx          # Browser-frame project card
        │   └── ProjectPreview.tsx       # Custom UI preview artwork per project
        ├── blog/
        │   ├── BlogSection.tsx          # Bento grid of Full-Stack engineering notes
        │   └── BlogModal.tsx            # Accessible article reader modal
        ├── contact/
        │   ├── ContactSection.tsx       # Gradient contact panel
        │   ├── ContactInfo.tsx          # Direct email, 1-click copy & live Dhaka clock
        │   └── ContactForm.tsx          # Validated message form & sent state
        ├── footer/
        │   └── Footer.tsx               # Brand, social row, quick links & copyright
        ├── icons/
        │   └── Icons.tsx                # Shared UI, social & flag SVG icons
        └── ui/
            ├── Reveal.tsx               # IntersectionObserver scroll-reveal wrapper
            ├── BackToTop.tsx            # Floating button with SVG scroll-progress ring
            └── Toast.tsx                # Frosted glass toast notification
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `20+`
- **npm** (or `pnpm` / `yarn`)

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/ovijet/my-portfolio.git
cd my-portfolio

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server with Turbopack |
| `npm run build` | Builds the optimized production bundle |
| `npm run start` | Runs the production server locally |
| `npm run lint` | Runs ESLint across the project |

---

## 🎨 Customization

All portfolio content is centralized and strongly typed so updates take seconds:

- **Name, Hero Copy, Nav & Social Links:** Edit `src/config/site.ts`
- **About, ZSI.AI Experience, Education, Skills, Projects, Blog & Contact:** Edit `src/config/portfolio.ts`
- **Avatar & Illustrations:** Replace `public/images/hero-avatar.jpg` or `public/images/experience-dev.jpg`
- **Theme Colors:** Adjust Tailwind classes across components or fonts/keyframes in `src/app/globals.css`

---

## ☁️ Deployment

The easiest way to deploy this Next.js portfolio is on **[Vercel](https://vercel.com)**:

1. Push this repository to GitHub.
2. Import the repository in the Vercel dashboard.
3. Click **Deploy** — Next.js 16 + Turbopack is auto-detected with zero extra configuration.

---

## 👤 Author

**Ovijit Halder** — Full Stack & MERN Stack Developer

- GitHub: [github.com/ovijet](https://github.com/ovijet)
- LinkedIn: [linkedin.com/in/ovijit-halder-1b26a9252](https://www.linkedin.com/in/ovijit-halder-1b26a9252/)
- WhatsApp: [+880 1857-979055](https://wa.me/8801857979055)
- Facebook: [facebook.com/ovijit143](https://www.facebook.com/ovijit143)
- Email: `ovijethalder143@gmail.com`
- Focus: `MongoDB` • `Express.js` • `React` • `Next.js` • `Node.js` • `TypeScript`

---

<div align="center">
  <sub>Built with Next.js, TypeScript & Tailwind CSS v4.</sub>
</div>
