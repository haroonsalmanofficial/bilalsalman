# Bilal Salman Portfolio
## Photo
Put the photo at `public/images/bilal-salman.jpg` (portrait, 4:5 is best). Until then, "BS" is shown.
## Run
Install Node.js 20+, then: `npm install`, `npm run dev`. Production check: `npm run build`.
## GitHub
Create an empty repository on github.com, then:
`git init && git add . && git commit -m "Portfolio" && git branch -M main && git remote add origin YOUR_REPO_URL && git push -u origin main`
## Vercel
vercel.com > Add New > Project > import the repository > Framework: Vite > Deploy.
## Edit
Text and samples: `src/data.ts`. CV: replace `public/Bilal_Salman_CV.pdf`.
## Report
Done: all requested sections, WhatsApp and email links, CV PDF, photo fallback, mobile menu, SEO tags. Plain CSS is used; no Framer Motion.
Checked: npm install, npm run build, CV is a 1-page PDF.
Not tested: browser layouts at each width, console, keyboard use, live WhatsApp/email/download clicks, Vercel deploy. Add an og:image after deploying if wanted.

## Redesign report (version 2; replaces the notes above on design and testing)
New: dark premium design, Framer Motion animations, animated hero, floating cards, scroll progress, active nav indicator, interactive skill tabs, Word/Excel/data mockups, demo gallery, timeline, workflow, FAQ accordion, reduced-motion support.
Tested in headless Chromium: horizontal overflow at 7 widths, mobile menu, console, photo placeholder, CV file response, link addresses. Not tested: real phones, Safari/Firefox, keyboard-only use, live WhatsApp/email, Vercel.
