"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { type Song, songs as allSongsData } from "@/lib/data/songs";
import { usePlayer } from "@/hooks/usePlayer";
import { formatDuration, formatReleaseDate } from "@/lib/utils/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { SongCard } from "@/components/songs/SongCard";
import Image from "next/image";
import {
  Play,
  Pause,
  ListPlus,
  ExternalLink,
  ArrowLeft,
  Clock,
  Calendar,
  Disc3,
  Music2,
  User2,
} from "lucide-react";

export default function SongDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { currentSong, isPlaying, play, pause, resume, addToQueue } = usePlayer();
  const [song, setSong] = useState<Song | null>(null);

  useEffect(() => {
    const found = allSongsData.find((s) => s.id === params.id);
    if (found) {
      setSong(found);
    }
  }, [params.id]);

  const isCurrentSong = currentSong?.id === song?.id;

  const moreSongs = useMemo(() => {
    if (!song) return [];
    const artist = song.primary_artists.split(",")[0].trim().toLowerCase();
    return allSongsData.filter(
      (s) =>
        s.id !== song.id &&
        s.primary_artists.toLowerCase().includes(artist)
    );
  }, [song]);

  const handlePlayPause = () => {
    if (!song) return;
    if (isCurrentSong && isPlaying) {
      pause();
    } else if (isCurrentSong) {
      resume();
    } else {
      play(song);
    }
  };

  if (!song) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Song not found</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Blurred Background Header */}
      <div className="relative min-h-[320px] overflow-hidden">
        {/* Background blur */}
        <div className="absolute inset-0">
          <Image
            src={song.image}
            alt=""
            fill
            className="object-cover blur-3xl scale-150 opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
        </div>

        {/* Content */}
        <div className="relative z-10 px-4 md:px-8 pt-6 pb-8">
          <Button
            variant="ghost"
            size="sm"
            className="mb-6 text-muted-foreground hover:text-foreground"
            onClick={() => router.back()}
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>

          <div className="flex flex-col md:flex-row gap-6 items-start">
            {/* Album Art */}
            <div className="w-[200px] h-[200px] md:w-[240px] md:h-[240px] rounded-xl overflow-hidden shadow-2xl shadow-black/50 flex-shrink-0">
              <Image
                src={song.image}
                alt={song.song}
                width={240}
                height={240}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Song Info */}
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-medium mb-1">
                Song
              </p>
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
                {song.song}
              </h1>
              <p className="text-lg text-muted-foreground mb-3">
                {song.primary_artists}
              </p>
              <div className="flex items-center gap-2 flex-wrap mb-5">
                <Badge variant="secondary">{song.language}</Badge>
                {song.explicit_content === "1" && (
                  <Badge variant="outline">Explicit</Badge>
                )}
                <span className="text-sm text-muted-foreground">
                  {song.album} · {song.year}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  size="lg"
                  className="rounded-full px-8 gap-2"
                  onClick={handlePlayPause}
                >
                  {isCurrentSong && isPlaying ? (
                    <>
                      <Pause className="w-5 h-5 fill-current" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                      Play
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="rounded-full gap-2"
                  onClick={() => addToQueue(song)}
                >
                  <ListPlus className="w-5 h-5" />
                  Add to Queue
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metadata Table */}
      <div className="px-4 md:px-8 py-6">
        <h2 className="text-lg font-semibold mb-4">Track Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
          <MetadataRow icon={Calendar} label="Release Date" value={formatReleaseDate(song.release_date)} />
          <MetadataRow icon={Clock} label="Duration" value={formatDuration(song.duration)} />
          <MetadataRow icon={User2} label="Singers" value={song.singers} />
          <MetadataRow icon={Music2} label="Composers" value={song.music} />
          <MetadataRow icon={Disc3} label="Label" value={song.label} />
          <MetadataRow icon={Disc3} label="Play Count" value={song.play_count} />
        </div>

        {song.perma_url && (
          <a
            href={song.perma_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-4 text-sm text-primary hover:underline"
          >
            <ExternalLink className="w-4 h-4" />
            View on JioSaavn
          </a>
        )}
      </div>

      {/* More from Artist */}
      {moreSongs.length > 0 && (
        <>
          <Separator className="mx-4 md:mx-8" />
          <div className="px-4 md:px-8 py-6">
            <h2 className="text-lg font-semibold mb-4">
              More from {song.primary_artists.split(",")[0].trim()}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {moreSongs.map((s, i) => (
                <SongCard key={s.id} song={s} index={i} />
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function MetadataRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 py-2.5 px-3 rounded-lg bg-card/50">
      <Icon className="w-4 h-4 text-muted-foreground flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="text-sm truncate">{value}</p>
      </div>
    </div>
  );
}
