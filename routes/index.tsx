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

const homeData: HomeData = {
  ...homeDataJson,
  ctaLinks: homeDataJson.ctaLinks as HomeData["ctaLinks"],
};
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
        <title>{homeData.metaTitle}</title>
        <meta name="title" content={homeData.metaTitle} />
        <link rel="stylesheet" href="/home-20261214.css?v=3" />
        <link rel="stylesheet" href="/recommendations.css" />
        <link
          rel="preload"
          href="/fonts/source-sans-3-latin-wght-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <meta
          name="description"
          content={homeData.description}
        />
        <meta
          name="keywords"
          content="Hrvoje Pavlinovic, senior backend engineer, backend systems, TypeScript, Node.js, AWS, PostgreSQL, live commerce, payments, logistics, product engineering"
        />
        <meta name="author" content={homeData.name} />
        <meta name="robots" content="index, follow" />
        <meta name="language" content="English" />

        {/* Open Graph / Facebook */}
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://hrvoje.pavlinovic.com" />
        <meta property="og:title" content={homeData.metaTitle} />
        <meta
          property="og:description"
          content={homeData.description}
        />

        <meta property="og:site_name" content={homeData.name} />
        <meta property="profile:first_name" content="Hrvoje" />
        <meta property="profile:last_name" content="Pavlinovic" />
        <meta property="profile:username" content="0xhp10" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@0xhp10" />
        <meta name="twitter:creator" content="@0xhp10" />
        <meta name="twitter:title" content={homeData.metaTitle} />
        <meta
          name="twitter:description"
          content={homeData.description}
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
              "description": homeData.description,
              "image": `https://hrvoje.pavlinovic.com${homeData.avatar.src}`,
              "url": "https://hrvoje.pavlinovic.com",
              "sameAs": [
                "https://x.com/0xhp10",
                "https://github.com/hrvojepavlinovic",
                "https://linkedin.com/in/hpavlino",
              ],
              "jobTitle": "Senior Backend Engineer",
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
              "workLocation": {
                "@type": "Place",
                "name": homeData.location,
              },
            }),
          }}
        />
        <SocialImage
          src={socialImageUrl("home")}
          alt={homeData.metaTitle}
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
