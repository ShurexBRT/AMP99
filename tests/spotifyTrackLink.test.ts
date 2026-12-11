import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SpotifyTrackLink } from "../src/components/SpotifyTrackLink";

describe("SpotifyTrackLink", () => {
  it("links to the specific track", () => {
    const html = renderToStaticMarkup(createElement(SpotifyTrackLink, { uri: "spotify:track:abc123" }));
    expect(html).toContain('href="https://open.spotify.com/track/abc123"');
    expect(html).toContain("Open Spotify");
  });

  it.each(["", "spotify:local:Artist:Album:Song", "spotify:track:a/b"])("omits non-track or malformed URI %s", (uri) => {
    expect(renderToStaticMarkup(createElement(SpotifyTrackLink, { uri }))).toBe("");
  });
});
