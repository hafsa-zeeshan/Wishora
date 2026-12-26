# Wishora — New Year 2027 Wishing Website ✨

A magical, frontend-only New Year 2027 celebration and wishing website built to share with friends, family, and LinkedIn connections. Open it to count down to midnight, unwrap surprise gifts, reveal a 2027 fortune lantern, play a cute Pakistan-inspired quiz, and send personalized wish cards that open inside an animated envelope.

**Live Demo:** [YOUR_VERCEL_LINK]

## Features

- **Night-Sky Celebration Scene:** Drifting aurora ribbons, glowing full moon, twinkling stars, shooting stars, floating lanterns, illuminated city skyline, and four original animated SVG characters in party hats (panda, penguin, bunny, and fox).
- **Fireworks, Confetti & Music Box:** Interactive full-screen fireworks and confetti bursts, plus a gentle Web Audio music box toggle (off by default, no external audio files).
- **Live Local Countdown:** Counts down to **1 January 2027** in the visitor's local timezone and switches to **Happy New Year** at midnight.
- **Surprise Gift Boxes:** Six interactive SVG gift boxes with unique New Year wishes and accessible open/close dialogs.
- **Fortune Lanterns:** Glowing sky lanterns that reveal random 2027 fortunes with one-click copy support.
- **5-Question 2027 Quiz:** Cute, Pakistan-based and Gen Z–friendly trivia (PKT midnight timing, Urdu warmth, *gajar ka halwa*, Friday 2027 kickoff, and the Karakoram Highway) with progress bar, fun facts, score summary, and replay.
- **Shareable Wish Card Creator:**
  - Live preview with recipient name, sender name, message (up to 240 characters), quick wish starters (English & Urdu), and 4 card themes.
  - **Copy wish link:** Encodes the card safely in the URL hash (full Unicode, emoji, and Urdu RTL support — no backend or database required).
  - **Animated Envelope Reveal:** Opening a shared wish link reveals a wax-sealed envelope that swings open to show the card.
  - **Download PNG:** Exports a crisp 1200×750 card image directly in the browser.
  - **One-click Sharing:** Share directly on WhatsApp and LinkedIn.
- **Accessible & Mobile-First:** Responsive layout, keyboard navigation, input validation, safe text rendering, and `prefers-reduced-motion` support.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4**
- **Lucide React**
- **HTML5 Canvas** (fireworks, confetti, and PNG card export)
- **Web Audio API** (generated celestial music box)

No backend, database, login, or API keys are required—this builds and deploys as a purely static website.

## Run Locally

```bash
git clone https://github.com/hafsa-zeeshan/Wishora.git
cd Wishora
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Deploy

This site deploys effortlessly on **Vercel** or **Netlify**:
1. Import the GitHub repository.
2. Build command: `npm run build`
3. Output directory: `dist`
4. Click **Deploy** (no environment variables needed).

## Author

Made with warmth by **Hafsa Zeeshan** — [@hafsa-zeeshan](https://github.com/hafsa-zeeshan)
