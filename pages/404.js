import Head from "next/head";
import Header from "../components/Header";

import styles from "../styles/404.module.css";

const Custom404 = () => {
  return (
    <>
      <Head>
        <title>Page Not Found | Wensday</title>
        <meta name="robots" content="noindex" />
      </Head>
      <Header />
      <main className={styles.container}>
        <h1>Error 404</h1>
      </main>
    </>
  );
};

export default Custom404;
