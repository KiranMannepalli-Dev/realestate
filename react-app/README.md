# NOVERA — TRUE REALITY (React + Vite)

React.js version of the **NOVERA — TRUE REALITY** Hyderabad real estate website.  
The original static HTML/CSS/JS site in `c:\venky\` remains untouched as a backup.

## Structure
```text
react-app/
├── public/
│   ├── images/          # Logos, hero backgrounds, Hyderabad stills, brochure photos
│   ├── videos/          # Site walkthrough & drone videos
│   ├── docs/            # Vaarahi Suvarna Sampada official PDF leaflet
│   └── styles/
│       ├── home.css     # Home page scroll-ride stylesheet (isolated per route)
│       └── pages.css    # Unified light sky-white editorial stylesheet
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── FloatingContact.jsx
│   │   ├── HeroControls.jsx
│   │   ├── DarkCta.jsx
│   │   ├── Lightbox.jsx
│   │   └── Layout.jsx
│   ├── data/
│   │   └── projects.js  # Verified brand, approval logos & all 6 plot ventures
│   ├── lib/
│   │   └── initHomeScroll.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── PlotsPage.jsx
│   │   ├── ProjectDetailPage.jsx
│   │   ├── FlatsPage.jsx
│   │   ├── VillasPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── AboutPage.jsx
│   │   └── NotFoundPage.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Run Locally
```bash
cd c:\venky\react-app
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

Outputs a static `dist/` folder ready for Vercel, Netlify, or GitHub Pages.
