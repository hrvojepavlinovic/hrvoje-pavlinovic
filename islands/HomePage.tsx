import Arrow from "../components/ProjectArrow.tsx";
import Recommendation from "../components/Recommendation.tsx";
import { trackEvent } from "../utils/track.ts";
import { renderTemplateWithComponents } from "../utils/contentTokens.tsx";
import { HomeData } from "../types/home.ts";
import { Reference } from "../types/cv.ts";
import { MemoatoPublicStats } from "../utils/memoatoStats.ts";
import { AIUsageSummary } from "../types/aiUsage.ts";

export interface HomeArticlePreview {
  title: string;
  slug: string;
  shortDescription: string;
  tag: string;
  createdAt: string;
  readingTime: number;
}

export interface HomePageProps {
  data: HomeData;
  memoatoStats?: MemoatoPublicStats | null;
  aiUsage: AIUsageSummary;
  latestArticles: HomeArticlePreview[];
  references: Reference[];
}

const handleTrackedLink = (target: string) => {
  trackEvent({ type: "click", clickType: "link", target });
};

export default function HomePage({
  data,
  memoatoStats,
  aiUsage,
  latestArticles,
  references,
}: HomePageProps) {
  const dateFormatter = new Intl.DateTimeFormat("en-GB", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "Europe/Zagreb",
  });
  const numberFormatter = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 1,
  });
  const tokenFormatter = new Intl.NumberFormat("en-US", {
    notation: "compact",
    maximumFractionDigits: 1,
  });
  const snapshotDate = dateFormatter.format(new Date(aiUsage.generatedAt));
  const snapshotStale = Date.now() - Date.parse(aiUsage.generatedAt) >
    2 * 24 * 60 * 60 * 1000;
  const allTimeUsage = aiUsage.periods.find((period) =>
    period.label === "All time"
  );
  const categories = (memoatoStats?.categories ?? []).filter((category) =>
    ["weight", "push-ups", "pull-ups"].includes(category.slug) &&
    category.year !== null && Number.isFinite(category.year)
  );

  const teams = data.teams.flatMap((team) => {
    const reference = references.find((ref) => ref.company === team.company);
    return reference ? [{ ...team, reference }] : [];
  });
  const { feature, memoato } = data;
  return (
    <div class="site-canvas home-profile">
      <div class="home-content">
        <section class="home-intro" aria-labelledby="home-title">
          <h1 id="home-title">
            {data.title.split("\n").map((line, i) => (
              <span key={line}>{i > 0 && " "}{line}</span>
            ))}
          </h1>
          <div class="home-portrait">
            <img
              src={data.avatar.src}
              srcSet={`${data.avatar.small} 500w, ${data.avatar.src} 1000w`}
              sizes="(max-width: 700px) 57vw, (max-width: 1200px) 39vw, 440px"
              alt={data.avatar.alt}
              width="1000"
              height="1000"
              loading="eager"
            />
          </div>
          <div class="home-copy">
            <p class="home-role">{renderTemplateWithComponents(data.role)}</p>
            {data.heroParagraphs.map((text) => <p key={text}>{text}</p>)}
            <div class="home-actions">
              {data.ctaLinks.map((cta) => (
                <a
                  key={cta.href}
                  href={cta.href}
                  class={`home-button ${cta.variant}`}
                  onClick={() => handleTrackedLink(cta.trackingTarget)}
                >
                  {cta.variant === "secondary" && (
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="1.7"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 2h8l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM14 2v6h5M8 12h7M8 16h6" />
                    </svg>
                  )}
                  {cta.label}
                  {cta.variant === "primary" && <Arrow diagonal />}
                </a>
              ))}
              <span class="home-location">
                <svg
                  width="17"
                  height="17"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.8"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.65" />
                </svg>
                {data.location}
              </span>
            </div>
          </div>
        </section>

        <nav
          class="home-teams"
          aria-label="Jump to work and recommendations by company"
        >
          <span>Worked with</span>
          {teams.map(({ id, company, reference }) => (
            <a
              key={id}
              href={`#work-${id}`}
              aria-label={`My work at ${company} and recommendation from ${reference.person}`}
              onClick={() => handleTrackedLink(`home-team-${id}`)}
            >
              <img src={reference.logo} alt={company} height="32" width="118" />
            </a>
          ))}
        </nav>

        <section
          id="playgrnd"
          class="home-feature"
          aria-labelledby="playgrnd-title"
        >
          <div class="feature-photo">
            <img
              class="feature-field"
              src={feature.image}
              width="1774"
              height="887"
              alt=""
            />
            <div class="feature-story">
              <h2 id="playgrnd-title">
                <a
                  href="https://playgrnd.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleTrackedLink("home-live-playgrnd")}
                >
                  <img
                    src="/projects/playgrnd-2030.svg"
                    width="42"
                    height="36"
                    alt=""
                  />
                  <span>{feature.name}</span>
                  <Arrow diagonal />
                </a>
              </h2>
              <p>{feature.intro}</p>
              <p>{feature.business}</p>
              <div class="feature-actions">
                <a
                  href={feature.pitch}
                  target="_blank"
                  rel="noopener noreferrer"
                  class="home-button pitch-link"
                  onClick={() => handleTrackedLink("playgrnd-investor-pitch")}
                >
                  Investor pitch<Arrow diagonal />
                </a>
                <a
                  href={feature.email}
                  class="home-link"
                  onClick={() => handleTrackedLink("playgrnd-investor-contact")}
                >
                  Discuss investing<Arrow diagonal />
                </a>
              </div>
            </div>
            <a
              class="feature-replay"
              href={feature.goal}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackedLink("playgrnd-watch-goal")}
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 32 32"
                aria-hidden="true"
              >
                <circle cx="16" cy="16" r="16" fill="white" />
                <path d="M13 10.5v11l9-5.5Z" fill="#121419" />
              </svg>
              {feature.goalLabel}
            </a>
          </div>
          <div class="feature-facts">
            <p>
              <strong>{numberFormatter.format(feature.matches)}</strong>{" "}
              matches and{" "}
              <strong>{numberFormatter.format(feature.players)}</strong>{" "}
              player records as of{" "}
              <time dateTime={feature.asOf}>
                {dateFormatter.format(new Date(feature.asOf))}
              </time>. In{" "}
              {feature.viewMonth}, the app and our social channels had{" "}
              <strong>{numberFormatter.format(feature.views)}</strong>{" "}
              views combined.
            </p>
            <div class="feature-sources">
              <a
                href={feature.stats}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleTrackedLink("playgrnd-stats")}
              >
                Public stats<Arrow diagonal />
              </a>
              <a
                href={feature.match}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleTrackedLink("playgrnd-match")}
              >
                Match sheet<Arrow diagonal />
              </a>
              <a
                href="/projects/playgrnd"
                onClick={() => handleTrackedLink("home-project-PLAYGRND")}
              >
                How I built it<Arrow />
              </a>
            </div>
          </div>
        </section>

        <section
          id="work"
          class="home-section home-work"
          aria-labelledby="home-work-title"
        >
          <div class="home-section-heading" id="recommendations">
            <h2 id="home-work-title">Work &amp; references</h2>
            <a
              class="home-link"
              href="/cv"
              onClick={() => handleTrackedLink("home-work-cv")}
            >
              Full CV<Arrow />
            </a>
          </div>
          {teams.map((team) => (
            <article id={`work-${team.id}`} key={team.id} class="home-team">
              <div class="team-story">
                <a
                  class="recommendation-brand"
                  href={team.reference.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    handleTrackedLink(`recommendation-company-${team.company}`)}
                >
                  <img
                    src={team.reference.logo}
                    width="120"
                    height="30"
                    loading="lazy"
                    alt={team.company}
                  />
                </a>
                <h3>{team.headline}</h3>
                <p>{team.detail}</p>
              </div>
              <Recommendation
                reference={team.reference}
                showCompany={false}
                onTrack={handleTrackedLink}
              />
            </article>
          ))}
        </section>

        <section
          id="selected-work"
          class="home-section home-project"
          aria-labelledby="home-project-title"
        >
          <a
            class="home-project-image"
            href={memoato.href}
            onClick={() => handleTrackedLink("home-project-Memoato")}
          >
            <img
              src={memoato.image}
              alt={memoato.imageAlt}
              width={memoato.width}
              height={memoato.height}
              loading="lazy"
              decoding="async"
            />
          </a>
          <div>
            <h2 id="home-project-title">{memoato.name}</h2>
            <p>{memoato.description}</p>
            <div class="home-actions">
              <a
                href={memoato.href}
                class="home-link"
                onClick={() => handleTrackedLink("home-project-Memoato")}
              >
                How it works<Arrow />
              </a>
              <a
                href="/projects"
                class="home-link"
                onClick={() => handleTrackedLink("home-projects")}
              >
                All projects<Arrow />
              </a>
            </div>
          </div>
        </section>

        <section
          class="home-section home-writing"
          aria-labelledby="home-writing-title"
        >
          <div class="home-section-heading">
            <h2 id="home-writing-title">Writing</h2>
            <a
              class="home-link"
              href="/blog"
              onClick={() => handleTrackedLink("home-all-blog-posts")}
            >
              All writing<Arrow />
            </a>
          </div>
          <div class="home-article-list">
            {latestArticles.map((article) => (
              <article key={article.slug}>
                <div class="home-article-meta">
                  <time dateTime={article.createdAt}>
                    {dateFormatter.format(new Date(article.createdAt))}
                  </time>
                  <span>{article.readingTime} min read</span>
                </div>
                <div>
                  <h3>
                    <a
                      href={`/blog/${article.slug}`}
                      onClick={() =>
                        handleTrackedLink(`home-blog-${article.slug}`)}
                    >
                      {article.title}
                      <Arrow diagonal />
                    </a>
                  </h3>
                  <p>{article.shortDescription}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          class="home-section home-personal"
          aria-labelledby="home-personal-title"
        >
          <div>
            <h2 id="home-personal-title">Off the clock</h2>
            <p>{data.personalNote}</p>
            <a
              class="home-link"
              href="/about"
              onClick={() => handleTrackedLink("home-about")}
            >
              More about me<Arrow />
            </a>
          </div>
          <div class="home-personal-data divided-list">
            {categories.length > 0 && (
              <details>
                <summary>Personal stats from Memoato</summary>
                <dl>
                  {categories.map((category) => (
                    <div key={category.slug}>
                      <dt>
                        {category.title}
                        {category.slug === "weight"
                          ? " · latest log"
                          : " · this year"}
                      </dt>
                      <dd>
                        {category.url
                          ? (
                            <a
                              href={category.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() =>
                                handleTrackedLink(
                                  `memoato-category-${category.slug}`,
                                )}
                            >
                              {numberFormatter.format(category.year!)}
                              {category.unit ? ` ${category.unit}` : ""}
                            </a>
                          )
                          : (
                            <span>
                              {numberFormatter.format(category.year!)}
                              {category.unit ? ` ${category.unit}` : ""}
                            </span>
                          )}
                      </dd>
                    </div>
                  ))}
                </dl>
                {memoatoStats?.generatedAt && (
                  <p class="home-data-note">
                    Data retrieved{" "}
                    {dateFormatter.format(new Date(memoatoStats.generatedAt))}.
                  </p>
                )}
                <a
                  class="home-link"
                  href="https://app.memoato.com/u/0xhp10"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleTrackedLink("memoato-profile-stats")}
                >
                  View public profile<Arrow diagonal />
                </a>
              </details>
            )}
            <details>
              <summary>Codex usage · {snapshotDate}</summary>
              <p class="home-data-note">
                Manually updated snapshot.{snapshotStale
                  ? " This is a historical record."
                  : ""}
              </p>
              {allTimeUsage && (
                <p>
                  {tokenFormatter.format(allTimeUsage.totalTokens)}{" "}
                  tokens across {numberFormatter.format(allTimeUsage.requests)}
                  {" "}
                  calls, recorded up to {snapshotDate}.
                </p>
              )}
            </details>
          </div>
        </section>

        <section
          class="home-contact-close home-section"
          aria-labelledby="home-contact-title"
        >
          <h2 id="home-contact-title">Get in touch</h2>
          <p>{data.contact}</p>
          <a
            href="mailto:hrvoje@pavlinovic.com"
            class="home-email"
            onClick={() => handleTrackedLink("home-contact-close")}
          >
            hrvoje@pavlinovic.com<Arrow diagonal />
          </a>
          <p>
            For work with the studio, visit{" "}
            <a
              href="https://hills-lab.hr"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => handleTrackedLink("hills_lab")}
            >
              HILLS Lab
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
