import SocialImage, { socialImageUrl } from "../components/SocialImage.tsx";
import { type PageProps } from "$fresh/server.ts";
import Header from "../components/Header.tsx";
import Footer from "../islands/Footer.tsx";
import MotionEffects from "../islands/MotionEffects.tsx";

const SITE_TITLE = "Hrvoje Pavlinovic";
const SITE_URL = "https://hrvoje.pavlinovic.com";
const STYLESHEET_URL = "/styles.css?v=20261214-ink-2";

const deriveDefaultTitle = (pathname: string) => {
  if (pathname === "/" || pathname === "") return SITE_TITLE;

  const cleanedPath = pathname.replace(/^\/+|\/+$/g, "");
  if (!cleanedPath) return SITE_TITLE;

  const lastSegment = cleanedPath.split("/").pop() ?? "";
  if (!lastSegment) return SITE_TITLE;

  const words = lastSegment.split(/[-_]/g).map((word) =>
    word ? word[0].toUpperCase() + word.slice(1) : ""
  ).filter(Boolean);

  if (words.length === 0) return SITE_TITLE;

  return `${words.join(" ")} \u2014 ${SITE_TITLE}`;
};

const deriveCanonicalUrl = (pathname: string) => {
  const normalizedPath = pathname === "/" ? "" : pathname.replace(/\/+$/g, "");
  return `${SITE_URL}${normalizedPath}`;
};

export default function App({ Component, url }: PageProps) {
  const canonicalUrl = deriveCanonicalUrl(url.pathname);
  const defaultTitle = deriveDefaultTitle(url.pathname);

  // Check if current URL is a specific route that handles its own SEO
  const isCustomSEORoute = url.pathname === "/" ||
    url.pathname.startsWith("/blog/") ||
    url.pathname === "/blog" ||
    url.pathname.startsWith("/projects/") ||
    url.pathname === "/projects" ||
    url.pathname === "/about" ||
    url.pathname === "/cv" ||
    url.pathname === "/webstats" ||
    url.pathname.startsWith("/branding/");

  return (
    <html lang="en" class="dark">
      <head>
        {/* Immediate theme script - must be first */}
        <script>
          {`
            (function() {
              let savedTheme;
              try { savedTheme = localStorage.getItem('theme'); } catch (_) {}
              const dark = savedTheme === 'dark' ? true : savedTheme === 'light' ? false :
                matchMedia('(prefers-color-scheme: dark)').matches;
              document.documentElement.classList.toggle('dark', dark);
            })();
          `}
        </script>

        {/* Basic Meta Tags */}
        <meta charset="utf-8" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        />

        {/* Default SEO tags - only for homepage and routes without custom SEO */}
        {!isCustomSEORoute && (
          <>
            <title>{defaultTitle}</title>
            <meta
              name="description"
              content="Hrvoje Pavlinovic builds reliable backend systems for live commerce, payments, logistics, and complex product workflows."
            />
            <meta
              name="keywords"
              content="Hrvoje Pavlinovic, senior backend engineer, backend systems, TypeScript, Node.js, AWS, PostgreSQL, live commerce, payments, logistics, PLAYGRND, Memoato"
            />
            <meta name="author" content="Hrvoje Pavlinovic" />
            <meta name="robots" content="index, follow" />
            <link rel="canonical" href={canonicalUrl} />

            {/* Open Graph Meta Tags */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={canonicalUrl} />
            <meta property="og:site_name" content="Hrvoje Pavlinovic" />
            <meta property="og:title" content={defaultTitle} />
            <meta
              property="og:description"
              content="Senior backend engineer building reliable systems for real businesses."
            />

            {/* Twitter Card Meta Tags */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:site" content="@0xhp10" />
            <meta name="twitter:creator" content="@0xhp10" />
            <meta name="twitter:title" content={defaultTitle} />
            <meta
              name="twitter:description"
              content="Senior backend engineer building reliable systems for real businesses."
            />

            <meta name="twitter:url" content={canonicalUrl} />
            <SocialImage
              src={socialImageUrl("home")}
              alt="Hrvoje Pavlinovic — Senior Backend & Product Engineer"
            />
          </>
        )}

        {/* Always include icons and style resources regardless of route */}
        <link rel="icon" href="/hp.svg" type="image/svg+xml" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/hp-180.png"
        />
        <link rel="manifest" href="/site.webmanifest?v=20261214" />
        <meta
          name="theme-color"
          content="#fafaf8"
          media="(prefers-color-scheme: light)"
        />
        <meta
          name="theme-color"
          content="#141519"
          media="(prefers-color-scheme: dark)"
        />

        {/* Preload and Resource Hints */}
        <link
          rel="preload"
          href="/fonts/manrope-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="preload" href={STYLESHEET_URL} as="style" />
        <link rel="stylesheet" href={STYLESHEET_URL} />
        <link rel="stylesheet" href="/footer-20261022-v2.css?v=20261214" />

        {/* Databuddy Analytics - Only in production */}
        {url.hostname === "hrvoje.pavlinovic.com" && (
          <script
            src="https://cdn.databuddy.cc/databuddy.js"
            data-client-id="M-4ShisWAZcWCPjl6j3u-"
            data-track-screen-views="true"
            data-track-attributes="true"
            data-track-performance="true"
            data-track-web-vitals="true"
            data-track-errors="true"
            data-track-sessions="true"
            data-track-outgoing-links="true"
            defer
          >
          </script>
        )}
      </head>
      <body class="min-h-screen">
        <a class="skip-link" href="#main-content">Skip to content</a>
        <Header pathname={url.pathname} />
        <main id="main-content" tabIndex={-1} class="w-full">
          <Component />
        </main>
        <Footer />
        <MotionEffects />
      </body>
    </html>
  );
}
