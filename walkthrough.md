# Grounded — Music Streaming App Walkthrough

## What Was Built

A full-stack music streaming web application using **Next.js 14**, **Shadcn UI**, and **Tailwind CSS** with a Spotify-inspired dark theme.

## Screenshots

![Home page with active playback](/home/tejashvi/.gemini/antigravity/brain/1dbba95e-2ab1-4baa-8fec-7ef3931a0a1e/screenshot_home.png)

![Song playing with animated equalizer indicator](/home/tejashvi/.gemini/antigravity/brain/1dbba95e-2ab1-4baa-8fec-7ef3931a0a1e/screenshot_playing.png)

## Browser Recordings

![Home page initial load](/home/tejashvi/.gemini/antigravity/brain/1dbba95e-2ab1-4baa-8fec-7ef3931a0a1e/home_page_verify_1773658275839.webp)

![Playback and song detail navigation](/home/tejashvi/.gemini/antigravity/brain/1dbba95e-2ab1-4baa-8fec-7ef3931a0a1e/song_detail_verify_1773658405004.webp)

## Features Implemented

| Feature | Status | File(s) |
|---------|--------|---------|
| Audio Playback Engine | ✅ | [PlayerContext.tsx](file:///home/tejashvi/projects/Grounded/context/PlayerContext.tsx) |
| Persistent Player Bar | ✅ | [PlayerBar.tsx](file:///home/tejashvi/projects/Grounded/components/player/PlayerBar.tsx) |
| Play/Pause/Next/Prev | ✅ | [PlayerControls.tsx](file:///home/tejashvi/projects/Grounded/components/player/PlayerControls.tsx) |
| Seek Slider | ✅ | [ProgressBar.tsx](file:///home/tejashvi/projects/Grounded/components/player/ProgressBar.tsx) |
| Volume Control | ✅ | [VolumeControl.tsx](file:///home/tejashvi/projects/Grounded/components/player/VolumeControl.tsx) |
| Song List (Table) | ✅ | [SongRow.tsx](file:///home/tejashvi/projects/Grounded/components/songs/SongRow.tsx) |
| Song Grid (Cards) | ✅ | [SongCard.tsx](file:///home/tejashvi/projects/Grounded/components/songs/SongCard.tsx) |
| List/Grid Toggle | ✅ | [SongList.tsx](file:///home/tejashvi/projects/Grounded/components/songs/SongList.tsx) |
| Column Sorting | ✅ | [SongList.tsx](file:///home/tejashvi/projects/Grounded/components/songs/SongList.tsx) |
| Search Filtering | ✅ | [Header.tsx](file:///home/tejashvi/projects/Grounded/components/layout/Header.tsx) |
| Right-click Context Menu | ✅ | [SongContextMenu.tsx](file:///home/tejashvi/projects/Grounded/components/songs/SongContextMenu.tsx) |
| Song Detail Page | ✅ | [page.tsx](file:///home/tejashvi/projects/Grounded/app/song/%5Bid%5D/page.tsx) |
| Blurred Background Art | ✅ | Song detail page |
| "More from Artist" | ✅ | Song detail page |
| Queue Panel (Drawer) | ✅ | [NowPlayingPanel.tsx](file:///home/tejashvi/projects/Grounded/components/layout/NowPlayingPanel.tsx) |
| Shuffle/Repeat Modes | ✅ | PlayerContext + PlayerControls |
| Keyboard Shortcuts | ✅ | [AppShell.tsx](file:///home/tejashvi/projects/Grounded/components/AppShell.tsx) |
| MediaSession API | ✅ | [useMediaSession.ts](file:///home/tejashvi/projects/Grounded/hooks/useMediaSession.ts) |
| Toast Notifications | ✅ | [toaster.tsx](file:///home/tejashvi/projects/Grounded/components/ui/toaster.tsx) |
| Dark Theme | ✅ | [globals.css](file:///home/tejashvi/projects/Grounded/app/globals.css) |
| Album Art Spin Animation | ✅ | CSS in globals.css |
| Mobile Responsive | ✅ | Sidebar → bottom tabs |
| LocalStorage Persistence | ✅ | Volume, shuffle, repeat |

## Verification

- **Build**: `npm run build` passes with zero TypeScript/build errors
- **Visual**: Dark Spotify-like theme with green accents, album art, and proper typography (Syne + DM Sans)
- **Playback**: Audio plays via SoundHelix.com MP3 files, player bar updates with track info and progress
- **Navigation**: Song detail page accessible via clicking song title in player bar
- **Layout**: Sidebar, header, main content area, and fixed bottom player bar all render correctly

## How to Run

```bash
cd /home/tejashvi/projects/Grounded
npm install
npm run dev
# Open http://localhost:3000
```
