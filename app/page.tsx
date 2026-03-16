"use client";

import { useState, useEffect, useMemo } from "react";
import { type Song } from "@/lib/data/songs";
import { usePlayer } from "@/hooks/usePlayer";
import { Header } from "@/components/layout/Header";
import { SongList } from "@/components/songs/SongList";
import { Music2 } from "lucide-react";

export default function HomePage() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const { setAllSongs } = usePlayer();

  useEffect(() => {
    fetch("/api/songs")
      .then((res) => res.json())
      .then((data: Song[]) => {
        setSongs(data);
        setAllSongs(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [setAllSongs]);

  const filteredSongs = useMemo(() => {
    if (!searchQuery.trim()) return songs;
    const query = searchQuery.toLowerCase();
    return songs.filter(
      (s) =>
        s.song.toLowerCase().includes(query) ||
        s.primary_artists.toLowerCase().includes(query) ||
        s.album.toLowerCase().includes(query)
    );
  }, [songs, searchQuery]);

  return (
    <div className="flex flex-col h-full">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />

      <div className="flex-1 overflow-y-auto">
        {/* Hero Section */}
        <div className="relative px-4 md:px-6 pt-6 pb-4">
          <div className="flex items-end gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/20">
              <Music2 className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium">
                Your Library
              </p>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
                All Songs
              </h1>
            </div>
          </div>
        </div>

        <SongList
          songs={filteredSongs}
          loading={loading}
          searchQuery={searchQuery}
        />
      </div>
    </div>
  );
}
