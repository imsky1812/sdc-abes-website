<div align="center">

# 🚀 SDC ABES — Software Development Club Website

### **ABES Engineering College, Ghaziabad**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-violet?style=for-the-badge)](LICENSE)

*Build. Innovate. Lead.*

</div>

---

## 📖 About

This is the official website for the **Software Development Club (SDC)** of ABES Engineering College, Ghaziabad. It showcases the club's projects, team, events, and mission — built entirely with vanilla HTML, CSS, and JavaScript.

---

## ✨ Features

- 🎨 **Premium dark-themed UI** — glassmorphism cards, gradient accents, animated blobs
- 🖥️ **Fully responsive** — mobile-first, works on all screen sizes
- ⚡ **Zero dependencies** — pure HTML5, CSS3, and vanilla JS (no frameworks, no libraries)
- 🎬 **Scroll animations** — IntersectionObserver-powered reveal effects
- 🔢 **Animated stat counters** — eased number animations on scroll
- ♾️ **Infinite CSS marquee** — tech-stack ticker that pauses on hover
- 🔍 **Project filtering & search** — live filter by tech stack + keyword search
- ♿ **Accessible** — semantic HTML5, ARIA labels, keyboard navigation, `prefers-reduced-motion` support
- 📂 **Multi-page** — Home, Projects, and Team pages

---

## 🗂️ Project Structure

```
sdc-abes/
├── index.html                  # Main homepage
├── pages/
│   ├── projects.html           # Full projects listing (12 cards, filter + search)
│   └── team.html               # Full team page (16 members, 3 departments)
└── assets/
    ├── css/
    │   ├── variables.css       # Design tokens (colors, spacing, fonts)
    │   ├── reset.css           # CSS reset + base styles
    │   ├── typography.css      # Google Fonts, type scale, gradient text
    │   ├── layout.css          # Grid, flexbox, container utilities
    │   ├── navbar.css          # Sticky navbar + hamburger menu
    │   ├── hero.css            # Hero section + blob animations
    │   ├── about.css           # About section + stat counter cards
    │   ├── features.css        # "What We Do" glassmorphism cards
    │   ├── projects.css        # Project grid + filter bar + search
    │   ├── team.css            # Team cards + CSS gradient avatars
    │   ├── events.css          # Alternating timeline
    │   ├── techstack.css       # Infinite marquee
    │   ├── cta.css             # Gradient-border CTA card
    │   ├── footer.css          # Footer layout + socials
    │   └── animations.css      # All @keyframes + scroll-reveal states
    └── js/
        ├── navbar.js           # Scroll hide/show, hamburger, active links
        ├── counter.js          # Animated stat counters (rAF + easing)
        ├── scroll-reveal.js    # IntersectionObserver reveal + stagger
        └── main.js             # Entry point — initialises all modules
```

---

## 🚀 Getting Started

No build step required. Just open `index.html` directly in any modern browser:

```bash
# Clone the repo
git clone https://github.com/imsky1812/sdc-abes-website.git
cd sdc-abes-website

# Open in browser
start index.html        # Windows
open index.html         # macOS
xdg-open index.html     # Linux
```

> **Tip:** For the best experience (especially if you plan to extend with JS modules), serve via a local dev server:
> ```bash
> npx serve .
> # or
> python -m http.server 8000
> ```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 (semantic) |
| Styling | Vanilla CSS3 (custom properties, grid, flexbox) |
| Fonts | Google Fonts — Inter, Space Grotesk |
| Scripting | Vanilla JavaScript (ES6, IntersectionObserver, rAF) |
| Icons | Inline SVG (zero external deps) |
| Build | None — static files only |

---

## 📄 Pages

### 🏠 Home (`index.html`)
- **Hero** — animated gradient blobs, floating tech badges, CTA buttons
- **About** — two-column layout with animated stat counters (50+ Projects, 200+ Members, 30+ Events)
- **What We Do** — three glassmorphism feature cards
- **Featured Projects** — 6-card grid preview
- **Meet the Team** — 8-member preview grid
- **Events Timeline** — alternating left/right timeline
- **Tech Stack Marquee** — infinite scrolling ticker
- **CTA** — gradient-border join section
- **Footer** — links, social icons, contact

### 📁 Projects (`pages/projects.html`)
- 12 project cards with GitHub and Live Demo links
- **8 filter buttons** — All, React, Next.js, Python, Node.js, Flutter, Firebase, AI/ML, MongoDB
- **Live search** — searches across title, description, and tags

### 👥 Team (`pages/team.html`)
- 16 members across 3 departments:
  - **Core Team** — President, VP, Tech Lead, Design Lead
  - **Developer Team** — Backend, Frontend, Mobile, ML
  - **Design Team** — UI, Graphic, UX Research, Motion, Visual, Design Engineering

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#0a0a0f` (primary), `#0d0d14` (secondary) |
| Accent — Indigo | `#6366f1` |
| Accent — Violet | `#8b5cf6` |
| Accent — Cyan | `#22d3ee` |
| Font — Headings | Space Grotesk |
| Font — Body | Inter |
| Border Radius | `12px` (cards), `8px` (elements) |
| Glass effect | `backdrop-filter: blur(10px)` + semi-transparent bg |

---

## 🤝 Contributing

Pull requests are welcome! To contribute:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'feat: add some feature'`
4. Push to your branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📜 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">

Made with ❤️ by **SDC ABES** · [ABES Engineering College](https://www.abes.ac.in), Ghaziabad

</div>
