# Batuhan Kucukaydin — Portfolio

Single-page portfolio for Batuhan Kucukaydin.

## Stack

Next.js 16 · React 19 · Tailwind CSS 4 · Framer Motion · Geist

## Development

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

## GitHub project sync

Project cards use GitHub metadata (repository URL, stars, last update). The
sync runs automatically before `npm run build`; run it manually with:

```bash
npm run sync:github
```

Generated data lives in `lib/projects.generated.json` and is committed so the
site can build offline or when GitHub is rate-limited. Set `GITHUB_TOKEN` in
`.env.local` to raise API limits during sync.

Relay’s repository is currently private; its link is active in the UI. Once
the repository is public, the sync will pick up its metadata automatically.

## Environment

```bash
cp .env.example .env.local
```

- `NEXT_PUBLIC_SITE_URL` — canonical production URL used by metadata, sitemap,
  robots and Open Graph.
- `GITHUB_TOKEN` — optional, server-side only; used by the sync script.

## Build

```bash
npm run build
npm run start
```

## Deploy

Vercel is the simplest target. Set `NEXT_PUBLIC_SITE_URL` to the production
domain and optionally add `GITHUB_TOKEN` for reliable GitHub syncs.

Generated routes:

- `/sitemap.xml`
- `/robots.txt`
- `/manifest.webmanifest`
