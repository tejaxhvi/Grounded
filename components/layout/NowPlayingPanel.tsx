"use client";

import { usePlayer } from "@/hooks/usePlayer";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { X, Trash2, Music2, ChevronUp, ChevronDown } from "lucide-react";
import Image from "next/image";
import { formatDuration } from "@/lib/utils/format";
import { cn } from "@/lib/utils";

interface NowPlayingPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NowPlayingPanel({ open, onOpenChange }: NowPlayingPanelProps) {
  const { currentSong, queue, removeFromQueue, clearQueue, play } = usePlayer();

  const totalDuration = queue.reduce(
    (acc, s) => acc + parseInt(s.duration, 10),
    0
  );

  const moveInQueue = (index: number, direction: "up" | "down") => {
    // Queue reorder is handled by removing and re-adding
    // For simplicity, we'll just provide remove
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-[340px] sm:max-w-[340px] p-0 bg-card border-l border-border">
        <div className="flex flex-col h-full">
          <SheetHeader className="p-4 pb-2">
            <SheetTitle className="text-base">Queue</SheetTitle>
            <SheetDescription className="text-xs text-muted-foreground">
              {queue.length} song{queue.length !== 1 ? "s" : ""} ·{" "}
              {formatDuration(totalDuration)}
            </SheetDescription>
          </SheetHeader>

          {/* Now Playing */}
          {currentSong && (
            <div className="px-4 py-3">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Now Playing
              </p>
              <div className="flex items-center gap-3 p-2 rounded-lg bg-primary/5 border border-primary/10">
                <div className="w-10 h-10 rounded overflow-hidden flex-shrink-0">
                  <Image
                    src={currentSong.image}
                    alt={currentSong.song}
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium truncate text-primary">
                    {currentSong.song}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {currentSong.primary_artists}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground tabular-nums">
                  {formatDuration(currentSong.duration)}
                </span>
              </div>
            </div>
          )}

          <Separator />

          {/* Up Next */}
          <div className="flex items-center justify-between px-4 py-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Up Next
            </p>
            {queue.length > 0 && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs text-muted-foreground hover:text-destructive"
                onClick={clearQueue}
              >
                <Trash2 className="w-3 h-3 mr-1" />
                Clear All
              </Button>
            )}
          </div>

          <ScrollArea className="flex-1 px-4">
            {queue.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <Music2 className="w-10 h-10 mb-3 opacity-30" />
                <p className="text-sm">Queue is empty</p>
                <p className="text-xs mt-1 opacity-60">
                  Add songs to your queue
                </p>
              </div>
            ) : (
              <div className="space-y-1 pb-4">
                {queue.map((song, index) => (
                  <div
                    key={`${song.id}-${index}`}
                    className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/50 group cursor-pointer transition-colors"
                    onClick={() => {
                      removeFromQueue(song.id);
                      play(song);
                    }}
                  >
                    <span className="text-xs text-muted-foreground w-5 text-center tabular-nums">
                      {index + 1}
                    </span>
                    <div className="w-9 h-9 rounded overflow-hidden flex-shrink-0">
                      <Image
                        src={song.image}
                        alt={song.song}
                        width={36}
                        height={36}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm truncate">{song.song}</p>
                      <p className="text-xs text-muted-foreground truncate">
                        {song.primary_artists}
                      </p>
                    </div>
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {formatDuration(song.duration)}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeFromQueue(song.id);
                      }}
                    >
                      <X className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>
      </SheetContent>
    </Sheet>
  );
}
