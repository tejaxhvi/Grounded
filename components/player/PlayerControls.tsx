"use client";

import { usePlayer } from "@/hooks/usePlayer";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
  Repeat1,
} from "lucide-react";
import { cn } from "@/lib/utils";

export function PlayerControls() {
  const {
    isPlaying,
    shuffleMode,
    repeatMode,
    currentSong,
    pause,
    resume,
    next,
    prev,
    toggleShuffle,
    cycleRepeat,
  } = usePlayer();

  const handlePlayPause = () => {
    if (isPlaying) {
      pause();
    } else {
      resume();
    }
  };

  const RepeatIcon = repeatMode === "one" ? Repeat1 : Repeat;

  return (
    <div className="flex items-center gap-1">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-8 w-8 text-muted-foreground hover:text-foreground transition-colors",
              shuffleMode && "text-primary hover:text-primary"
            )}
            onClick={toggleShuffle}
          >
            <Shuffle className="w-4 h-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Shuffle</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={prev}
            disabled={!currentSong}
          >
            <SkipBack className="w-4 h-4 fill-current" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Previous</TooltipContent>
      </Tooltip>

      <Button
        variant="default"
        size="icon"
        className="h-9 w-9 rounded-full play-pause-transition"
        onClick={handlePlayPause}
        disabled={!currentSong}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4 fill-current" />
        ) : (
          <Play className="w-4 h-4 fill-current ml-0.5" />
        )}
      </Button>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={next}
            disabled={!currentSong}
          >
            <SkipForward className="w-4 h-4 fill-current" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Next</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-8 w-8 text-muted-foreground hover:text-foreground transition-colors relative",
              repeatMode !== "none" && "text-primary hover:text-primary"
            )}
            onClick={cycleRepeat}
          >
            <RepeatIcon className="w-4 h-4" />
            {repeatMode === "one" && (
              <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
            )}
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          Repeat: {repeatMode === "none" ? "Off" : repeatMode === "one" ? "One" : "All"}
        </TooltipContent>
      </Tooltip>
    </div>
  );
}
