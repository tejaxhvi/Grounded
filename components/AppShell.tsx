"use client";

import { usePlayer } from "@/hooks/usePlayer";
import { useMediaSession } from "@/hooks/useMediaSession";
import { PlayerBar } from "@/components/player/PlayerBar";
import { Sidebar } from "@/components/layout/Sidebar";
import { NowPlayingPanel } from "@/components/layout/NowPlayingPanel";
import { Toaster, showToast } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState, useEffect, useCallback } from "react";

export function AppShell({ children }: { children: React.ReactNode }) {
  const [queueOpen, setQueueOpen] = useState(false);
  const player = usePlayer();

  // Wire up MediaSession
  useMediaSession();

  // Keyboard shortcuts
  const handleKeydown = useCallback(
    (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      switch (e.key) {
        case " ":
          e.preventDefault();
          if (player.isPlaying) {
            player.pause();
            showToast({ description: "⏸ Paused" });
          } else {
            player.resume();
            showToast({ description: "▶ Playing" });
          }
          break;
        case "ArrowRight":
          e.preventDefault();
          player.seek(player.progress + 10);
          showToast({ description: "⏩ +10s" });
          break;
        case "ArrowLeft":
          e.preventDefault();
          player.seek(player.progress - 10);
          showToast({ description: "⏪ -10s" });
          break;
        case "ArrowUp":
          e.preventDefault();
          player.setVolume(Math.min(1, player.volume + 0.1));
          showToast({ description: `🔊 Volume ${Math.round(Math.min(1, player.volume + 0.1) * 100)}%` });
          break;
        case "ArrowDown":
          e.preventDefault();
          player.setVolume(Math.max(0, player.volume - 0.1));
          showToast({ description: `🔉 Volume ${Math.round(Math.max(0, player.volume - 0.1) * 100)}%` });
          break;
        case "m":
        case "M":
          player.toggleMute();
          showToast({ description: player.isMuted ? "🔊 Unmuted" : "🔇 Muted" });
          break;
        case "s":
        case "S":
          player.toggleShuffle();
          showToast({ description: player.shuffleMode ? "🔀 Shuffle Off" : "🔀 Shuffle On" });
          break;
        case "r":
        case "R":
          player.cycleRepeat();
          const modes = { none: "Off", all: "All", one: "One" };
          const nextMode = player.repeatMode === "none" ? "all" : player.repeatMode === "all" ? "one" : "none";
          showToast({ description: `🔁 Repeat: ${modes[nextMode]}` });
          break;
        case "n":
        case "N":
          player.next();
          showToast({ description: "⏭ Next Track" });
          break;
        case "p":
        case "P":
          player.prev();
          showToast({ description: "⏮ Previous Track" });
          break;
      }
    },
    [player]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeydown);
    return () => window.removeEventListener("keydown", handleKeydown);
  }, [handleKeydown]);

  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex h-screen bg-background">
        <Sidebar />

        {/* Main Content */}
        <main className="flex-1 md:ml-[240px] mb-[80px] md:mb-[80px] overflow-hidden">
          {children}
        </main>

        {/* Player Bar */}
        <PlayerBar
          onToggleQueue={() => setQueueOpen(!queueOpen)}
          queueOpen={queueOpen}
        />

        {/* Queue Panel */}
        <NowPlayingPanel
          open={queueOpen}
          onOpenChange={setQueueOpen}
        />

        {/* Toaster */}
        <Toaster />
      </div>
    </TooltipProvider>
  );
}
