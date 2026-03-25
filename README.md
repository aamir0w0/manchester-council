# 🏛️ Manchester City Council — React Website

A fully responsive, multi-page council website rebuilt from scratch using **React**, **Vite**, and **Tailwind CSS**. Originally designed as a static HTML/CSS project, this version uses reusable components, state-based routing, and a clean dark civic aesthetic.

---

## 🌐 Live Pages

| Page | Description |
|---|---|
| 🏠 Home | Alert banner, service cards, tiles grid, carousel, news & events |
| ℹ️ About Us | Hero, stats bar, timeline, leadership, wards grid, CTA |
| 📞 Contact Us | Sidebar navigation with structured content sections |
| ♿ Accessibility | Live text, font, spacing & colour theme controls with preview |

---

## 🛠️ Tech Stack

- **React 18** — component-based UI
- **Vite** — lightning-fast dev server and build tool
- **Tailwind CSS v4** — utility-first styling
- **Font Awesome 6** — icons via CDN

---

## 📁 Project Structure
```
src/
├── ManchesterCityCouncil.jsx   # Full app — all pages & components
├── App.jsx                     # Entry point
├── main.jsx                    # React DOM render
└── index.css                   # Tailwind import
```

---

## 🧩 Reusable Components

- `Header` — sticky navbar with active state and mobile hamburger menu
- `Footer` — logo, nav links, and social media icons
- `AlertBanner` — dismissible emergency notice
- `ServiceCard` — featured service blocks (Council Tax, Bins, etc.)
- `Carousel` — auto-advancing event slider with dot and arrow controls

---

## 🚀 Getting Started

### 1. Clone the repo
```bash
git clone https://github.com/aamir0w0/manchester-council.git
cd manchester-council
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run the dev server
```bash
npm run dev
```

Visit **http://localhost:5173** in your browser.

### 4. Build for production
```bash
npm run build
```

Output goes to the `dist/` folder — ready to deploy on Netlify, Vercel, or GitHub Pages.

---

## ✨ Features

- ✅ Single-file React app with state-based page routing
- ✅ Fully responsive — mobile, tablet, and desktop
- ✅ Mobile hamburger menu
- ✅ Auto-playing carousel with manual controls
- ✅ Live accessibility settings (font, size, spacing, colour themes)
- ✅ Dark civic theme with Manchester red accent (`#c8102e`)
- ✅ All data extracted into constants for easy editing

---

## 📸 Pages Preview

| Home | About | Contact | Accessibility |
|---|---|---|---|
| Service cards, tiles, carousel | Timeline, stats, leadership | Sidebar layout | Live theme switcher |

---

## 📜 License

This project was built for educational purposes. All council branding, names, and content belong to Manchester City Council.
```

---

## 🏷️ GitHub Topics/Tags

Add these tags to your repo under **Topics** for discoverability:
```
react vite tailwindcss council-website responsive-design javascript frontend