# Royal Wedding Studio — Luxury Indian Wedding Website Generator

A reusable, mobile-first, 100% free & open-source Indian royal wedding invitation website generator with a password-protected local Admin Studio.

Designed primarily for **Groom Side (Var Paksh)** wedding invitations — with instant switching to **Bride Side (Kanya Paksh)** and **Both Families** invitations.

## First Demo Client: Monisha & Manish
- **Bride:** Monisha (Daughter of Dinesh Singh & Shalini)
- **Groom:** Manish (Son of L. Rahul Bhai Harishankar Bhavsar & Taraben Bhavsar)
- **Wedding Date:** 29 January 2027 (timing intentionally left blank until confirmed)
- **Venue:** Shree Annapurna Corner — Restaurant & Banquet, FF101–107, Rudra Shuvas, Opp. Farki, Beside Vijay Sales, Krishnabaug Cross Road, Maninagar, Ahmedabad, Gujarat, India.
- **RSVP WhatsApp:** `+91 88664 64826` (`https://wa.me/918866464826`)
- **Blessings:** Shree Ji & Thakur Ji.

## Key Features
- **11-Section Royal Invitation Website:** Animated Lord Ganesha welcome screen, royal arched Hero, perspective-aware invitation wording (6 presets incl. Gujarati & Hindi), Bride/Groom/Family profiles, live countdown, dynamic wedding functions (hides unconfirmed drafts), Venue + Google Maps Directions, Photo & Video gallery with lightbox, WhatsApp RSVP generator, Share section with dynamic QR code + PDF print export, and traditional closing screen.
- **Built-in Ambient Music:** Zero-dependency Web Audio API tanpura-inspired royal ambience (works with no MP3 needed), plus optional custom MP3 URL or IndexedDB local MP3 upload.
- **Password-Protected Local Admin Studio (`#/admin`):**
  - Default demo password: **`royal2027`** (hashed with SHA-256 and changeable inside **15. SEO & Password**).
  - All 16 editable management menus.
  - Multi-client isolation (`?client=<slug>`), **Create New Client**, **Duplicate Project**, **Delete**.
  - **Mobile / Desktop Live Preview** inside the Admin Studio.
  - **Export/Import Client JSON** & **Download Standalone Website ZIP** (ready for Netlify Drop or GitHub Pages).

## Important Note on Local Editing vs. Public Hosting
- Edits saved inside the Admin Dashboard are stored locally in **your browser’s `localStorage`** (and large audio/video uploads in `IndexedDB`).
- Local changes do **not** automatically update a public website viewed by guests on other phones.
- To publish updates for free, export the **Standalone Website ZIP** from **16. Preview & Publish** and upload it to **Netlify Drop** or **GitHub Pages**. See [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md).

## Running Locally
```bash
npm install
npm run dev
```
- Invitation site: `http://localhost:5173/#/`
- Specific client: `http://localhost:5173/?client=monisha-manish#/`
- Admin Studio: `http://localhost:5173/#/admin`

## Production Build
```bash
npm run build
npm run preview
```

## Tech Stack (100% Free & Open Source)
- React 19 + Vite (relative `base: './'`)
- Handcrafted Vanilla CSS Design System (no paid frameworks or Tailwind required)
- Free Google Fonts (`Cinzel Decorative`, `Cinzel`, `Great Vibes`, `Cormorant Garamond`, `Noto Serif Devanagari`, `Noto Serif Gujarati`, `Plus Jakarta Sans`)
- `lucide-react`, `qrcode`, `jszip`
- Zero paid APIs, zero subscriptions, zero mandatory backend database.
