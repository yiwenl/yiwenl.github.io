import { useCallback, useEffect, useRef, useState } from "react";
import PlayIcon from "./PlayIcon";
import ResponsiveImage from "./ResponsiveImage";
import styles from "../styles/Project.module.css";
import video from "../styles/Video.module.css";

function prefersManualPlayback() {
  const connection = navigator.connection;
  return (
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    window.matchMedia("(prefers-reduced-data: reduce)").matches ||
    connection?.saveData ||
    ["slow-2g", "2g", "3g"].includes(connection?.effectiveType)
  );
}

export default function CoverVideo({ project }) {
  const { coverVideo, coverVideoAspectRatio, innerCover, title, coverAlt } = project;
  const player = useRef(null);
  const preview = useRef(null);
  const focusOnStart = useRef(false);
  const [state, setState] = useState("poster");

  // Withholding src also prevents speculative MP4 requests on slow networks.
  const play = useCallback(() => {
    const element = player.current;
    if (!element.src || element.error) element.src = coverVideo;
    element.play().catch(() => {
      if (!element.error) setState("manual");
    });
  }, [coverVideo]);

  useEffect(() => {
    if (prefersManualPlayback()) setState("manual");
    else play();
  }, [play]);

  function handlePlaying() {
    focusOnStart.current = document.activeElement === preview.current;
    setState("started");
  }

  // Wait until React has enabled the native controls before moving focus.
  useEffect(() => {
    if (state === "started" && focusOnStart.current) {
      player.current.focus({ preventScroll: true });
    }
  }, [state]);

  return (
    <div className={styles.coverVideo}>
      <div className={styles.videoStage} style={{ aspectRatio: coverVideoAspectRatio }}>
        <video
          ref={player}
          className={video.frame}
          aria-label={coverAlt || title}
          muted
          playsInline
          loop
          controls={state === "started"}
          preload="none"
          onPlaying={handlePlaying}
          onError={() => setState("error")}
        />
        {state !== "started" && (
          <button
            ref={preview}
            type="button"
            className={video.preview}
            aria-label={state === "error" ? `Retry ${title}` : `Play ${title}`}
            onClick={play}
          >
            <ResponsiveImage src={innerCover} sizes="100vw" fill priority alt="" />
            {state === "manual" && <PlayIcon />}
            {state === "error" && (
              <span role="alert" className={styles.videoError}>
                Video unavailable. Retry
              </span>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
