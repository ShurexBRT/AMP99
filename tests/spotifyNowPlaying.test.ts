import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import { SpotifyNowPlaying } from "../src/components/SpotifyNowPlaying";
import type { Track } from "../src/types/player";

const track: Track = { id: "abc", uri: "spotify:track:abc", source: "spotify", title: "Song", artist: "Artist", duration: 150, albumArtUrl: "https://i.scdn.co/image/abc" };
const render = (overrides: Partial<Track>) => renderToStaticMarkup(createElement(SpotifyNowPlaying, { track: { ...track, ...overrides } }));

it("renders original artwork, provider logo, metadata and the item link", () => {
  const html = render({});
  for (const value of [track.albumArtUrl!, "Spotify_Logo_RGB_White.png", "Song", "Artist", "https://open.spotify.com/track/abc"]) expect(html).toContain(value);
  expect(html).not.toContain("data-spotify-ready");
});
it("does not present local content as Spotify", () => expect(render({ source: "demo" })).toBe(""));
it.each([{ albumArtUrl: null }, { title: "" }, { artist: "" }, { uri: "" }])("keeps incomplete tracks unavailable", (overrides) => {
  expect(render(overrides)).toContain("Track details unavailable");
  expect(render(overrides)).not.toContain("data-spotify-ready");
});
