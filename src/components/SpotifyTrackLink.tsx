export const spotifyLogoUrl = "https://storage.googleapis.com/pr-newsroom-wp/1/2018/11/Spotify_Logo_RGB_White.png";

export function SpotifyTrackLink({ uri }: { uri: string }) {
  const match = /^spotify:(track|playlist):([a-zA-Z0-9]+)$/.exec(uri);
  if (!match) return null;

  return (
    <a href={`https://open.spotify.com/${match[1]}/${match[2]}`} target="_blank" rel="noopener noreferrer">
      <img src={spotifyLogoUrl} alt="Open Spotify" className="spotify-link-logo" />
    </a>
  );
}
