"use client";

import { type Song } from "@/lib/data/songs";
import { SongCard } from "./SongCard";
import { SongRow } from "./SongRow";
import { Button } from "@/components/ui/button";
import { LayoutGrid, List, ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";

type ViewMode = "list" | "grid";
type SortField = "song" | "primary_artists" | "duration" | "play_count" | "year";
type SortDirection = "asc" | "desc";

interface SongListProps {
  songs: Song[];
  loading?: boolean;
  searchQuery?: string;
}

function highlightText(text: string, query: string) {
  if (!query) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="bg-primary/30 text-foreground rounded px-0.5">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function SongList({ songs, loading, searchQuery }: SongListProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedSongs = useMemo(() => {
    if (!sortField) return songs;
    return [...songs].sort((a, b) => {
      let aVal: string | number = a[sortField];
      let bVal: string | number = b[sortField];

      if (sortField === "duration") {
        aVal = parseInt(aVal, 10);
        bVal = parseInt(bVal, 10);
      } else if (sortField === "year") {
        aVal = parseInt(aVal, 10);
        bVal = parseInt(bVal, 10);
      } else {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }

      if (aVal < bVal) return sortDirection === "asc" ? -1 : 1;
      if (aVal > bVal) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });
  }, [songs, sortField, sortDirection]);

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return <ArrowUpDown className="w-3 h-3 opacity-0 group-hover:opacity-50" />;
    return sortDirection === "asc" ? (
      <ArrowUp className="w-3 h-3 text-primary" />
    ) : (
      <ArrowDown className="w-3 h-3 text-primary" />
    );
  };

  if (loading) {
    return (
      <div className="space-y-2 p-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 p-2">
            <Skeleton className="w-10 h-10 rounded" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-3 w-32" />
            </div>
            <Skeleton className="h-4 w-12" />
          </div>
        ))}
      </div>
    );
  }

  if (sortedSongs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
        <p className="text-lg font-medium">No results found</p>
        <p className="text-sm mt-1">
          {searchQuery ? `No songs matching "${searchQuery}"` : "No songs available"}
        </p>
      </div>
    );
  }

  return (
    <div>
      {/* View Toggle */}
      <div className="flex items-center justify-between px-4 py-3">
        <p className="text-sm text-muted-foreground">
          {sortedSongs.length} song{sortedSongs.length !== 1 ? "s" : ""}
        </p>
        <div className="flex items-center gap-1 bg-muted rounded-lg p-0.5">
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-7 w-7 rounded-md",
              viewMode === "list" && "bg-background shadow-sm"
            )}
            onClick={() => setViewMode("list")}
          >
            <List className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "h-7 w-7 rounded-md",
              viewMode === "grid" && "bg-background shadow-sm"
            )}
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {viewMode === "list" ? (
        <div className="px-2">
          {/* Column Headers */}
          <div className="grid grid-cols-[32px_1fr_1fr_80px_80px_60px_40px] md:grid-cols-[40px_1.5fr_1fr_80px_80px_60px_40px] gap-3 px-3 py-2 text-xs text-muted-foreground uppercase tracking-wider border-b border-border/50 mb-1">
            <span className="text-center">#</span>
            <button
              className="flex items-center gap-1 group hover:text-foreground transition-colors text-left"
              onClick={() => handleSort("song")}
            >
              Title <SortIcon field="song" />
            </button>
            <button
              className="hidden md:flex items-center gap-1 group hover:text-foreground transition-colors"
              onClick={() => handleSort("primary_artists")}
            >
              Album <SortIcon field="primary_artists" />
            </button>
            <button
              className="hidden md:flex items-center gap-1 group hover:text-foreground transition-colors"
              onClick={() => handleSort("play_count")}
            >
              Plays <SortIcon field="play_count" />
            </button>
            <button
              className="hidden md:flex items-center gap-1 group hover:text-foreground transition-colors"
              onClick={() => handleSort("year")}
            >
              Year <SortIcon field="year" />
            </button>
            <button
              className="flex items-center gap-1 group hover:text-foreground transition-colors"
              onClick={() => handleSort("duration")}
            >
              Time <SortIcon field="duration" />
            </button>
            <span></span>
          </div>

          {/* Song Rows */}
          {sortedSongs.map((song, index) => (
            <SongRow key={song.id} song={song} index={index} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 p-4">
          {sortedSongs.map((song, index) => (
            <SongCard key={song.id} song={song} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
