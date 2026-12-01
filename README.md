# 🔞 Degen Games Advent Calendar 💕

An interactive advent calendar featuring 25 popular adult-oriented anime/visual novel games from Steam – the spicy side of gaming culture.

## ⚠️ Content Warning

This advent calendar contains links to adult-only (18+) games on Steam. All content uses official Steam store artwork only. An age verification screen is presented before accessing the calendar.

## Features

- **25 Real Steam Games** – All with verified app IDs and working store/image links
- **Age Gate** – 18+ verification required before viewing content
- **Interactive Door Animation** – Smooth 3D hinge rotation when clicking doors
- **Festive Neon Aesthetic** – Neon pink/cyan vibes meet classic advent calendar
- **Persistent State** – Opened doors stay open (localStorage) with a reset button
- **Fully Responsive** – Works beautifully on mobile (375px+) and desktop
- **Accessibility** – Respects `prefers-reduced-motion`, keyboard navigation support
- **Auto-redirect** – After revealing a game, automatically redirects to Steam (with skip option)

## Games Included

All 25 games are popular adult-oriented titles from Steam:

1. HuniePop (339800)
2. HuniePop 2: Double Date (930210)
3. Mirror (644560)
4. NEKOPARA Vol. 1 (333600)
5. NEKOPARA Vol. 2 (420110)
6. NEKOPARA Vol. 3 (602520)
7. Summer Clover (2458860)
8. Winter Memories (2495450)
9. Summer Memories (1227890)
10. Being a DIK - Season 1 (1126320)
11. Karryn's Prison (1619750)
12. Third Crisis (1260820)
13. Sakura Clicker (383080)
14. Subverse (1034140)
15. Koikatsu Party (1073440)
16. Mad Island (2739590)
17. FreshWomen - Season 1 (1350650)
18. Treasure of Nadia (1737100)
19. Cloud Meadow (1223750)
20. Breeders of the Nephelym (1161770)
21. Beat Banger (1813430)
22. Peeping Dorm Manager (2273420)
23. Steps of Debauchery (2649970)
24. Handyman Legend (2127010)
25. I Opened an Idle Bar So I Can GOON to HOT GIRLS (4366900)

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
- Sends proper age-gate cookies for adult content verification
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
├── index.html          # Main HTML structure with age gate
├── style.css           # All styles (responsive, animations, neon theme)
├── main.js             # Calendar logic, age gate, and interactivity
├── games.js            # Game data with Steam app IDs
├── verify-links.js     # Verification script for Steam URLs
├── package.json        # Dependencies and scripts
└── README.md           # This file
```

## Technical Details

- **Framework**: Vanilla JavaScript + Vite (zero dependencies)
- **Styling**: Pure CSS with custom properties, 3D transforms, gradients
- **Storage**: localStorage for door state persistence and age verification
- **Performance**: Lazy-loaded images, optimized animations
- **Accessibility**: Keyboard nav, ARIA labels, reduced motion support
- **Age Verification**: Simple client-side check with localStorage persistence

## Browser Support

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Android)

## License

MIT – Free to use, modify, and share.

---

Built for adult gaming enthusiasts. All games link to official Steam store pages.
