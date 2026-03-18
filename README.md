# Pinnacle – Premium Website Template

A modern, high-converting landing page template built with **Next.js (App Router)**, **React**, and **Tailwind CSS**. Designed for service-based businesses.

![Preview](https://github.com/user-attachments/assets/3a453e4b-aa14-402c-916a-c3d48c2f97f0)

## Sections

- **Navbar** – fixed, responsive navigation with mobile menu
- **Hero** – headline, subheadline, dual CTA buttons, social-proof metrics
- **Services** – 6-card service grid with icons and hover effects
- **Process** – numbered step-by-step how-it-works section
- **Testimonials** – 6-card testimonial grid with star ratings
- **FAQ** – accessible accordion with smooth expand/collapse
- **CTA** – full-width call-to-action with background decoration
- **Footer** – multi-column link layout with social icons

## Tech Stack

- [Next.js 16](https://nextjs.org) – App Router, static generation
- [React 19](https://react.dev) – Server and Client Components
- [Tailwind CSS v4](https://tailwindcss.com) – utility-first styling
- TypeScript – full type safety
- Zero extra dependencies (no icon libraries, no component kits)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Folder Structure

```
src/
├── app/
│   ├── globals.css       # global styles & Tailwind import
│   ├── layout.tsx        # root layout with metadata
│   └── page.tsx          # page that composes all sections
└── components/
    ├── sections/         # full-page sections
    │   ├── Navbar.tsx
    │   ├── Hero.tsx
    │   ├── Services.tsx
    │   ├── Process.tsx
    │   ├── Testimonials.tsx
    │   ├── FAQ.tsx
    │   ├── CTA.tsx
    │   └── Footer.tsx
    └── ui/               # primitive UI components
        ├── Button.tsx
        └── SectionLabel.tsx
```

## Customization

All content (copy, colors, links) lives inside each section component as plain arrays/objects — easy to replace for any industry. The indigo color palette can be swapped globally by changing `indigo` references in Tailwind utility classes.

## Deploy

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)
