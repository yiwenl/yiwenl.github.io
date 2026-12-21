import styles from "../styles/Generative.module.css";
import ResponsiveImage from "./ResponsiveImage";
import { useState } from "react";
import GenerativeGallery from "./GenerativeGallery";

const GenerativeItem = ({ project, small = false, index = 0 }) => {
  const [open, setOpen] = useState(false);
  const sizes = index < 2
    ? "(max-width: 500px) 40vw, min(30vw, 384px)"
    : `(max-width: 500px) 80vw, (max-width: 768px) 60vw, ${small ? "min(15vw, 192px)" : "min(30vw, 384px)"}`;
  const itemClass = [
    styles.item,
    styles.fadeInUp,
    small && styles.itemSmall,
    project.triptych && styles.triptych,
  ].filter(Boolean).join(" ");
  const thumbnail = project.triptych ? (
    project.triptych.map(({ path, width, height }) => (
      <ResponsiveImage
        key={path}
        src={`/assets/generative/${path}`}
        sizes="(max-width: 768px) 29.33vw, (max-width: 1280px) 20vw, 256px"
        width={width}
        height={height}
        style={{ aspectRatio: `${width} / ${height}` }}
        alt=""
      />
    ))
  ) : (
    <ResponsiveImage
      src={`/assets/generative/${project.path}`}
      sizes={sizes}
      fill
      priority={index < 2}
      alt={project.title}
    />
  );

  return (
    <div
      className={itemClass}
      style={{ "--fade-delay": `${index * 65}ms` }}
    >
      {project.gallery?.length ? (
        <button
          type="button"
          className={`${styles.imageWrapper} ${styles.galleryTrigger}`}
          aria-label={`View ${project.title} gallery, ${project.gallery.length} images`}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
        >
          {thumbnail}
          <span className={styles.galleryCount} aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor">
              <path d="M5 2h9v9H5zM2 5v9h9" />
            </svg>
            {project.gallery.length}
          </span>
        </button>
      ) : (
        <div className={styles.imageWrapper}>{thumbnail}</div>
      )}
      <h2 className={styles.projectTitle}>{project.title}</h2>
      {open && (
        <GenerativeGallery
          title={project.title}
          images={project.gallery}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
};

export default GenerativeItem;
