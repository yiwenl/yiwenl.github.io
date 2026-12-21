// model
import SiteData from "../../model/data";

import styles from "../../styles/Project.module.css";

import Image from "next/image";
import { useEffect, useRef } from "react";

// components
import Meta from "../../components/Meta";
import Header from "../../components/Header";
import Media from "../../components/Media";
import Footer from "../../components/Footer";
import ProjectNavigator from "../../components/ProjectNavigator";

const Project = ({ project }) => {
  const { projects } = SiteData;
  let index = -1;
  projects.forEach((p, i) => {
    if (p.id === project.id) {
      index = i;
    }
  });
  const nextIndex = index === projects.length - 1 ? 0 : index + 1;
  const nextProject = projects[nextIndex];
  const { medias, description, coverVideo, credit } = project;
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    // Native controls remain available when the browser blocks autoplay.
    video.play().catch(() => {});
  }, [coverVideo]);

  return (
    <>
      <Meta title={`Wensday | ${project.title}`} />
      <Header />
      <div>
        {coverVideo ? (
          <video
            ref={videoRef}
            className={styles.coverVideo}
            style={{ aspectRatio: project.coverVideoAspectRatio }}
            src={coverVideo}
            poster={project.innerCover}
            aria-label={project.coverAlt || project.title}
            muted
            playsInline
            loop
            controls
            preload="none"
          />
        ) : (
          <div className={styles.imageWrapperMain}>
            <Image
              src={project.innerCover}
              fill
              alt={project.coverAlt || project.title}
            />
          </div>
        )}
        <div className={styles.container}>
          <div className={styles.description}>
            <p>{description}</p>
            {credit && (
              <a className={styles.credit} href={credit.url}>
                {credit.label}
              </a>
            )}
          </div>

          <div className={styles.medias}>
            {medias.map((m, i) => (
              <Media key={"media" + i} media={m} />
            ))}
          </div>
        </div>
      </div>
      <ProjectNavigator title={nextProject.title} id={nextProject.id} />
      <Footer mini={true} />
    </>
  );
};
export default Project;

export const getStaticProps = async (context) => {
  const project = SiteData.projects.find((p) => p.id === context.params.id);
  return {
    props: {
      project,
    },
  };
};

export const getStaticPaths = async () => {
  const { projects } = SiteData;
  const ids = projects.map((p) => p.id);
  const paths = ids.map((id) => ({ params: { id: id.toString() } }));

  return {
    paths,
    fallback: false,
  };
};
