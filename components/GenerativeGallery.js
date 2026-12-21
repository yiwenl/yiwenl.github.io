import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "../styles/GenerativeGallery.module.css";

const number = (value) => String(value).padStart(2, "0");

const GenerativeGallery = ({ title, images, onClose }) => {
  const dialog = useRef(null);
  const thumbnails = useRef(null);
  const touchStart = useRef(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const count = images.length;
  const mobileRows = Math.ceil(count / 7);
  const current = images[index];

  useEffect(() => {
    const element = dialog.current;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    element.showModal();
    root.style.overflow = "hidden";
    return () => {
      element.close();
      root.style.overflow = overflow;
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % count);
    }, 4000);
    return () => clearInterval(timer);
  }, [playing, count]);

  const select = (next) => {
    const nextIndex = (next + count) % count;
    setPlaying(false);
    setIndex(nextIndex);
    if (thumbnails.current.contains(document.activeElement)) {
      thumbnails.current.children[nextIndex].focus();
    }
  };

  const handleKey = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    select(index + (event.key === "ArrowLeft" ? -1 : 1));
  };

  const handleSwipe = (event) => {
    const start = touchStart.current;
    if (!start) return;
    touchStart.current = null;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    const dy = end.clientY - start.clientY;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      select(index + (dx < 0 ? 1 : -1));
    }
  };

  return (
    <dialog
      ref={dialog}
      className={styles.gallery}
      aria-label={`${title} gallery`}
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      onClick={(event) => {
        if (event.currentTarget === event.target) dialog.current.close();
      }}
      onKeyDown={handleKey}
      onTouchStart={(event) => {
        touchStart.current = event.touches.length === 1 ? event.touches[0] : null;
      }}
      onTouchEnd={handleSwipe}
    >
      <div className={styles.bar}>
        <h2 className={styles.title}>{title}</h2>
        <span aria-live={playing ? "off" : "polite"} aria-atomic="true">
          {number(index + 1)} / {number(count)}
        </span>
        <div className={styles.controls}>
          <button
            type="button"
            aria-label={playing ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setPlaying(!playing)}
          >
            <svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true">
              <path d={playing ? "M6 3v14M14 3v14" : "M5 3l11 7-11 7z"} />
            </svg>
            <span>{playing ? "Pause" : "Play"}</span>
          </button>
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => dialog.current.close()}
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
              <path d="M3 3l18 18M21 3L3 21" />
            </svg>
          </button>
        </div>
      </div>

      <button
        type="button"
        className={styles.previous}
        aria-label="Previous image"
        onClick={() => select(index - 1)}
      >
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path d="M13 5L2 16l11 11M2 16h28" />
        </svg>
      </button>
      <Image
        key={current.path}
        className={styles.artwork}
        src={`/assets/generative/${current.path}`}
        width={current.width}
        height={current.height}
        alt={current.alt}
        draggable={false}
        loading="eager"
      />
      <button
        type="button"
        className={styles.next}
        aria-label="Next image"
        onClick={() => select(index + 1)}
      >
        <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
          <path d="M19 5l11 11-11 11M2 16h28" />
        </svg>
      </button>

      <div
        ref={thumbnails}
        className={styles.thumbnails}
        style={{
          "--count": count,
          "--mobile-columns": Math.ceil(count / mobileRows),
        }}
      >
        {images.map((image, i) => (
          <button
            key={image.path}
            type="button"
            aria-label={`Show image ${i + 1}`}
            aria-current={index === i ? "true" : undefined}
            tabIndex={index === i ? 0 : -1}
            onClick={() => select(i)}
          >
            <Image src={`/assets/generative/${image.thumbnail}`} fill alt="" />
          </button>
        ))}
      </div>
    </dialog>
  );
};

export default GenerativeGallery;
