# AG Ladies & Working Women's Hostel — Website

A 6-page React + Vite + Tailwind CSS website for AG Ladies & Working Women's Hostel
(KK Nagar, Madurai), built with React Router.

## Pages
- `/` — Home
- `/rooms` — Rooms & Pricing
- `/facilities` — Facilities
- `/gallery` — Gallery
- `/about` — About
- `/contact` — Contact (with embedded Google Map)

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Deploy that folder to any static host (Vercel, Netlify,
GitHub Pages, etc).

## Structure

```
src/
  components/
    Navbar.jsx      sticky nav, active-route highlight
    Footer.jsx       3-column footer
    Icons.jsx        terracotta line-icon set
    ui.jsx           buttons, section labels, card
  pages/
    Home.jsx
    Rooms.jsx
    Facilities.jsx
    Gallery.jsx
    About.jsx
    Contact.jsx
  App.jsx            routes
  main.jsx           entry point
  index.css          Tailwind + base styles
public/images/        gallery illustrations
```

## Design tokens (tailwind.config.js)

- `cream` #F5F0EA — background
- `terracotta` #A0522D — accent (labels, prices, links, buttons)
- Headings: Playfair Display (serif) · Body: Inter (sans)

## Notes

- Phone number `tel:+919994251021` links are used throughout for "Call" CTAs.
- The Contact page map is a plain Google Maps embed (no API key needed). For a
  pinned marker with the full info card, swap the iframe `src` for a
  Google Maps Embed API URL once you have an API key.
