// model
import SiteData from "../../model/data";

import styles from "../../styles/Project.module.css";

import Head from "next/head";

// components
import Meta from "../../components/Meta";
import Header from "../../components/Header";
import CoverVideo from "../../components/CoverVideo";
import Media from "../../components/Media";
import ResponsiveImage from "../../components/ResponsiveImage";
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

  return (
    <>
      <Meta
        path={`/projects/${project.id}/`}
        title={`${project.title} | Yi-Wen Lin | Wensday`}
        description={project.seoDescription}
        image={project.homeCover?.src || project.innerCover}
        imageAlt={project.homeCover?.alt || project.coverAlt || project.title}
      />
      {/* On mobile the description shares the first viewport with the cover. */}
      <Head>
        <link
          rel="preload"
          href="/fonts/description.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          media="(max-width: 768px)"
        />
      </Head>
      <Header />
      <main>
        <h1 className={styles.projectTitle}>{project.title}</h1>
        {coverVideo ? (
          <CoverVideo key={coverVideo} project={project} />
        ) : (
          <div className={styles.imageWrapperMain}>
            <ResponsiveImage
              src={project.innerCover}
              priority
              sizes="100vw"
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
            {medias.map((m) => (
              <Media key={m.url} media={m} cover={project.innerCover} />
            ))}
          </div>
        </div>
      </main>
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
