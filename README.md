# 🎰 Degen Games Advent Calendar 🎲

An interactive advent calendar featuring 25 of the most addictive "degen" games on Steam – the kind of games that consume your life (in the best way).

## Features

- **25 Real Steam Games** – All with verified app IDs and working store/image links
- **Interactive Door Animation** – Smooth 3D hinge rotation when clicking doors
- **Festive Degen Aesthetic** – Neon casino vibes meet classic advent calendar
- **Persistent State** – Opened doors stay open (localStorage) with a reset button
- **Fully Responsive** – Works beautifully on mobile (375px+) and desktop
- **Accessibility** – Respects `prefers-reduced-motion`, keyboard navigation support
- **Auto-redirect** – After revealing a game, automatically redirects to Steam (with skip option)

## Games Included

All 25 games are popular, well-known titles that fit the "degen" vibe:

1. Balatro (2379780)
2. Vampire Survivors (1794680)
3. Hades (1145360)
4. The Binding of Isaac: Rebirth (250900)
5. Risk of Rain 2 (632360)
6. Stardew Valley (413150)
7. Factorio (427520)
8. Rust (252490)
9. Lethal Company (1966720)
10. Dave the Diver (1868140)
11. Content Warning (2881650)
12. Brotato (1942280)
13. Slay the Spire (646570)
14. Dead Cells (588650)
15. Enter the Gungeon (311690)
16. Terraria (105600)
17. Idle Champions of the Forgotten Realms (627690)
18. Cookie Clicker (1454400)
19. Deep Rock Galactic (548430)
20. Hades II (1145350)
21. Buckshot Roulette (2835570)
22. Loop Hero (1282730)
23. Against the Storm (1336490)
24. Peglin (1296610)
25. Luck be a Landlord (1404850)

## Local Development

### Prerequisites

- Node.js 18+ (or Bun/pnpm)

### Setup

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

The dev server will start on a port (usually 5173). Open the URL in your browser.

### Verify All Links

To verify that all 25 Steam store URLs and header images are working:

```bash
npm run verify-links
```

This script:
- Checks each Steam store page returns 200 and contains the game title
- Verifies each header image URL returns 200 with image content-type
- Exits with code 1 if any verification fails

## Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to deploy.

## Deploy to Vercel

### Option 1: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy
vercel
```

### Option 2: Via Vercel Dashboard

1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Vercel will auto-detect Vite and deploy with zero configuration
4. Done! Your advent calendar is live.

### Option 3: One-Click Deploy

You can also use the Vercel deploy button (if added to repo):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=YOUR_REPO_URL)

## Project Structure

```
.
├── index.html          # Main HTML structure
├── style.css           # All styles (responsive, animations, neon theme)
├── main.js             # Calendar logic and interactivity
├── games.js            # Game data with Steam app IDs
├── verify-links.js     # Verification script for Steam URLs
├── package.json        # Dependencies and scripts
└── README.md           # This file
```

## Technical Details

- **Framework**: Vanilla JavaScript + Vite (zero dependencies)
- **Styling**: Pure CSS with custom properties, 3D transforms, gradients
- **Storage**: localStorage for door state persistence
- **Performance**: Lazy-loaded images, optimized animations
- **Accessibility**: Keyboard nav, ARIA labels, reduced motion support

## Browser Support

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## License

MIT – Free to use, modify, and share.

---

Built with ☕ and way too many hours in these games.
