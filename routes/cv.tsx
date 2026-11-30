import SocialImage, { socialImageUrl } from "../components/SocialImage.tsx";
import { Head } from "$fresh/runtime.ts";
import CVPage from "../islands/CVPage.tsx";

export default function CV() {
  return (
    <>
      <Head>
        <link rel="stylesheet" href="/profile-20261016-v2.css?v=20261130" />
        <link rel="stylesheet" href="/recommendations.css" />
        <link
          rel="preload"
          href="/fonts/source-sans-3-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <title>CV — Hrvoje Pavlinovic</title>
        <meta
          name="description"
          content="Professional experience and projects by Hrvoje Pavlinovic, a senior backend engineer focused on commerce systems, payments, logistics, AWS infrastructure, and reliable delivery."
        />
        <meta
          name="keywords"
          content="Hrvoje Pavlinovic, Resume, CV, Software Engineer, Backend Engineering, Commerce Systems, Payments, Logistics, AWS, PLAYGRND, Memoato"
        />
        <meta name="author" content="Hrvoje Pavlinovic" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://hrvoje.pavlinovic.com/cv" />

        {/* Open Graph meta tags */}
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://hrvoje.pavlinovic.com/cv" />
        <meta
          property="og:title"
          content="CV — Hrvoje Pavlinovic"
        />
        <meta
          property="og:description"
          content="Professional experience and projects by Hrvoje Pavlinovic, focused on backend systems, commerce workflows, and reliable delivery."
        />

        <meta property="og:site_name" content="Hrvoje Pavlinovic" />

        {/* Social preview meta tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="CV — Hrvoje Pavlinovic"
        />
        <meta
          name="twitter:description"
          content="Professional experience and projects by Hrvoje Pavlinovic, focused on backend systems, commerce workflows, and reliable delivery."
        />

        <SocialImage
          src={socialImageUrl("cv")}
          alt="Hrvoje Pavlinovic — Experience and CV"
        />
      </Head>

      <CVPage />
    </>
  );
}
