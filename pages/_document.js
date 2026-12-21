import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  const verification = process.env.GOOGLE_SITE_VERIFICATION;
  return (
    <Html lang="en">
      <Head>
        {verification && <meta name="google-site-verification" content={verification} />}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
