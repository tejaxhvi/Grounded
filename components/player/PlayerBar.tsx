"use client";

import { usePlayer } from "@/hooks/usePlayer";
import { PlayerControls } from "./PlayerControls";
import { ProgressBar } from "./ProgressBar";
import { VolumeControl } from "./VolumeControl";
import { Heart, ListMusic } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface PlayerBarProps {
  onToggleQueue: () => void;
  queueOpen: boolean;
}

export function PlayerBar({ onToggleQueue, queueOpen }: PlayerBarProps) {
  const { currentSong, isPlaying } = usePlayer();
  const [liked, setLiked] = useState(false);

  return (
    <div className="fixed bottom-0 left-0 right-0 h-[80px] z-50 player-bar-glass border-t border-border/50">
      <div className="h-full flex items-center px-4 gap-4">
        {/* Left - Now Playing Info */}
        <div className="flex items-center gap-3 w-[240px] min-w-0">
          {currentSong ? (
            <>
              <div
                className={cn(
                  "w-[44px] h-[44px] rounded-md overflow-hidden flex-shrink-0 shadow-lg",
                  isPlaying ? "album-spin" : "album-spin-paused"
                )}
              >
                <Image
                  src={currentSong.image}
                  alt={currentSong.song}
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <Link
                  href={`/song/${currentSong.id}`}
                  className="text-sm font-medium truncate block hover:underline"
                >
                  {currentSong.song}
                </Link>
                <p className="text-xs text-muted-foreground truncate">
                  {currentSong.primary_artists}
                </p>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "h-8 w-8 flex-shrink-0",
                  liked ? "text-primary" : "text-muted-foreground"
                )}
                onClick={() => setLiked(!liked)}
              >
                <Heart
                  className={cn("w-4 h-4", liked && "fill-current")}
                />
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-[44px] h-[44px] rounded-md bg-muted flex items-center justify-center">
                <ListMusic className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">No song playing</p>
                <p className="text-xs text-muted-foreground/50">Select a track to play</p>
              </div>
            </div>
          )}
        </div>

        {/* Center - Controls + Progress */}
        <div className="flex-1 flex flex-col items-center justify-center gap-1 max-w-[600px] mx-auto">
          <PlayerControls />
          <ProgressBar />
        </div>

        {/* Right - Volume & Queue */}
        <div className="hidden md:flex items-center gap-2 w-[200px] justify-end">
          <VolumeControl />
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className={cn(
                  "h-8 w-8",
                  queueOpen ? "text-primary" : "text-muted-foreground hover:text-foreground"
                )}
                onClick={onToggleQueue}
              >
                <ListMusic className="w-4 h-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Queue</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
