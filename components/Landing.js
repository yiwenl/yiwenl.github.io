import styles from "../styles/Landing.module.css";
import ResponsiveImage from "./ResponsiveImage";
import sets from "../model/image-sets.json";

const LINES = [
  "WENSDAY is the portfolio of",
  "Yi-Wen LIN — creative coder and generative artist from Taiwan.",
  "Based in London, UK. Working remotely with clients and partners worldwide.",
];

const Landing = () => {
  return (
    <div className={styles.container}>
      <picture>
        <source media="(max-aspect-ratio: 2/3)" sizes="66.67vh" srcSet={sets.portrait} />
        <ResponsiveImage
          className={styles.cover}
          src="/assets/cover.jpg"
          sizes="max(100vw, calc(100vh * 16 / 9))"
          alt=""
          fill
          priority
        />
      </picture>
      <h1 className={styles.headline}>
        {LINES.map((text, i) => (
          <span
            key={i}
            className={`${styles.line} ${styles.fadeInUp}${i === 2 ? ` ${styles.lineGapBefore}` : ""
              }`}
            style={{ "--fade-delay": `${i * 80}ms` }}
          >
            {text}
          </span>
        ))}
      </h1>
    </div>
  );
};

export default Landing;
