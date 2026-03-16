# Prompt: Build a Full-Stack Music Streaming Application

## Overview
Build a full-stack music streaming web application using **Next.js 14 (App Router)**, **Shadcn UI**, and **Tailwind CSS**. The app should feel and function like a professional music streaming service (think Spotify-dark). The entire UI must follow a **dark theme**.

---

## Tech Stack
- **Framework**: Next.js 14 with App Router
- **UI Library**: Shadcn UI (fully configured)
- **Styling**: Tailwind CSS (dark theme, CSS variables)
- **Audio Playback**: Native HTML5 `<audio>` API via a React context
- **State Management**: React Context + `useReducer` (no external libraries needed)
- **Icons**: `lucide-react`
- **Fonts**: Use `next/font` with a distinctive pairing — e.g., `Syne` (display) + `DM Sans` (body)

---

## Data Source
The app will consume the following static song data. Store it in `lib/data/songs.ts` as a typed constant:
```ts
export const songs = [/* paste the full JSON array here */];
```

Each song object has these key fields you must use:
| Field | Use For |
|---|---|
| `id` | Unique song identifier |
| `song` | Song title |
| `primary_artists` | Artist name(s) |
| `album` | Album name |
| `image` | Album art URL |
| `media_url` | **Actual audio stream URL (AAC/MP4)** — use this in `<audio src>` |
| `media_preview_url` | Short preview clip URL |
| `duration` | Song length in seconds |
| `play_count` | Formatted play count display |
| `year` | Release year |
| `language` | Language badge |
| `explicit_content` | Show `E` badge if `1` |
| `perma_url` | External link to JioSaavn |
| `release_date` | Full release date |
| `label` | Music label |
| `singers` | Singers list |
| `music` | Composers list |

---

## Application Architecture

### File & Folder Structure
```
/app
  /layout.tsx           ← Root layout with PlayerBar always visible at bottom
  /page.tsx             ← Home / Song Library page
  /song/[id]/page.tsx   ← Song detail page
/components
  /player
    PlayerBar.tsx        ← Persistent bottom player bar
    PlayerControls.tsx   ← Play/Pause/Next/Prev/Shuffle/Repeat buttons
    ProgressBar.tsx      ← Seek slider with time display
    VolumeControl.tsx    ← Volume slider + mute toggle
  /songs
    SongList.tsx         ← Full song table/list view
    SongCard.tsx         ← Grid card for songs
    SongRow.tsx          ← Table row for list view
    SongContextMenu.tsx  ← Right-click context menu (Add to queue, etc.)
  /layout
    Sidebar.tsx          ← Left navigation sidebar
    Header.tsx           ← Top bar with search
    NowPlayingPanel.tsx  ← Right panel showing current track details
/context
  PlayerContext.tsx      ← Global audio state and controls
/lib
  /data/songs.ts         ← Static song data
  /utils/format.ts       ← Time formatters, play count formatters
/hooks
  usePlayer.ts           ← Hook to consume PlayerContext
  useMediaSession.ts     ← Hook to wire up browser MediaSession API
```

---

## Core Feature Requirements

### 1. 🎵 Audio Playback Engine (`PlayerContext.tsx`)
Create a global React context wrapping an HTML5 `<audio>` element (instantiated via `useRef`). It must expose:
- `currentSong` — the active song object or `null`
- `isPlaying` — boolean
- `progress` — current time in seconds (updated via `ontimeupdate`)
- `duration` — total duration in seconds
- `volume` — 0–1 float
- `isMuted` — boolean
- `queue` — ordered array of songs to play next
- `history` — previously played songs
- `shuffleMode` — boolean
- `repeatMode` — `'none' | 'one' | 'all'`
- Actions: `play(song)`, `pause()`, `resume()`, `seek(seconds)`, `next()`, `prev()`, `setVolume(v)`, `toggleMute()`, `toggleShuffle()`, `cycleRepeat()`, `addToQueue(song)`, `removeFromQueue(id)`, `clearQueue()`

Auto-advance to next song when `onended` fires, respecting repeat and shuffle modes.

### 2. 🎛️ Persistent Bottom Player Bar (`PlayerBar.tsx`)
Always visible at the bottom of the screen. Contains three sections:

**Left section** — Now Playing Info:
- Album art thumbnail (40×40, rounded)
- Song title (truncated, clickable → opens Song Detail page)
- Artist name (muted text)
- Heart / Like button (toggle, local state)

**Center section** — Controls:
- Shuffle button (highlights when active)
- Previous button
- Play/Pause button (large, filled)
- Next button
- Repeat button (cycles: none → all → one, with indicator dot for `one`)
- Progress bar below: shows elapsed / total time, draggable seek slider

**Right section** — Volume & Extra:
- Volume icon (mutes on click)
- Volume slider
- Queue toggle button

### 3. 📋 Song List View (Home Page)
Two toggle views: **List view** (table) and **Grid view** (cards).

**List/Table columns**: `#` | Album Art | Title + Artist | Album | Duration | Play Count | Year | Actions (⋮)

**Grid cards**: Album art (square), song title, artist, play button overlay on hover.

**Interactions**:
- Click row/card → plays that song immediately
- Double-click → same as above
- Right-click → `SongContextMenu` with options: Play Now, Add to Queue, View Details, Copy Link

