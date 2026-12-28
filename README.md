# Aditya Jaiswal: portfolio

React, Vite and Framer Motion. Styles are plain CSS.

**Just want to look at it?** Double-click `OPEN-ME.html`.

```bash
npm install
npm run dev            # work on it locally
npm run lint           # code check
npm run build          # the site to deploy, in dist/
npm run build:single   # one file that opens with a double click, in dist-single/
```

| To change | Edit |
| --- | --- |
| Your email | `.env` |
| All text, projects, links, skills and where you used them | `src/content.js` |
| Services, the Purakam case study and the three live products (Dev view) | `services`, `caseStudy` and `deliveries` in `src/content.js` |
| The four result tiles (Data view) | `src/components/Experience.jsx` |
| Colours and type | the top of `src/styles.css` |
| The ink spread | `src/ink.js` |
| The opening counter | `src/components/Intro.jsx` |
| Particle logo and venom | `src/components/HeroFx.jsx`, `src/particles.js` |
| Icon menu | `src/components/Nav.jsx` |
| Liquid headings and section edges | `src/components/Title.jsx`, `src/components/Tide.jsx` |
| Skills you can throw | `src/useLooseChips.js` |
| Phone effects: taps, tilt, lit rows | `src/touch.js` |
| Service drawings | `src/components/ServiceArt.jsx` |
| DayFlow installing itself | `src/components/Install.jsx` |
| Logo at the end of the page | `src/components/LogoField.jsx` |
| Text decoder | `src/components/Decode.jsx` |
| The scroll story | `src/components/Explode.jsx` |
| Drawn charts | `src/components/Covers.jsx`, `Dashboard.jsx` |
| Title and link preview | `index.html` |

The BI and data resume is the only one on the site. It shows only in the Data view.

The opening plays once per visit, can be skipped, and is off for people who ask for less motion.

## Two links

- Hiring teams: https://jaiswaladitya.vercel.app
- Freelance clients: https://jaiswaladitya.vercel.app/?view=dev
