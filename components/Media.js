import { useEffect, useRef, useState } from "react";
import PlayIcon from "./PlayIcon";
import ResponsiveImage from "./ResponsiveImage";
import styles from "../styles/Project.module.css";
import video from "../styles/Video.module.css";

const sizes =
  "(max-width: 768px) calc(100vw - 80px), (max-width: 1280px) calc(70vw - 106px), 790px";

function getPlayer(url) {
  const { hostname, pathname, searchParams } = new URL(url);
  if (hostname === "vimeo.com") {
    // Unlisted Vimeo links carry a privacy hash after the video ID.
    const [, id, hash] = pathname.split("/");
    const params = new URLSearchParams();
    if (hash) params.set("h", hash);
    params.set("autoplay", "1");
    return {
      provider: "Vimeo",
      src: `https://player.vimeo.com/video/${id}?${params}`,
    };
  }

  const id = hostname === "youtu.be" ? pathname.slice(1) : searchParams.get("v");
  return {
    provider: "YouTube",
    src: `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`,
  };
}

function Video({ url, title, poster, cover }) {
  const { provider, src } = getPlayer(url);
  const [state, setState] = useState("idle");
  const frame = useRef(null);
  const active = state !== "idle";

  useEffect(() => {
    frame.current?.focus({ preventScroll: true });
  }, [active]);

  return (
    <>
      {active ? (
        <iframe
          ref={frame}
          className={video.frame}
          src={src}
          title={`${title} on ${provider}`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          onLoad={() => setState("loaded")}
        />
      ) : (
        <button
          type="button"
          className={video.preview}
          aria-label={`Play ${title} on ${provider}`}
          onClick={() => setState("loading")}
        >
          {/* Match the existing image's candidate so the preview can reuse it. */}
          <ResponsiveImage src={poster} fill alt="" sizes={poster === cover ? "100vw" : sizes} />
          <PlayIcon />
        </button>
      )}
      {/* A cross-origin frame can fire load even when playback is blocked. */}
      <div className={video.caption}>
        <span role="status">{state === "loading" && "Loading…"}</span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Watch on ${provider} – ${title} (opens in a new tab)`}
        >
          Watch on {provider} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </>
  );
}

export default function Media({ media, cover }) {
  const { type, url, alt, aspectRatio } = media;
  return (
    <div className={styles.imageWrapper} style={{ aspectRatio }}>
      {type === "image" ? (
        <ResponsiveImage src={url} fill alt={alt} sizes={sizes} />
      ) : (
        <Video {...media} cover={cover} />
      )}
    </div>
  );
}
