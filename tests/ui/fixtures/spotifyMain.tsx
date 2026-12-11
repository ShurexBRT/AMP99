import { createRoot } from "react-dom/client";
import { MainPlayer } from "../../../src/components/MainPlayer";
import "../../../src/styles.css";
import "../../../src/legacy-skin.css";
import "../../../src/classic-fidelity.css";
import "../../../src/spotify-ui.css";
import "../../../src/native-windows.css";

const noop = () => {};
const params = new URLSearchParams(location.search);
const sprites = params.has("legacy") ? new Map([["main.windowBackground", "/fixture-cover.png"]]) : null;
createRoot(document.getElementById("root")!).render(
  <main className="desktop" data-double-size={params.has("double")}>
    <MainPlayer position={{ x: 12, y: 12 }}
      track={{ id: "abc", uri: "spotify:track:abc", source: "spotify", title: "Fixture song", artist: "Fixture artist", duration: 100, albumArtUrl: "/fixture-cover.png" }}
      skinSprites={sprites} isPlaying={true} volume={50} balance={0} progress={12}
      shuffle={false} repeat={false} playlistVisible={false} equalizerVisible={false}
      onMove={noop} onTogglePlay={noop} onStop={noop} onPrevious={noop} onNext={noop}
      onVolume={noop} onBalance={noop} onProgress={noop} onShuffle={noop} onRepeat={noop}
      onTogglePlaylist={noop} onToggleEqualizer={noop} />
  </main>
);
