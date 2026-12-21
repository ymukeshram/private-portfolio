<div align="center">

# ✨ MUKESH.RAM — 3D Interactive Portfolio

**A sleek, dark-mode personal portfolio for Yenduri Mukesh Ram — Data Science Undergraduate & AI Enthusiast — powered by React, TypeScript, Three.js, and Firebase.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=00f2ff)](https://private-portfolio-seven.vercel.app/)
[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-3D_Starfield-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore_%26_Auth-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)

[View Live Site](https://private-portfolio-seven.vercel.app/) · [Explore Projects](https://github.com/ymukeshram/private-portfolio) · [Contact](mailto:Ymukeshram@gmail.com)

</div>

---

## 🌌 Overview

**MUKESH.RAM** is an interactive, real-time portfolio built to showcase AI, Data Science, and full-stack engineering work without clutter or waiting screens. Every route renders immediately over a persistent, mouse-reactive **3D Three.js starfield**, paired with **neon-cyan (`#00f2ff`) glassmorphism** and live **Firebase Firestore** content management.

---

## ⚡ Key Highlights

- **Zero-Delay Instant Navigation** — No splash screens or scroll-locked reveals; sections and pages mount immediately, and the 3D starfield stays mounted across route transitions.
- **Interactive 3D Starfield (`BackgroundParticles`)** — A 7,000-star WebGL canvas built with `@react-three/fiber` and `@react-three/drei` that rotates continuously and reacts smoothly to cursor movement.
- **Real-Time Firebase CMS (`/admin`)** — Live `onSnapshot` listeners sync **Skills**, **Projects**, **Internships**, **Certifications**, and **Achievements** directly from Firestore, with a dedicated `/admin` CRUD dashboard protected by Firebase Auth.
- **Searchable Certifications Hub** — Filter 27+ industry & academic certifications (Microsoft, Cisco, ServiceNow, HackerRank, Accenture, and more) in real time by name or issuer.
- **Dual-Row Technical Arsenal Marquee** — Opposing infinite-scroll skill bands on the home page plus a full categorized grid on `/skills`.
- **Responsive Glassmorphic UI** — Custom `#050505` dark theme, Space Grotesk & Inter typography, animated gradient text, and mobile-friendly navigation.

---

## 🗺️ Routes & Pages

| Route | View | Description |
| :--- | :--- | :--- |
| `/` | **Portfolio** | Hero (with typewriter roles & resume download), About, Skills Marquee, Journey/Internships/Achievements Timeline, and Contact |
| `/skills` | **Skills** | Full technical skills grid synced with Firestore |
| `/projects` | **Projects** | Featured AI, automation, and full-stack projects with tech tags & links |
| `/internships` | **Internships** | Detailed internship roles, technologies, and experience certificates |
| `/certifications` | **Certifications** | Searchable & issuer-filterable certification gallery |
| `/achievements` | **Achievements** | Awards, milestones, and proof links |
| `/admin` | **Admin Panel** | Authenticated CRUD dashboard for managing portfolio content |

---

## 🛠️ Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Core** | React 19, TypeScript 5.8, Vite 6, React Router DOM 6 |
| **3D Graphics** | Three.js, React Three Fiber, `@react-three/drei` |
| **Styling & Motion** | Tailwind CSS v4, Framer Motion, Lucide React, `clsx`, `tailwind-merge` |
| **Backend & Auth** | Firebase (Firestore real-time listeners + Authentication) |
| **Deployment** | Vercel (`vercel.json` SPA rewrites) |

---

## 📁 Project Architecture

```text
├── firebase-applet-config.json   # Firebase client configuration
├── firebase-blueprint.json       # Firestore schema blueprint
├── firestore.rules               # Firestore security rules
├── vercel.json                   # Vercel SPA routing rewrites
├── index.html                    # HTML entry point
├── package.json                  # Scripts & dependencies
├── public/                       # Static assets (avatar, resume PDFs)
└── src/
    ├── main.tsx                  # React root mount
    ├── App.tsx                   # Persistent 3D background & router
    ├── index.css                 # Theme tokens, glass & neon utilities
    ├── lib/
    │   └── firebase.ts           # Firebase app, Firestore & Auth setup
    ├── components/
    │   ├── BackgroundParticles.tsx   # Mouse-reactive 3D starfield
    │   ├── Navbar.tsx                # Floating glass navigation bar
    │   ├── Hero.tsx                  # Typewriter intro, 3D-ring avatar & resume CTA
    │   ├── About.tsx                 # Bio & project counter
    │   ├── Skills.tsx                # Dual-direction marquee band
    │   ├── Projects.tsx              # Project cards with hover animations
    │   ├── Timeline.tsx              # Education, internships & achievements timeline
    │   ├── InternshipsSection.tsx    # Detailed internship cards
    │   ├── CertificationsSection.tsx # Search & issuer-filtered certificates
    │   └── Contact.tsx               # Contact details & social links
    └── pages/
        ├── Portfolio.tsx         # Main landing page
        ├── Skills.tsx            # Dedicated skills page
        ├── Projects.tsx          # Dedicated projects page
        ├── Internships.tsx       # Dedicated internships page
        ├── Certifications.tsx    # Dedicated certifications page
        ├── Achievements.tsx      # Dedicated achievements page
        └── Admin.tsx             # Authenticated admin CMS
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** `18+` and **npm**

### 1. Clone the repository
```bash
git clone https://github.com/ymukeshram/private-portfolio.git
cd private-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the development server
```bash
npm run dev
```
Open **http://localhost:3000** in your browser.

### 4. Build & Type-Check
```bash
npm run lint     # Run TypeScript type check (tsc --noEmit)
npm run build    # Build production bundle into dist/
npm run preview  # Preview the production build locally
```

---

## 🌐 Deployment

Configured for seamless deployment on **Vercel** via [`vercel.json`](./vercel.json), which handles client-side routing for all React Router paths.

---

## 📬 Connect with Me

- **Email:** [Ymukeshram@gmail.com](mailto:Ymukeshram@gmail.com)
- **GitHub:** [@ymukeshram](https://github.com/ymukeshram)
- **LinkedIn:** [mukesh-yenduri](https://linkedin.com/in/mukesh-yenduri)
- **Location:** Hyderabad, India

---

<div align="center">
  <sub>Built with ❤️ by <strong>Yenduri Mukesh Ram</strong></sub>
</div>
