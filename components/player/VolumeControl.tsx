"use client";

import { usePlayer } from "@/hooks/usePlayer";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Volume2, Volume1, VolumeX } from "lucide-react";

export function VolumeControl() {
  const { volume, isMuted, setVolume, toggleMute } = usePlayer();

  const VolumeIcon = isMuted || volume === 0
    ? VolumeX
    : volume < 0.5
    ? Volume1
    : Volume2;

  return (
    <div className="flex items-center gap-1.5 group">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-foreground"
            onClick={toggleMute}
          >
            <VolumeIcon className="w-4 h-4" />
          </Button>
        </TooltipTrigger>
        <TooltipContent>
          {isMuted ? "Unmute" : "Mute"}
        </TooltipContent>
      </Tooltip>
      <Slider
        value={[isMuted ? 0 : volume]}
        max={1}
        step={0.01}
        onValueChange={(v) => setVolume(v[0])}
        className="w-24"
      />
    </div>
  );
}
