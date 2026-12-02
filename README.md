# Parth Sharma — Full Stack Java Developer Portfolio

A clean, dark-mode developer portfolio built with Next.js 14, TypeScript, and Tailwind CSS. Showcases Full Stack Java engineering (Java 21, Spring Boot, React.js, MongoDB, Redis, AWS), startup experience at AetherAI Technologies, featured SaaS projects, and a password-protected Owner Resume Manager.

---

## ⚡ Features

- **Full Stack Java Focus**: Highlights Java 21, Spring Boot 3, Spring Security, React.js, MongoDB Atlas, Redis caching, AWS deployments, and automated JUnit + Playwright testing.
- **Interactive Hero Blueprint**: Toggleable Full-Stack Stack Flow and Track Record snapshot right in the hero.
- **Password-Protected Resume Manager**: Owner-only modal (accessible via the Resume section, Footer, or `⌘K` / `Ctrl+K`) authenticated with `ADMIN_EMAIL` + `ADMIN_PASSWORD` and `HttpOnly` HMAC session cookies to publish a new ImageKit resume PDF URL live across the entire site.
- **Filterable Skills Matrix**: Interactive category filter across Backend, Frontend, Data & Security, and Cloud/Testing/AI.
- **Project Case Studies**: Detailed interactive modals covering REST API counts, challenges solved, architecture, and live demos.
- **Developer Command Palette (`⌘K` / `Ctrl+K`)**: Quick navigation, instant resume download/view, email copy, and owner login.

---

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router + API Routes)
- **Language**: TypeScript
- **Styling**: Tailwind CSS & custom glassmorphism utilities
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Contact**: EmailJS Browser SDK

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or 20.x LTS
- npm

### Installation & Environment Variables

```bash
git clone https://github.com/parthsharma1-art/Portfolio.git
cd Portfolio
npm install
```

Create `.env.local` in the root directory (based on `.env.example`):

```env
# Default Resume ImageKit URL
NEXT_PUBLIC_SOFTWARE_DEVELOPER_RESUME_URL=https://ik.imagekit.io/xuh3db9z6/Parth_Sharma_Software_Developer_Resume.pdf

# Owner Authentication for the Resume Manager
ADMIN_EMAIL=parthsharma2640@gmail.com
ADMIN_PASSWORD=your_strong_secret_password
ADMIN_SESSION_SECRET=optional_random_32_char_secret

# Persistent Storage for Vercel Serverless (choose one)
# Option 1 (Recommended): Upstash Redis REST API
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Option 2: GitHub Gist API
GITHUB_GIST_ID=
GITHUB_TOKEN=
```

> **Note on Persistence**: Locally (`npm run dev`), updates made via the Owner Resume Manager are saved to `data/resume-config.json`. On Vercel production, configure either Upstash Redis (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`) or a GitHub Gist (`GITHUB_GIST_ID` + `GITHUB_TOKEN`) in your Vercel Project Environment Variables so updates persist globally for all visitors.

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📦 Production Build

```bash
npm run build
npm run start
```
