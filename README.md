# Venkatesan C — Personal Portfolio

A modern, dark-first, responsive personal portfolio built with **React.js**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **React Router**.

## Features

- **Dark / Light Theme Toggle** persisted in `localStorage`
- **Page Entrance Loader** & **GPU-Accelerated Custom Cursor** (desktop fine pointers)
- **Sticky Glassmorphic Navbar** with active section tracking & mobile drawer
- **Hero Section** with animated background orbs, grid surface, portrait showcase & dual CTAs
- **About Section** with career bio, metrics, core strengths & downloadable PDF resume (+ preview modal)
- **Interactive Skills Matrix** filterable across all 6 disciplines (Frontend, Backend, Languages, Database, Tools, UI/UX)
- **Project Showcase** with category filters, interactive Live Demo modal, GitHub links & dedicated `/projects/:slug` case study routes
- **Experience Timeline** & **Education / Certifications / Achievements**
- **Contact Form** with client-side validation, copyable email & confirmation state
- **Scroll-Progress Back-to-Top Button** & WCAG / `prefers-reduced-motion` support

## Project Structure

```text
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── Venkatesan_C_Resume.pdf
│   └── images/
└── src/
    ├── components/
    │   ├── common/
    │   ├── layout/
    │   └── sections/
    ├── context/
    │   └── ThemeContext.jsx
    ├── data/
    │   └── portfolioData.js
    ├── pages/
    │   ├── HomePage.jsx
    │   ├── ProjectDetailPage.jsx
    │   └── NotFoundPage.jsx
    ├── App.jsx
    ├── index.css
    └── main.jsx
```

## Setup & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```
