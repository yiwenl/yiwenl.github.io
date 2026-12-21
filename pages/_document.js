import { Html, Head, Main, NextScript } from "next/document";

export default function Document({ __NEXT_DATA__ }) {
  const verification = process.env.GOOGLE_SITE_VERIFICATION;
  const hasVisibleTitle = ["/", "/about", "/generative"].includes(__NEXT_DATA__.page);

  return (
    <Html lang="en">
      <Head>
        {verification && <meta name="google-site-verification" content={verification} />}
        <link
          rel="preload"
          href="/fonts/inconsolata-v37-latin-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        {hasVisibleTitle && (
          <link
            rel="preload"
            href="/fonts/title.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
