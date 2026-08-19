# Portfolio

A clean, minimal portfolio built with React, React Router, and Tailwind CSS v4.

## Run it locally

```bash
npm install
npm run dev
```

Then open the URL it prints (usually http://localhost:5173).

To build for deployment:

```bash
npm run build
```

This outputs static files to `dist/` — deployable as-is to Vercel, Netlify, GitHub Pages, or any static host.

## Where to edit things

Everything you need to personalize lives in one place:

- **`src/data/profile.js`** — your name, title, pitch, about text, skills, highlights, certifications, socials, and resume link. Start here.
- **`src/data/projects.js`** — your projects. Add a new object to the array to add a project card; the featured one shows on the home page too.
- **`src/data/blog.js`** — your blog/writeup links. Add an object per post (title, summary, url, platform, optional image).

Pages themselves are in `src/pages/`, shared UI (nav, footer, section wrapper, tag pill) in `src/components/`.

## Resume file

Drop your resume PDF at `public/resume.pdf` — the "Download Resume" buttons already point at `/resume.pdf`. Update `resumeUrl` in `profile.js` if you name it differently or host it elsewhere.

## Contact form

The contact form currently opens the visitor's email client with a pre-filled message (no backend needed). If you'd rather it send directly, wire it up to a service like [Formspree](https://formspree.io) — swap the `handleSubmit` in `src/pages/Contact.jsx` for a `fetch` POST to your form endpoint.
