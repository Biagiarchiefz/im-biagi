# Biagi Archie Fais — Personal Portfolio

[![Live Site](https://img.shields.io/badge/live-biagi.kodingin.id-7E62F3?style=flat-square)](https://biagi.kodingin.id)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

My personal portfolio website. I'm an Informatics Engineering student at Pasundan University and an aspiring full-stack developer. This site shows my projects and how to reach me. I designed and built it myself, and I keep improving it as I learn.

**🔗 Live:** [biagi.kodingin.id](https://biagi.kodingin.id)

![Portfolio preview](public/og-image.jpg)

---

## ✨ Features

- **Bilingual (English / Indonesian).** A language switcher in the navbar changes all page text. The choice is remembered in the browser.
- **Project showcase.** Each project has a card and its own detail page with a description, tech stack, source code link, and live demo link.
- **Pre-rendered pages (SSG).** Every page is built as static HTML at build time, then becomes a normal React app in the browser. Pages load fast and work for search engines.
- **SEO and link previews.** Each page has its own title, description, Open Graph and Twitter Card tags, plus JSON-LD structured data. A sitemap is generated on every build. Shared links on WhatsApp and LinkedIn show a proper preview.
- **Responsive design.** Separate layouts for mobile and desktop, including a full-screen mobile menu.
- **Animations.** Sections fade in on scroll. Animations are reduced on mobile and respect the "reduce motion" accessibility setting.
- **Interactive ASCII portrait.** The About Me photo is drawn as ASCII art on a `<canvas>` and reacts to the mouse.
- **Optimized images.** Images are resized to several widths and converted to WebP at build time, so phones download smaller files.

## 🛠️ Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 19, TypeScript |
| Build tool | Vite 7 |
| Styling | Tailwind CSS v4 |
| Routing & SSG | React Router v7, vite-react-ssg |
| Animation | Motion (`motion/react`) |
| Images | vite-imagetools (WebP and responsive `srcset`) |
| Icons | lucide-react |
| Deployment | Vercel |

## 💡 What I Learned Building This

- **Static pre-rendering and hydration.** I moved the site from a plain single-page app to pre-rendered pages. Along the way I debugged hydration mismatches: the page rendered twice below the footer, or showed a black screen on first load. I fixed them by keeping the first browser render identical to the build output.
- **Internationalization without a library.** I built the English/Indonesian switch with React Context and typed translation objects (`Localized<T>`), so a missing translation is a TypeScript error.
- **SEO for a React app.** I learned why meta tags need to be in the static HTML for social media previews, and how to generate a sitemap and structured data.
- **Performance.** I used responsive images, code-splitting per page, and lazy loading for content below the fold.
- **Code organization.** Code is grouped by feature, and content is data-driven, so adding a project means editing a data file, not the page layout.

## 📁 Project Structure

```
src/
├── features/              # one folder per page/feature
│   ├── home/              # hero, About Me, ASCII portrait
│   ├── projects/          # project list, detail page, project data
│   ├── contact/
│   └── live-demo/         # fallback page when a demo isn't hosted
├── shared/                # code used by more than one feature
│   ├── components/        # Navbar, Footer, Seo, LanguageSwitcher, ...
│   ├── i18n/              # language context, hook, and types
│   ├── config/site.ts     # site-wide SEO settings
│   └── ...
├── routes.tsx             # route definitions
├── App.tsx                # root layout (navbar, page, footer)
└── main.tsx               # app entry (SSG + hydration)
```

## 🚀 Getting Started

**Requirements:** Node.js 20.19 or newer (required by Vite 7) and npm.

```bash
git clone https://github.com/Biagiarchiefz/hello-im-biagi.git
cd hello-im-biagi
npm install        # also applies a small patch via patch-package
npm run dev        # start the dev server at http://localhost:5173
```

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Generate the sitemap, type-check, and pre-render every page to static HTML in `dist/` |
| `npm run preview` | Serve the built `dist/` folder locally |
| `npm run lint` | Run ESLint |

### Adding a New Project

1. Add the project to `src/features/projects/data/projects.tsx`, with an English (`en`) and Indonesian (`id`) description.
2. Add its id to `ssgOptions.includedRoutes` in `vite.config.ts`, so its detail page is pre-rendered.
3. Add its id to `scripts/generate-sitemap.mjs`, so it appears in the sitemap.

## 📬 Contact

- **Email:** [biagiiarchie@gmail.com](mailto:biagiiarchie@gmail.com)
- **LinkedIn:** [linkedin.com/in/biagiarchiefz](https://www.linkedin.com/in/biagiarchiefz/)
- **GitHub:** [github.com/Biagiarchiefz](https://github.com/Biagiarchiefz)
- **Dribbble:** [dribbble.com/Biagii](https://dribbble.com/Biagii)

I'm open to internships and junior roles in frontend, backend, or full-stack development.
