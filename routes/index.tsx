import SocialImage, { socialImageUrl } from "../components/SocialImage.tsx";
import { Head } from "$fresh/runtime.ts";
import { Handlers, PageProps } from "$fresh/server.ts";
import HomePage from "../islands/HomePage.tsx";
import homeDataJson from "../data/home.json" with { type: "json" };
import blogDataJson from "../data/blog.json" with { type: "json" };
import aiUsageJson from "../data/ai-usage.json" with { type: "json" };
import cvDataJson from "../data/cv.json" with { type: "json" };
import { HomeData } from "../types/home.ts";
import { BlogArticle } from "../types/blog.ts";
import { AIUsageSnapshot } from "../types/aiUsage.ts";
import {
  getMemoatoPublicStats,
  MemoatoPublicStats,
} from "../utils/memoatoStats.ts";
import { calculateReadingTime } from "../utils/blog.ts";
import { summarizeAIUsage } from "../utils/aiUsage.ts";

const homeData = homeDataJson as HomeData;
const aiUsageSnapshot = aiUsageJson as AIUsageSnapshot;
const latestArticles = (blogDataJson.articles as BlogArticle[])
  .toSorted((a, b) =>
    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
  .slice(0, 3)
  .map((article) => ({
    title: article.title,
    slug: article.slug,
    shortDescription: article.shortDescription,
    tag: article.tags[0] ?? "Note",
    createdAt: article.createdAt,
    readingTime: calculateReadingTime(article.fullText),
  }));

interface HomeRouteData {
  home: HomeData;
  memoatoStats: MemoatoPublicStats | null;
  aiUsage: ReturnType<typeof summarizeAIUsage>;
  latestArticles: typeof latestArticles;
}

export const handler: Handlers<HomeRouteData> = {
  async GET(req, ctx) {
    const url = new URL(req.url);
    const host = req.headers.get("host") ?? "";
    const forceRefresh = url.searchParams.get("refresh") === "1" ||
      url.hostname === "localhost" ||
      url.hostname === "127.0.0.1" ||
      url.hostname === "0.0.0.0" ||
      host.includes("localhost") ||
      host.includes("127.0.0.1") ||
      host.includes("0.0.0.0");
    const memoatoStats = await getMemoatoPublicStats({ forceRefresh });
    return ctx.render({
      home: homeData,
      memoatoStats,
      aiUsage: summarizeAIUsage(aiUsageSnapshot),
      latestArticles,
    });
  },
};

export default function Home({ data }: PageProps<HomeRouteData>) {
  return (
    <>
      <Head>
        {/* Primary Meta Tags */}
        <title>Hrvoje Pavlinovic</title>
        <meta name="title" content="Hrvoje Pavlinovic" />
        <link rel="stylesheet" href="/home-20261016.css" />
        <link
          rel="preload"
          href="/fonts/source-sans-3-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <meta
          name="description"
          content="Hrvoje Pavlinović is a software engineer in Split, founder of HILLS Lab and a developer of PLAYGRND and Memoato. He works on live auctions at Tilt."
        />
        <meta
          name="keywords"
          content="Hrvoje Pavlinovic, senior backend engineer, backend systems, TypeScript, Node.js, AWS, PostgreSQL, live commerce, payments, logistics, product engineering"
        />
        <meta name="author" content="Hrvoje Pavlinovic" />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://hrvoje.pavlinovic.com" />
        <meta property="og:title" content="Hrvoje Pavlinovic" />
        <meta
          property="og:description"
          content="Hrvoje Pavlinović is a software engineer in Split, founder of HILLS Lab and a developer of PLAYGRND and Memoato. He works on live auctions at Tilt."
        />

        <meta property="og:site_name" content="Hrvoje Pavlinovic" />
        <meta property="profile:first_name" content="Hrvoje" />
        <meta property="profile:last_name" content="Pavlinovic" />
        <meta property="profile:username" content="0xhp10" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@0xhp10" />
        <meta name="twitter:creator" content="@0xhp10" />
        <meta name="twitter:title" content="Hrvoje Pavlinovic" />
        <meta
          name="twitter:description"
          content="Hrvoje Pavlinović is a software engineer in Split, founder of HILLS Lab and a developer of PLAYGRND and Memoato. He works on live auctions at Tilt."
        />

        {/* Canonical URL */}
        <link rel="canonical" href="https://hrvoje.pavlinovic.com" />

        {/* JSON-LD structured data */}
        <script
          type="application/ld+json"
          // deno-lint-ignore react-no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Hrvoje Pavlinovic",
              "alternateName": "@0xhp10",
              "description":
                "Hrvoje Pavlinović is a software engineer in Split, founder of HILLS Lab and a developer of PLAYGRND and Memoato. He works on live auctions at Tilt.",
              "image": "https://hrvoje.pavlinovic.com/pfptbs.png",
              "url": "https://hrvoje.pavlinovic.com",
              "sameAs": [
                "https://twitter.com/0xhp10",
                "https://github.com/hrvoje-pavlinovic",
                "https://linkedin.com/in/hpavlino",
              ],
              "jobTitle": "Software Engineer",
              "knowsAbout": [
                "Software Engineering",
                "Backend Systems",
                "TypeScript",
                "Node.js",
                "AWS",
                "PostgreSQL",
                "Live Commerce",
                "Payments",
                "Logistics",
              ],
              "foundingLocation": {
                "@type": "Place",
                "name": "Croatia",
              },
            }),
          }}
        />
        <SocialImage
          src={socialImageUrl("home")}
          alt="Hrvoje Pavlinovic — Senior Backend & Product Engineer"
        />
      </Head>

      <HomePage
        data={data.home}
        memoatoStats={data.memoatoStats}
        aiUsage={data.aiUsage}
        latestArticles={data.latestArticles}
        references={cvDataJson.references}
      />
    </>
  );
}
