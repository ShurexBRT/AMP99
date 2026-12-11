export function SpotifyTrackLink({ uri }: { uri: string }) {
  const match = /^spotify:track:([a-zA-Z0-9]+)$/.exec(uri);
  if (!match) return null;

  return (
    <a href={`https://open.spotify.com/track/${match[1]}`} target="_blank" rel="noopener noreferrer">
      Open Spotify
    </a>
  );
}
