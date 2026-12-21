// model
import SiteData from "../model/data";

// components
import Meta from "../components/Meta";
import Header from "../components/Header";
import Landing from "../components/Landing";
import ProjectList from "../components/ProjectList";
import Footer from "../components/Footer";

export default function Home({ projects }) {
  return (
    <>
      <Meta
        path="/"
        title="Yi-Wen Lin | Creative Coder & Generative Artist | Wensday"
        description="Explore interactive installations, data visualisations and generative art by Yi-Wen Lin, a Taiwanese creative coder based in London."
      />
      <Header />
      <main>
        <Landing />
        <ProjectList projects={projects} />
      </main>
      <Footer />
    </>
  );
}

export const getStaticProps = async () => {
  return {
    props: {
      projects: SiteData.projects,
    },
  };
};
