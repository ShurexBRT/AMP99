export function displayedSpotifyUri(): string | null {
  if (document.visibilityState === "hidden") return null;
  return document.querySelector<HTMLElement>("[data-spotify-ready]")?.dataset.spotifyReady ?? null;
}

// Image load and React's committed DOM both precede the playback command.
export function waitForSpotifyDisplay(uri: string): Promise<boolean> {
  if (displayedSpotifyUri() === uri) return Promise.resolve(true);
  return new Promise((resolve) => {
    const finish = (ready: boolean) => {
      observer.disconnect();
      window.clearTimeout(timeout);
      resolve(ready);
    };
    const observer = new MutationObserver(() => {
      if (displayedSpotifyUri() === uri) finish(true);
    });
    const timeout = window.setTimeout(() => finish(false), 5000);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["data-spotify-ready"] });
  });
}
