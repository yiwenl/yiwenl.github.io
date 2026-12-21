import styles from "../styles/Project.module.css";

import ResponsiveImage from "./ResponsiveImage";
import dynamic from "next/dynamic";

// ReactPlayer renders a different Suspense tree on the server. Keep its
// aspect-ratio wrapper in the HTML and mount the player in the browser.
const ReactPlayer = dynamic(() => import("react-player"), { ssr: false });

const Media = ({ media: { type, url, alt, aspectRatio } }) => {
  if (type === "image") {
    return (
      <div className={styles.imageWrapper} style={{ aspectRatio }}>
        <ResponsiveImage
          src={url}
          fill
          alt={alt}
          sizes="(max-width: 768px) calc(100vw - 80px), (max-width: 1280px) calc(70vw - 106px), 790px"
        />
      </div>
    );
  } else {
    return (
      <div className={styles.imageWrapper}>
        <ReactPlayer url={url} controls={true} width="100%" height="100%" />
      </div>
    );
  }
};

export default Media;
