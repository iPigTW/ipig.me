import "@mantine/core/styles.css";
import "../styles/globals.css";
import Head from "next/head";
import { MantineProvider } from "@mantine/core";
import { theme } from "../theme";

const description =
  "Portfolio of iPig — a 14-year-old developer from Taiwan building Discord bots, study apps and web experiences.";

export default function App({ Component, pageProps }: any) {
  return (
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <Head>
        <title>iPig — Developer from Taiwan</title>
        <meta
          name="viewport"
          content="minimum-scale=1, initial-scale=1, width=device-width"
        />
        <meta name="description" content={description} />

        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ipig.me/" />
        <meta property="og:title" content="iPig — Developer from Taiwan" />
        <meta property="og:description" content={description} />
        <meta property="og:image" content="https://ipig.me/ipig.png" />

        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content="iPig — Developer from Taiwan" />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content="https://ipig.me/ipig.png" />

        <meta name="theme-color" content="#0a0c11" />
        <link rel="icon" href="/ipig.png" />
        <link rel="canonical" href="https://ipig.me/" />
      </Head>
      <Component {...pageProps} />
    </MantineProvider>
  );
}
