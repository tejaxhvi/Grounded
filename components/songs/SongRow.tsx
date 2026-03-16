"use client";

import { type Song } from "@/lib/data/songs";
import { usePlayer } from "@/hooks/usePlayer";
import { SongContextMenu } from "./SongContextMenu";
import { formatDuration } from "@/lib/utils/format";
import Image from "next/image";
import { Play, Pause, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SongRowProps {
  song: Song;
  index: number;
}

export function SongRow({ song, index }: SongRowProps) {
  const { currentSong, isPlaying, play, pause, resume, addToQueue } = usePlayer();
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
          "grid grid-cols-[32px_1fr_1fr_80px_80px_60px_40px] md:grid-cols-[40px_1.5fr_1fr_80px_80px_60px_40px] gap-3 items-center px-3 py-2 rounded-lg group hover:bg-muted/50 cursor-pointer transition-all",
          isCurrentSong && "song-row-playing bg-primary/5"
        )}
        onClick={handleClick}
      >
        {/* # / Play icon */}
        <div className="flex items-center justify-center">
          {isCurrentSong && isPlaying ? (
            <div className="w-4 h-4 flex items-center justify-center">
              <div className="flex gap-[2px] items-end h-3">
                <span className="w-[2px] bg-primary animate-pulse h-2" style={{ animationDelay: "0ms" }} />
                <span className="w-[2px] bg-primary animate-pulse h-3" style={{ animationDelay: "150ms" }} />
                <span className="w-[2px] bg-primary animate-pulse h-1.5" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          ) : (
            <>
              <span className="text-sm text-muted-foreground tabular-nums group-hover:hidden">
                {index + 1}
              </span>
              <Play className="w-4 h-4 hidden group-hover:block text-foreground fill-current" />
            </>
          )}
        </div>

        {/* Title + Artist */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded overflow-hidden flex-shrink-0 shadow-sm">
            <Image
              src={song.image}
              alt={song.song}
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p
              className={cn(
                "text-sm font-medium truncate",
                isCurrentSong && "text-primary"
              )}
            >
              {song.song}
              {song.explicit_content === "1" && (
                <Badge
                  variant="outline"
                  className="ml-2 text-[9px] px-1 py-0 h-4 align-middle"
                >
                  E
                </Badge>
              )}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {song.primary_artists}
            </p>
          </div>
        </div>

        {/* Album */}
        <p className="text-sm text-muted-foreground truncate hidden md:block">
          {song.album}
        </p>

        {/* Play Count */}
        <p className="text-sm text-muted-foreground tabular-nums hidden md:block">
          {song.play_count}
        </p>

        {/* Year */}
        <p className="text-sm text-muted-foreground tabular-nums hidden md:block">
          {song.year}
        </p>

        {/* Duration */}
        <p className="text-sm text-muted-foreground tabular-nums">
          {formatDuration(song.duration)}
        </p>

        {/* Actions */}
        <div className="flex items-center">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground"
            onClick={(e) => {
              e.stopPropagation();
              addToQueue(song);
            }}
          >
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </SongContextMenu>
  );
}
