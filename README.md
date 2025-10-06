# Auction House Browser


A responsive React + TypeScript + Tailwind app for browsing auction items.


## Features
- Homepage category sections (3–5 items + “View more”)
- Grid/list browsing with filters
- Debounced text search, category + price filters
- Live countdown for active auctions
- Dark mode toggle (persisted)
- Routing to detail page
- Zustand store + watchlist (bonus)


## Getting Started
```bash
npm create vite@latest auction-house -- --template react-ts
cd auction-house
npm i react-router-dom zustand class-variance-authority
npm i -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
# Add files as in this repo
npm run dev