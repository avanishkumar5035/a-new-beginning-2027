# A New Beginning 2027 ✨

A magical, emotional, interactive, and funny Happy New Year 2027 website created with love by **Avanish Kumar** for family and friends.

## Features
- **Surprise Welcome Screen**: Animated 3D gift box with fireworks, confetti, and soft original Web Audio background music (no external MP3s required!).
- **Personalized Welcome**: Visitor enters their name, saved in `localStorage`, used dynamically throughout the site, and editable anytime.
- **Live IST Countdown**: Real-time countdown to `1 January 2027, 12:00 AM IST` with automatic midnight fireworks, post-midnight celebration mode, and a **Preview Celebration** button.
- **Emotional Family Letter**: Wax-sealed envelope-opening animation with handwritten typewriter effect and floating hearts.
- **Special Wishes Cards**: Interactive cards for Mummy, Papa, Bhai, Behen, Dada Dadi, Entire Family, and Friends.
- **4 Playable Funny Games**:
  1. *2027 Mein Tumhare Saath Kya Hoga?* — Spinning Fortune Wheel with sound effects & confetti.
  2. *Catch The Laddoo* — Playable 30s arcade mini-game (touch, mouse, and keyboard controls) with escalating difficulty & `localStorage` high score.
  3. *Family Ka Sabse Bada Namuna Kaun Hai?* — 8-question personality quiz with a **downloadable PNG Award Certificate**.
  4. *Pop The Surprise Balloons* — Interactive floating balloons with challenges, jokes, and blessings.
- **New Year Resolution Generator**: Funny Hinglish resolutions with save & copy support.
- **Family Memories Gallery**: Polaroid-style wall + slideshow mode + fullscreen lightbox viewer.
- **Mystery Gift Boxes**: 3 animated boxes including the viral virtual **₹1,00,00,000 Cheque ("Only Valid in Dreams 😂")**.
- **Make a Wish Sky Lanterns**: Write a wish and release a glowing lantern into the night sky (saved locally).
- **Grand Finale**: Fireworks show, Celebrate Again, Play Games Again, WhatsApp share, and Copy Website Link.

## Customizing Content & Photos
All names, messages, predictions, quiz questions, resolutions, and photo captions live in one file:
- `src/config/siteConfig.js`

To add your real family photos:
1. Replace or add image files inside `public/images/` (e.g., `memory-1.jpg`, `memory-2.jpg`, etc.).
2. Update the `FAMILY_MEMORIES` array in `src/config/siteConfig.js`.

## Run Locally
```bash
npm install
npm run dev
```
Open the printed local URL (usually `http://localhost:5173`).

## Build for Production
```bash
npm run build
npm run preview
```

## Deploy to Vercel (for WhatsApp Sharing)
1. Push this folder to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), sign in, and click **Add New Project**.
3. Import your GitHub repository — Vercel auto-detects **Vite** (`npm run build`, output directory `dist`).
4. Click **Deploy**.
5. Share your live `https://your-project.vercel.app` link with family & friends on WhatsApp!
