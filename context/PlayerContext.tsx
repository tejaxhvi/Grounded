"use client";

import React, {
  createContext,
  useReducer,
  useRef,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { type Song } from "@/lib/data/songs";
import { showToast } from "@/components/ui/toaster";

type RepeatMode = "none" | "one" | "all";

interface PlayerState {
  currentSong: Song | null;
  isPlaying: boolean;
  progress: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  queue: Song[];
  history: Song[];
  shuffleMode: boolean;
  repeatMode: RepeatMode;
  allSongs: Song[];
}

type PlayerAction =
  | { type: "SET_SONG"; payload: Song }
  | { type: "SET_PLAYING"; payload: boolean }
  | { type: "SET_PROGRESS"; payload: number }
  | { type: "SET_DURATION"; payload: number }
  | { type: "SET_VOLUME"; payload: number }
  | { type: "SET_MUTED"; payload: boolean }
  | { type: "SET_QUEUE"; payload: Song[] }
  | { type: "ADD_TO_QUEUE"; payload: Song }
  | { type: "REMOVE_FROM_QUEUE"; payload: string }
  | { type: "CLEAR_QUEUE" }
  | { type: "ADD_TO_HISTORY"; payload: Song }
  | { type: "SET_SHUFFLE"; payload: boolean }
  | { type: "SET_REPEAT"; payload: RepeatMode }
  | { type: "SET_ALL_SONGS"; payload: Song[] };

const initialState: PlayerState = {
  currentSong: null,
  isPlaying: false,
  progress: 0,
  duration: 0,
  volume: 0.7,
  isMuted: false,
  queue: [],
  history: [],
  shuffleMode: false,
  repeatMode: "none",
  allSongs: [],
};

function playerReducer(state: PlayerState, action: PlayerAction): PlayerState {
  switch (action.type) {
    case "SET_SONG":
      return { ...state, currentSong: action.payload, progress: 0 };
    case "SET_PLAYING":
      return { ...state, isPlaying: action.payload };
    case "SET_PROGRESS":
      return { ...state, progress: action.payload };
    case "SET_DURATION":
      return { ...state, duration: action.payload };
    case "SET_VOLUME":
      return { ...state, volume: action.payload };
    case "SET_MUTED":
      return { ...state, isMuted: action.payload };
    case "SET_QUEUE":
      return { ...state, queue: action.payload };
    case "ADD_TO_QUEUE":
      return { ...state, queue: [...state.queue, action.payload] };
    case "REMOVE_FROM_QUEUE":
      return {
        ...state,
        queue: state.queue.filter((s) => s.id !== action.payload),
      };
    case "CLEAR_QUEUE":
      return { ...state, queue: [] };
    case "ADD_TO_HISTORY":
      return { ...state, history: [action.payload, ...state.history].slice(0, 50) };
    case "SET_SHUFFLE":
      return { ...state, shuffleMode: action.payload };
    case "SET_REPEAT":
      return { ...state, repeatMode: action.payload };
    case "SET_ALL_SONGS":
      return { ...state, allSongs: action.payload };
    default:
      return state;
  }
}

interface PlayerContextType extends PlayerState {
  play: (song: Song) => void;
  pause: () => void;
  resume: () => void;
  seek: (seconds: number) => void;
  next: () => void;
  prev: () => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
  toggleShuffle: () => void;
  cycleRepeat: () => void;
  addToQueue: (song: Song) => void;
  removeFromQueue: (id: string) => void;
  clearQueue: () => void;
  setAllSongs: (songs: Song[]) => void;
  playAll: (songs: Song[], startIndex?: number) => void;
}

export const PlayerContext = createContext<PlayerContextType | null>(null);

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(playerReducer, initialState);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Initialize audio element
  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.preload = "auto";

    // Load persisted preferences
    const savedVolume = localStorage.getItem("grounded-volume");
    const savedShuffle = localStorage.getItem("grounded-shuffle");
    const savedRepeat = localStorage.getItem("grounded-repeat");

    if (savedVolume) {
      const vol = parseFloat(savedVolume);
      dispatch({ type: "SET_VOLUME", payload: vol });
      audioRef.current.volume = vol;
    }
    if (savedShuffle) {
      dispatch({ type: "SET_SHUFFLE", payload: savedShuffle === "true" });
    }
    if (savedRepeat) {
      dispatch({ type: "SET_REPEAT", payload: savedRepeat as RepeatMode });
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Handle audio events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTimeUpdate = () => {
      dispatch({ type: "SET_PROGRESS", payload: audio.currentTime });
    };

    const onLoadedMetadata = () => {
      dispatch({ type: "SET_DURATION", payload: audio.duration });
    };

    const onEnded = () => {
      handleNext();
    };

    const onError = () => {
      showToast({
        title: "Playback Error",
        description: "Unable to play this track. Skipping...",
        variant: "destructive",
      });
      setTimeout(() => handleNext(), 1000);
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMetadata);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMetadata);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.repeatMode, state.shuffleMode, state.queue, state.allSongs, state.currentSong]);

  const play = useCallback((song: Song) => {
    const audio = audioRef.current;
    if (!audio) return;

    if (state.currentSong) {
      dispatch({ type: "ADD_TO_HISTORY", payload: state.currentSong });
    }

    dispatch({ type: "SET_SONG", payload: song });
    audio.src = song.media_url;
    audio.volume = state.isMuted ? 0 : state.volume;
    audio.play().then(() => {
      dispatch({ type: "SET_PLAYING", payload: true });
    }).catch(() => {
      // Autoplay may be blocked
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.currentSong, state.volume, state.isMuted]);

  const pause = useCallback(() => {
    audioRef.current?.pause();
    dispatch({ type: "SET_PLAYING", payload: false });
  }, []);

  const resume = useCallback(() => {
    audioRef.current?.play().then(() => {
      dispatch({ type: "SET_PLAYING", payload: true });
    }).catch(() => {});
  }, []);

  const seek = useCallback((seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.max(0, Math.min(seconds, audio.duration || 0));
    dispatch({ type: "SET_PROGRESS", payload: audio.currentTime });
  }, []);

  const handleNext = useCallback(() => {
    const { repeatMode, queue, shuffleMode, allSongs, currentSong } = state;

    if (repeatMode === "one") {
      const audio = audioRef.current;
      if (audio) {
        audio.currentTime = 0;
        audio.play().catch(() => {});
      }
      return;
    }

    // Play from queue first
    if (queue.length > 0) {
      const nextSong = queue[0];
      dispatch({ type: "REMOVE_FROM_QUEUE", payload: nextSong.id });
      play(nextSong);
      return;
    }

    // Find next in allSongs
    if (allSongs.length > 0 && currentSong) {
      if (shuffleMode) {
        const randomIndex = Math.floor(Math.random() * allSongs.length);
        play(allSongs[randomIndex]);
        return;
      }

      const currentIndex = allSongs.findIndex((s) => s.id === currentSong.id);
      if (currentIndex < allSongs.length - 1) {
        play(allSongs[currentIndex + 1]);
      } else if (repeatMode === "all") {
        play(allSongs[0]);
      } else {
        dispatch({ type: "SET_PLAYING", payload: false });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.repeatMode, state.queue, state.shuffleMode, state.allSongs, state.currentSong, play]);

  const prev = useCallback(() => {
    const audio = audioRef.current;
    // If more than 3 seconds in, restart current song
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      return;
    }

    // Go to previous from history
    if (state.history.length > 0) {
      const prevSong = state.history[0];
      play(prevSong);
      return;
    }

    // Go to previous in allSongs
    if (state.allSongs.length > 0 && state.currentSong) {
      const currentIndex = state.allSongs.findIndex(
        (s) => s.id === state.currentSong!.id
      );
      if (currentIndex > 0) {
        play(state.allSongs[currentIndex - 1]);
      } else if (state.repeatMode === "all") {
        play(state.allSongs[state.allSongs.length - 1]);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.history, state.allSongs, state.currentSong, state.repeatMode, play]);

  const setVolume = useCallback((v: number) => {
    const clamped = Math.max(0, Math.min(1, v));
    dispatch({ type: "SET_VOLUME", payload: clamped });
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
    dispatch({ type: "SET_MUTED", payload: false });
    localStorage.setItem("grounded-volume", clamped.toString());
  }, []);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const newMuted = !state.isMuted;
    dispatch({ type: "SET_MUTED", payload: newMuted });
    audio.volume = newMuted ? 0 : state.volume;
  }, [state.isMuted, state.volume]);

  const toggleShuffle = useCallback(() => {
    const newShuffle = !state.shuffleMode;
    dispatch({ type: "SET_SHUFFLE", payload: newShuffle });
    localStorage.setItem("grounded-shuffle", newShuffle.toString());
  }, [state.shuffleMode]);

  const cycleRepeat = useCallback(() => {
    const modes: RepeatMode[] = ["none", "all", "one"];
    const currentIndex = modes.indexOf(state.repeatMode);
    const nextMode = modes[(currentIndex + 1) % 3];
    dispatch({ type: "SET_REPEAT", payload: nextMode });
    localStorage.setItem("grounded-repeat", nextMode);
  }, [state.repeatMode]);

  const addToQueue = useCallback((song: Song) => {
    dispatch({ type: "ADD_TO_QUEUE", payload: song });
    showToast({ description: `Added "${song.song}" to queue` });
  }, []);

  const removeFromQueue = useCallback((id: string) => {
    dispatch({ type: "REMOVE_FROM_QUEUE", payload: id });
  }, []);

  const clearQueue = useCallback(() => {
    dispatch({ type: "CLEAR_QUEUE" });
  }, []);

  const setAllSongs = useCallback((songs: Song[]) => {
    dispatch({ type: "SET_ALL_SONGS", payload: songs });
  }, []);

  const playAll = useCallback((songs: Song[], startIndex: number = 0) => {
    dispatch({ type: "SET_ALL_SONGS", payload: songs });
    if (songs.length > 0) {
      play(songs[startIndex]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play]);

  const contextValue: PlayerContextType = {
    ...state,
    play,
    pause,
    resume,
    seek,
    next: handleNext,
    prev,
    setVolume,
    toggleMute,
    toggleShuffle,
    cycleRepeat,
    addToQueue,
    removeFromQueue,
    clearQueue,
    setAllSongs,
    playAll,
  };

  return (
    <PlayerContext.Provider value={contextValue}>
      {children}
    </PlayerContext.Provider>
  );
}
