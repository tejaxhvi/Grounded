"use client";

import { useEffect } from "react";
import { usePlayer } from "./usePlayer";

export function useMediaSession() {
  const { currentSong, isPlaying, next, prev, pause, resume } = usePlayer();

  useEffect(() => {
    if (!("mediaSession" in navigator)) return;

    if (currentSong) {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentSong.song,
        artist: currentSong.primary_artists,
        album: currentSong.album,
        artwork: [
          {
            src: currentSong.image,
            sizes: "500x500",
            type: "image/jpeg",
          },
        ],
      });
    }

    navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused";

    navigator.mediaSession.setActionHandler("play", () => resume());
    navigator.mediaSession.setActionHandler("pause", () => pause());
    navigator.mediaSession.setActionHandler("nexttrack", () => next());
    navigator.mediaSession.setActionHandler("previoustrack", () => prev());

    return () => {
      navigator.mediaSession.setActionHandler("play", null);
      navigator.mediaSession.setActionHandler("pause", null);
      navigator.mediaSession.setActionHandler("nexttrack", null);
      navigator.mediaSession.setActionHandler("previoustrack", null);
    };
  }, [currentSong, isPlaying, next, prev, pause, resume]);
}
