import Link from "next/link";
import styles from "../styles/ProjectNavigator.module.css";

const ProjectNavigator = ({ title, id }) => {
  return (
    <nav className={styles.container} aria-label="Project navigation">
      <p>
        Next
        <br />
        Project
      </p>
      <Link href="/projects/[id]" as={`/projects/${id}`}>
        <h2>{title}</h2>
      </Link>
      <Link href="/" as="/" className={styles.homeLink}>
        Home
      </Link>
    </nav>
  );
};

export default ProjectNavigator;