**Search bar** in the header: filters songs in real-time by title, artist, or album.

**Sorting**: Clicking column headers (Title, Artist, Duration, Play Count, Year) should sort ascending/descending.

### 4. 🎵 Song Detail Page (`/song/[id]`)
Full-page layout showing:
- Large album art (blurred background based on album art color)
- Song title, artist, album, year, label, language badge, explicit badge
- Play / Pause button (large CTA)
- Add to Queue button
- Full metadata table: Release Date, Singers, Composers, Label, Duration
- "More from this artist" section (filters other songs by same primary artist)
- External link to JioSaavn (`perma_url`)

### 5. 📂 Queue Panel (Slide-in drawer)
Triggered from the PlayerBar. Shows:
- **Now Playing** section (current song highlighted)
- **Up Next** list (draggable reorder via mouse, or Up/Down buttons)
- Remove individual songs from queue (×)
- Clear All Queue button
- Song count and total remaining duration

### 6. 🔍 Search
Real-time client-side filtering in the header search input. Filter by: song title, artist name, album name. Highlight matching text in results. Show "No results found" state.

### 7. ⌨️ Keyboard Shortcuts
Wire these globally (in `layout.tsx` via `useEffect`):
| Key | Action |
|---|---|
| `Space` | Play / Pause |
| `→` | Seek forward 10s |
| `←` | Seek backward 10s |
| `↑` | Volume up |
| `↓` | Volume down |
| `M` | Mute toggle |
| `S` | Toggle shuffle |
| `R` | Cycle repeat |
| `N` | Next track |
| `P` | Previous track |

Show a small toast notification on shortcut use (use Shadcn's `<Toast>`).

### 8. 🌐 Browser MediaSession API (`useMediaSession.ts`)
Integrate `navigator.mediaSession` so that:
- Lock screen / browser media controls show album art, title, and artist
- Media keys (▶ ⏸ ⏭ ⏮) work correctly

### 9. ⏱️ Utility Functions (`lib/utils/format.ts`)
```ts
formatDuration(seconds: number): string   // "2:39"
formatPlayCount(count: number): string    // "60.9M" or "7.1M"
formatReleaseDate(dateStr: string): string // "Dec 7, 2018"
```

---

## UI Design System

### Dark Theme (Tailwind + Shadcn CSS Variables)
```css
:root {
  --background: 0 0% 7%;
  --foreground: 0 0% 95%;
  --card: 0 0% 10%;
  --card-foreground: 0 0% 95%;
  --primary: 145 60% 50%;        /* Green accent */
  --primary-foreground: 0 0% 0%;
  --muted: 0 0% 18%;
  --muted-foreground: 0 0% 55%;
  --border: 0 0% 15%;
  --accent: 145 40% 30%;
}
```

### Layout
- **Left sidebar**: 240px fixed, collapsible on mobile
- **Main content**: Scrollable, full height minus PlayerBar
- **PlayerBar**: 80px fixed at bottom, `z-50`, with subtle top border + blur backdrop
- **Right panel (queue)**: 300px slide-in drawer, overlays content

### Shadcn Components to Use
- `Button`, `Slider` (for seek + volume), `ScrollArea`, `Separator`, `Badge` (for Explicit, Language), `Tooltip` (on icon buttons), `ContextMenu` (right-click), `Sheet` (queue panel), `Input` (search), `Toast`, `Skeleton` (loading states), `HoverCard` (on artist name)

### Micro-interactions & Polish
- Album art in PlayerBar gently rotates (CSS `animation: spin 20s linear infinite`) while playing, pauses when paused
- Song rows have a subtle left border highlight when currently playing
- Progress bar thumb appears on hover only
- Volume slider and seek slider use the primary green accent color for the filled portion
- Skeleton loaders for the song list on initial render
- Smooth transitions on play/pause icon swap (scale + opacity)

---

## API Route (Optional Backend)

Create `app/api/songs/route.ts` that serves the static song data:
```ts
import { NextResponse } from 'next/server';
import { songs } from '@/lib/data/songs';

export async function GET() {
  return NextResponse.json(songs);
}
```

The frontend fetches from this route on mount using `fetch('/api/songs')`.

---

## Edge Cases & Notes

1. `media_url` points to AAC/MP4 audio. Set `<audio type="audio/mp4">` and ensure CORS is not an issue (these are CDN URLs — test playback first).
2. If a song fails to load (`onerror`), show a toast: "Unable to play this track" and auto-skip to next.
3. Seeking should update both the `<audio>.currentTime` and the visual progress bar in sync.
4. On mobile (< 768px): collapse sidebar to bottom tab bar (Library, Search, Now Playing), and hide the queue panel behind a button.
5. Use `next/image` with `unoptimized` for the CDN album art images to avoid domain whitelisting issues.
6. Persist volume and shuffle/repeat preferences to `localStorage`.

---

## Deliverables
- Fully working Next.js 14 project (App Router)
- All components listed above, fully typed with TypeScript
- `tailwind.config.ts` with Shadcn dark theme configured
- `components.json` for Shadcn UI
- `README.md` with setup instructions (`npm install`, `npm run dev`)