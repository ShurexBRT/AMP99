import { useState } from "react";
import type { Track } from "../types/player";
import { spotifyTrackUrl } from "./playlistContextMenu";

const logo = "https://storage.googleapis.com/pr-newsroom-wp/1/2018/11/Spotify_Logo_RGB_White.png";

export function SpotifyNowPlaying({ track }: { track: Track }) {
  return <TrackDisplay key={JSON.stringify([track.uri, track.albumArtUrl])} track={track} />;
}

function TrackDisplay({ track }: { track: Track }) {
  const [artLoaded, setArtLoaded] = useState(false);
  const [logoLoaded, setLogoLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const url = spotifyTrackUrl(track);
  if (track.source !== "spotify") return null;
  if (!url || !track.artist.trim() || !track.title.trim() || !track.albumArtUrl || failed) {
    return <span className="spotify-now" role="status">Track details unavailable</span>;
  }
  return (
    <a className="spotify-now" href={url} target="_blank" rel="noopener noreferrer"
      title={`${track.title} — ${track.artist} · Open Spotify`}
      data-spotify-ready={artLoaded && logoLoaded ? track.uri : undefined}>
      <img className="spotify-cover" src={track.albumArtUrl} alt="Album cover"
        onLoad={() => setArtLoaded(true)} onError={() => setFailed(true)} />
      <span><span>{track.title} — {track.artist}</span>
        <img className="spotify-wordmark" src={logo} alt="Open Spotify"
          onLoad={() => setLogoLoaded(true)} onError={() => setFailed(true)} />
      </span>
    </a>
  );
}
