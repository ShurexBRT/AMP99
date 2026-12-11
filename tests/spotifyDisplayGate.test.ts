import { afterEach, expect, it, vi } from "vitest";
import { displayedSpotifyUri, waitForSpotifyDisplay } from "../src/spotify/displayGate";

afterEach(() => vi.unstubAllGlobals());

it("requires a visible display for the exact track", async () => {
  const doc = { visibilityState: "visible", querySelector: () => ({ dataset: { spotifyReady: "spotify:track:a" } }) };
  vi.stubGlobal("document", doc);
  expect(await waitForSpotifyDisplay("spotify:track:a")).toBe(true);
  doc.visibilityState = "hidden";
  expect(displayedSpotifyUri()).toBeNull();
});

it("settles once when artwork or attribution never loads", async () => {
  vi.useFakeTimers();
  try {
    const disconnect = vi.fn();
    vi.stubGlobal("document", { visibilityState: "visible", body: {}, querySelector: () => null });
    vi.stubGlobal("window", { setTimeout, clearTimeout });
    vi.stubGlobal("MutationObserver", class { observe() {} disconnect = disconnect; });
    const ready = waitForSpotifyDisplay("spotify:track:a");
    await vi.advanceTimersByTimeAsync(5000);
    expect(await ready).toBe(false);
    expect(disconnect).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  } finally {
    vi.useRealTimers();
  }
});
