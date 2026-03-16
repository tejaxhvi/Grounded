"use client";

import { type Song } from "@/lib/data/songs";
import { usePlayer } from "@/hooks/usePlayer";
import { SongContextMenu } from "./SongContextMenu";
import Image from "next/image";
import { Play, Pause } from "lucide-react";
import { cn } from "@/lib/utils";

interface SongCardProps {
  song: Song;
  index: number;
}

export function SongCard({ song, index }: SongCardProps) {
  const { currentSong, isPlaying, play, pause, resume } = usePlayer();
  const isCurrentSong = currentSong?.id === song.id;

  const handleClick = () => {
    if (isCurrentSong && isPlaying) {
      pause();
    } else if (isCurrentSong) {
      resume();
    } else {
      play(song);
    }
  };

  return (
    <SongContextMenu song={song}>
      <div
        className={cn(
          "group relative bg-card/50 rounded-lg p-3 hover:bg-card transition-all cursor-pointer border border-transparent hover:border-border/50",
          isCurrentSong && "border-primary/20 bg-primary/5"
        )}
        onClick={handleClick}
      >
        <div className="relative aspect-square rounded-md overflow-hidden mb-3 shadow-lg">
          <Image
            src={song.image}
            alt={song.song}
            fill
            className="object-cover"
            sizes="200px"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
            <div
              className={cn(
                "w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-xl transition-all",
                isCurrentSong && isPlaying
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0"
              )}
            >
              {isCurrentSong && isPlaying ? (
                <Pause className="w-5 h-5 text-primary-foreground fill-current" />
              ) : (
                <Play className="w-5 h-5 text-primary-foreground fill-current ml-0.5" />
              )}
            </div>
          </div>
        </div>
        <h3 className="font-medium text-sm truncate">{song.song}</h3>
        <p className="text-xs text-muted-foreground truncate mt-0.5">
          {song.primary_artists}
        </p>
      </div>
    </SongContextMenu>
  );
}
