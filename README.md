# USDC Yield Tracker

Tracks the USDC value of a Morpho vault position on Arc.

## Run locally

```sh
bun install
bun run dev
```

Open http://localhost:3000.

## Record a snapshot

```sh
bun run src/snapshot.ts
```

Snapshots are saved to `public/data.json`, with one reading per UTC day. The GitHub Actions workflow records a snapshot daily and publishes the site to GitHub Pages.

The position value can change and may differ from the amount immediately available to withdraw.
