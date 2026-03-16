"use client";

import { usePlayer } from "@/hooks/usePlayer";
import { formatDuration } from "@/lib/utils/format";
import { Slider } from "@/components/ui/slider";

export function ProgressBar() {
  const { progress, duration, seek } = usePlayer();

  const handleSeek = (value: number[]) => {
    seek(value[0]);
  };

  return (
    <div className="flex items-center gap-2 w-full progress-slider">
      <span className="text-[11px] text-muted-foreground tabular-nums w-10 text-right">
        {formatDuration(progress)}
      </span>
      <Slider
        value={[progress]}
        max={duration || 100}
        step={0.1}
        onValueChange={handleSeek}
        className="flex-1"
      />
      <span className="text-[11px] text-muted-foreground tabular-nums w-10">
        {formatDuration(duration)}
      </span>
    </div>
  );
}
