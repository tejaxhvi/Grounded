"use client";

import { type Song } from "@/lib/data/songs";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { usePlayer } from "@/hooks/usePlayer";
import { Play, ListPlus, Info, Link2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { showToast } from "@/components/ui/toaster";

interface SongContextMenuProps {
  song: Song;
  children: React.ReactNode;
}

export function SongContextMenu({ song, children }: SongContextMenuProps) {
  const { play, addToQueue, allSongs, setAllSongs } = usePlayer();
  const router = useRouter();

  const handlePlay = () => {
    play(song);
  };

  const handleAddToQueue = () => {
    addToQueue(song);
  };

  const handleViewDetails = () => {
    router.push(`/song/${song.id}`);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(song.perma_url).then(() => {
      showToast({ description: "Link copied to clipboard" });
    });
  };

  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>{children}</ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem onClick={handlePlay} className="gap-2">
          <Play className="w-4 h-4" />
          Play Now
        </ContextMenuItem>
        <ContextMenuItem onClick={handleAddToQueue} className="gap-2">
          <ListPlus className="w-4 h-4" />
          Add to Queue
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem onClick={handleViewDetails} className="gap-2">
          <Info className="w-4 h-4" />
          View Details
        </ContextMenuItem>
        <ContextMenuItem onClick={handleCopyLink} className="gap-2">
          <Link2 className="w-4 h-4" />
          Copy Link
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}
