# NOVERA — TRUE REALITY

Luxury real estate website for **NOVERA — TRUE REALITY** (Hyderabad), showcasing HMDA, DTCP & TG RERA approved open plots and independent duplex villas across Hyderabad's fastest-growing corridors.

## Contact Details
- **Director**: D. Venkatesh
- **Phone**: +91 8897901867 · +91 9160001840
- **Email**: Venkeyyadav7473@gmail.com
- **Office**: 404, 5th Floor, Ganesha Towers, Road No. 7, Balaji Nagar Colony, Nizampet, Hyderabad, Telangana – 500090.

---

## File Architecture

```text
novera-true-reality/
├── index.html                        # Home page (scroll-driven hero & finale)
├── .gitignore                        # Git ignore rules
├── README.md                         # Project documentation & architecture
│
├── pages/
│   ├── plots.html                    # Open Plots hub (6 featured ventures + 5 approval logos)
│   ├── villas.html                   # Villas listing (G+2 Duplex House, 160 sq.yds)
│   ├── contact.html                  # Contact details + WhatsApp site-visit inquiry form
│   ├── elite-future-county.html      # Elite Future County — Yacharam (28 Acres)
│   ├── suvarna-sampada.html          # Vaarahi Suvarna Sampada — Shadnagar (94 Plots)
│   ├── royal-paradise.html           # Royal Paradise — Indresham (110 Plots)
│   ├── magadha.html                  # Magadha — Kadthal, Srisailam Highway
│   ├── kadthal-madaram.html          # Kadthal Open Plots — Maqtha Madaram (LP 22/2023/H)
│   └── sri-lakshmi-nagar.html        # Sri Lakshmi Nagar — Yacharam NH-565 (124 Plots)
│
├── css/
│   ├── home.css                      # Styles for index.html (embedded fonts, hero & finale)
│   └── pages.css                     # Shared White / Light Beige / Gold luxury theme for all pages/
│
├── js/
│   ├── home.js                       # Scroll ride engine & animations for index.html
│   └── pages.js                      # Shared mobile menu, gallery lightbox & WhatsApp form logic
│
└── public/
    ├── images/                       # All 34 images, logos, brochures & layout plans
    ├── videos/                       # All 8 site walkthrough & drone tour videos
    └── docs/                         # Official project PDF brochure (Leaflet)
```

---

## Tech Stack
- **HTML5 / CSS3 / Vanilla JavaScript** (no build step or frameworks required)
- **Typography**: `Cormorant Garamond` (Display/Headings) + `Plus Jakarta Sans` (UI/Body) on interior pages; embedded `Playfair Display` + `Montserrat` on the home hero
- **Theme**: Solid White & Light Beige (`#ffffff → #f9f5ec → #efe6d5`) with Champagne Gold (`#b8924a` / `#967332`), zero glassmorphism, `5px` radius cards

## Upload to GitHub
```bash
git init
git add .
git commit -m "Initial commit: NOVERA True Reality website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

> **Note**: All files are under GitHub's 100 MB per-file limit (largest video is ~29.6 MB), so they push directly with standard Git.
