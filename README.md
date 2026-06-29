# Saimrunal Chappidi — Next.js Resume

A single-page resume built with **Next.js (App Router)** and styled exclusively with **Tailwind CSS** utility classes. Built for ISM 3232 — Module 1 Assignment.

---

## How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

To create a production build:

```bash
npm run build
npm run start
```

---

## Features Implemented

### Checklist

- [x] Next.js project scaffolded with App Router via `create-next-app`
- [x] Tailwind CSS enabled and configured
- [x] Dev server runs with `npm run dev` — no errors or console warnings
- [x] All resume content lives in `src/app/page.js`
- [x] Real personal information used — no placeholder text
- [x] Semantic HTML elements used throughout (`<main>`, `<header>`, `<section>`, `<article>`, `<address>`, `<footer>`, `<h1>`–`<h3>`)
- [x] Logical heading hierarchy (`<h1>` for name, `<h2>` for section titles, `<h3>` for entries)
- [x] All links have descriptive labels and proper `href` values
- [x] All styling done with Tailwind utility classes via `className` — zero custom CSS rules in `globals.css`
- [x] Clean, readable layout at standard desktop viewport
- [x] `globals.css` retains only the three Tailwind directives
- [x] Default Next.js boilerplate removed from `page.js`

### Resume Sections

- [x] Header — name, location, email, phone
- [x] Education — USF, B.S. BAIS, Cybersecurity concentration, GPA
- [x] Experience — One Attain Inc. (Data Analyst Intern), Gifu University (Study Abroad), Kumon (Tutor)
- [x] Projects — Accenture Design Thinking Workshop
- [x] Skills — pill-style tags for all technical skills

---

## Project Structure

```
nextjs-resume/
├─ src/
│  └─ app/
│     ├─ page.js        ← entire resume
│     ├─ layout.js      ← root layout with metadata
│     └─ globals.css    ← Tailwind directives only
├─ public/
├─ .eslintrc.json
├─ .gitignore
├─ next.config.js
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
└─ README.md
```

---

## Known Issues / Limitations

- No dark mode support (out of scope for this assignment).
- Page is optimized for desktop viewports; mobile layout is functional but not the primary target per assignment spec.
- Profile photo not included as none was provided in source materials.

---

## Tech Stack

| Tool | Version |
|------|---------|
| Next.js | 14.x (App Router) |
| React | 18.x |
| Tailwind CSS | 3.x |
| Node.js | ≥ 18.x recommended |
