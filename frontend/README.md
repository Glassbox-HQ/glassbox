# Glassbox Frontend

The web frontend for Glassbox — a smart contract trace explorer for the Soroban / Stellar ecosystem.

## Stack

- **Next.js 16** + TypeScript
- **Tailwind CSS** — utility-first styling
- **Framer Motion** — animations
- **Recharts** — gas profiling charts
- **Sonner** — toast notifications
- **React Syntax Highlighter** — code blocks

## Features

- Animated hero with transaction hash search
- Step-by-step execution trace explorer
- Gas profiler (bar chart + pie chart + breakdown table)
- Contract events viewer
- Call graph visualizer
- Animated stats counters
- Features grid
- CTA section with install commands
- Fully responsive navbar + footer

## Getting Started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
# → http://localhost:3000

# Build for production
npm run build
npm run start
```

## Demo Hashes

Try these in the search bar:

| Hash | Description |
|------|-------------|
| `sample-tx-hash-12345` | Failed transfer — 5 steps |
| `abc-success-tx-99999` | Successful swap — 1 step |

## Deploy

```bash
# Deploy to Vercel
npm install -g vercel
vercel
```

Or connect your GitHub repo on [vercel.com](https://vercel.com) and set the root directory to `frontend`.
