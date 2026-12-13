# Cadence — a Next.js + Supabase music player

[![CI](https://github.com/S-Harshni/Spotify-Clone/actions/workflows/ci.yml/badge.svg)](https://github.com/S-Harshni/Spotify-Clone/actions/workflows/ci.yml)
[![Live demo](https://img.shields.io/badge/demo-live-fb7185)](https://s-harshni.github.io/Spotify-Clone/)
![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-auth%20%7C%20db%20%7C%20storage-3ecf8e?logo=supabase&logoColor=white)

<!-- live-links -->
> 🔗 **Live demo:** [s-harshni.github.io/Spotify-Clone](https://s-harshni.github.io/Spotify-Clone/)  
> 👤 **Portfolio:** [s-harshni.github.io/S-Harshni](https://s-harshni.github.io/S-Harshni/)  
<!-- live-links -->

Cadence is a streaming-style music player modelled on Spotify. You can browse a catalogue, search it, play tracks through a player bar that stays docked at the bottom, keep a list of liked songs and upload your own tracks. Auth, data and audio files are handled by Supabase. The UI uses the Next.js App Router.

![Cadence on desktop, a track playing](docs/screenshots/desktop.png)

| Mobile (375 px) | Tablet (768 px) |
|---|---|
| <img src="docs/screenshots/mobile.png" width="260" alt="Cadence on a phone"> | <img src="docs/screenshots/tablet.png" width="360" alt="Cadence on a tablet"> |

## What it does

- **Sign in** with email/password or OAuth through the Supabase Auth UI.
- **Upload** an MP3 and a cover image. Files go to Supabase Storage and the track appears in *Your Library*.
- **Play** from any list: home, search, liked songs or the library sidebar. The player bar has play/pause, previous/next through the current list, volume and mute.
- **Like** songs from the player or a list. They are collected on the Liked Songs page.
- **Search** by title. The query is debounced and kept in the URL (`/search?title=…`), so results can be shared.
- **Works on phones:** the sidebar folds away and the header shows Home, Search and Liked buttons.
- **Keyboard and screen-reader friendly:** every control is a real button with a label, focus is visible, and motion is reduced when the OS asks for it.

## Demo mode (no Supabase needed)

The live site is a static export on GitHub Pages. With `NEXT_PUBLIC_DEMO_MODE=true`, [`libs/demo.ts`](spotify-clone/libs/demo.ts) stands in for the Supabase client:

- you are signed in as a demo listener
- 8 bundled tracks (synthesized audio, generated artwork)
- likes are stored in `localStorage`

Uploading is switched off in the demo. Outside demo mode the app talks to Supabase.

## Architecture

```mermaid
flowchart LR
    UI[App Router pages<br/>home, search, liked] --> Actions[Server actions<br/>getSongs*]
    UI --> Stores[Zustand stores<br/>player, modals]
    Stores --> Player[Player bar<br/>use-sound / Howler]
    Actions --> SB[(Supabase<br/>Postgres + RLS)]
    UI --> Storage[(Supabase Storage<br/>songs, images)]
    Player --> Storage
    Demo[libs/demo.ts<br/>demo client] -. NEXT_PUBLIC_DEMO_MODE .-> UI
```

## Run it

```bash
cd spotify-clone
npm install
NEXT_PUBLIC_DEMO_MODE=true npm run dev   # demo data, no backend
```

With your own Supabase project:

1. Run [`supabase/schema.sql`](spotify-clone/supabase/schema.sql) in the SQL editor. It creates the `users`, `songs` and `liked_songs` tables with row-level security, plus the `songs` and `images` buckets.
2. `cp .env.example .env.local` and fill in the values below, then `npm run dev`.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Project URL (Settings, API) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key |
| `NEXT_PUBLIC_DEMO_MODE` | `true` = bundled demo data and static export |

## Tests and checks

```bash
npm run lint
npm run typecheck
npm run test:e2e        # Playwright, starts the dev server in demo mode on port 3417
```

The Playwright suite plays a track from the home grid and from the library sidebar, likes a song and finds it on Liked Songs, searches by title, uses the mobile header navigation, and takes the screenshots above at 375, 768 and 1280 px while checking for console errors. CI runs all of this on every pull request. GitHub Pages deploys the demo from `main`.

## Stack

Next.js 14 (App Router), React 18, TypeScript · Supabase (Auth, Postgres, Storage) · Zustand · Tailwind CSS, Radix UI · react-hook-form · use-sound (Howler.js) · Playwright

## Limitations

- The Supabase path (real sign-in, uploads) is not covered by the automated tests. They run in demo mode only.
- There are no playlists other than Liked Songs, and no shuffle or repeat.
- GitHub Pages cannot run Next.js middleware, so the demo build drops `middleware.ts`. That file only refreshes Supabase sessions.

## Credits

Based on Code With Antonio's Next.js 13 Spotify-clone tutorial, then extended with the demo mode, the redesign, the accessibility work and the tests. Demo music and artwork were generated for this project. "Spotify" is a trademark of Spotify AB. This is a learning project with no affiliation.

## Author

**S Harshni** · [Portfolio](https://s-harshni.github.io/S-Harshni/) · [LinkedIn](https://www.linkedin.com/in/ks-harshni/) · [GitHub](https://github.com/S-Harshni)
