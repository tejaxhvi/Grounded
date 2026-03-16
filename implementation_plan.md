# Grounded - Music Streaming Application

Build a full-stack music streaming web app per [prompt.md](file:///home/tejashvi/projects/Grounded/prompt.md) using Next.js 14, Shadcn UI, and Tailwind CSS with a Spotify-like dark theme.

## Proposed Changes

### Phase 1: Project Scaffold
Initialize Next.js 14 (App Router, TypeScript, Tailwind CSS, ESLint) in `/home/tejashvi/projects/Grounded`. Install and configure Shadcn UI with the dark theme CSS variables from the spec. Install `lucide-react`. Configure fonts (`Syne` + `DM Sans`) via `next/font/google`.

**Shadcn components to install**: Button, Slider, ScrollArea, Separator, Badge, Tooltip, ContextMenu, Sheet, Input, Toast, Skeleton, HoverCard

### Phase 2: Data Layer & Utilities
- **[NEW]** `lib/data/songs.ts` — Static song data array with TypeScript types
- **[NEW]** `lib/utils/format.ts` — `formatDuration`, `formatPlayCount`, `formatReleaseDate`
- **[NEW]** `app/api/songs/route.ts` — API route serving song data

### Phase 3: Audio Engine
- **[NEW]** `context/PlayerContext.tsx` — Full audio playback engine with queue, shuffle, repeat, volume, history
- **[NEW]** `hooks/usePlayer.ts` — Hook to consume PlayerContext
- **[NEW]** `hooks/useMediaSession.ts` — Browser MediaSession API integration

### Phase 4: Layout
- **[MODIFY]** `app/layout.tsx` — Root layout with PlayerBar, keyboard shortcuts, fonts
- **[NEW]** `components/layout/Sidebar.tsx` — 240px left navigation sidebar
- **[NEW]** `components/layout/Header.tsx` — Top bar with search input

### Phase 5: Player UI
- **[NEW]** `components/player/PlayerBar.tsx` — Persistent bottom player (now playing info, controls, volume)
- **[NEW]** `components/player/PlayerControls.tsx` — Play/Pause/Next/Prev/Shuffle/Repeat
- **[NEW]** `components/player/ProgressBar.tsx` — Seek slider with time display
- **[NEW]** `components/player/VolumeControl.tsx` — Volume slider + mute toggle

### Phase 6: Song Components & Home
- **[NEW]** `components/songs/SongCard.tsx`, `SongRow.tsx`, `SongList.tsx`, `SongContextMenu.tsx`
- **[NEW]** `app/page.tsx` — Home page with list/grid toggle, sorting, search

### Phase 7: Detail & Queue
- **[NEW]** `app/song/[id]/page.tsx` — Song detail page with blurred background
- **[NEW]** `components/layout/NowPlayingPanel.tsx` — Queue slide-in drawer (Sheet)

### Phase 8: Polish
- CSS animations (album art spin, progress bar thumb, transitions)
- Mobile responsive (sidebar → bottom tabs, collapsed queue)
- localStorage persistence (volume, shuffle, repeat)

## Verification Plan

### Automated
- `npm run build` — Ensure no TypeScript / build errors

### Manual (Browser)
1. Open `http://localhost:3000`, verify dark theme with Spotify-like design
2. Click a song → audio plays, PlayerBar shows now playing info, album art rotates
3. Test controls: play/pause, next/prev, shuffle, repeat modes
4. Test seek slider and volume slider
5. Test list/grid view toggle, search filtering, column sorting
6. Navigate to song detail page, verify metadata and "More from artist"
7. Open queue panel, add/remove/reorder songs
8. Test keyboard shortcuts (Space, arrows, M, S, R, N, P)
9. Test mobile viewport (sidebar collapses, responsive layout)
