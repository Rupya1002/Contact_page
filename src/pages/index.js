import Head from "next/head";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Head>
        <title>SPATS - Contact Us | Interstellar Communication</title>
        <meta name="description" content="Connect with SPATS IIT Kharagpur through our cosmic contact portal. Reach out to our space technology team." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Contact />
    </>
  );
}
