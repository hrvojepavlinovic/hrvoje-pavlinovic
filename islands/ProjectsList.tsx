import { trackEvent } from "../utils/track.ts";
import { Project, projectStatus } from "../types/projects.ts";
import ProjectArrow from "../components/ProjectArrow.tsx";

interface ProjectsListProps {
  projects: Project[];
}

function tracked(target: string) {
  trackEvent({ type: "click", clickType: "link", target });
}

export default function ProjectsList({ projects }: ProjectsListProps) {
  const active = projects.filter((p) => p.status !== "sunsetted");
  const archive = projects.filter((p) => p.status === "sunsetted");

  return (
    <>
      <section
        id="products"
        aria-label="Products and studio"
        class="project-products"
      >
        {active.map((project) => {
          const studio = project.kind === "studio";
          const titleId = studio
            ? "project-studio-title"
            : `${project.id}-title`;
          return (
            <article
              key={project.id}
              class="project-row"
              id={studio ? "studio" : project.id}
              aria-labelledby={titleId}
            >
              <div class="project-row-copy">
                <div class="project-name-row">
                  {studio && project.image && (
                    <img
                      src={project.image}
                      alt=""
                      width="40"
                      height="40"
                      loading="lazy"
                    />
                  )}
                  <h2 id={titleId}>
                    <a
                      href={`/projects/${project.id}`}
                      onClick={() => tracked(`${project.id}-details`)}
                    >
                      {project.name}
                    </a>
                  </h2>
                  {!studio && (
                    <span class="project-status">
                      {project.statusLabel ?? projectStatus[project.status]}
                    </span>
                  )}
                </div>
                <p class="project-description">{project.description}</p>
                <div class="project-contribution">
                  <h3>My part</h3>
                  <p>{project.contribution}</p>
                </div>
                <p class="project-stack">{project.technologies?.join(" · ")}</p>
                <div class="project-actions">
                  <a
                    class="project-primary"
                    href={`/projects/${project.id}`}
                    onClick={() => tracked(`${project.id}-details`)}
                  >
                    {studio ? "About the studio" : "Read the case study"}
                    <ProjectArrow />
                  </a>
                  {project.url && (
                    <a
                      class="project-link"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => tracked(`${project.id}-live`)}
                    >
                      {studio ? "Visit" : "Open"} {project.name}
                      <ProjectArrow diagonal />
                    </a>
                  )}
                </div>
              </div>
              {project.screenshot && (
                <a
                  href={`/projects/${project.id}`}
                  class={project.prototype
                    ? "project-media project-prototype"
                    : "project-media"}
                  onClick={() => tracked(`${project.id}-preview`)}
                  aria-label={studio
                    ? `About ${project.name}`
                    : `${project.name} case study`}
                >
                  <img
                    src={project.screenshot.src}
                    srcSet={project.screenshot.srcSet}
                    sizes="(max-width: 740px) calc(100vw - 4rem), (max-width: 1152px) 52vw, 575px"
                    alt={project.screenshot.alt}
                    width={project.screenshot.width}
                    height={project.screenshot.height}
                    loading={project.id === "playgrnd" ? "eager" : "lazy"}
                    decoding="async"
                  />
                  {project.prototype && (
                    <span>
                      {project.prototype.title} · Design preview<ProjectArrow />
                    </span>
                  )}
                </a>
              )}
            </article>
          );
        })}
      </section>

      {archive.length > 0 && (
        <section
          id="archive"
          class="project-archive project-section"
          aria-labelledby="project-archive-title"
        >
          <div class="project-section-intro">
            <h2 id="project-archive-title">Earlier experiments.</h2>
            <p>
              Projects I have put down, with a record of what I built and
              learned.
            </p>
          </div>
          {archive.map((project) => (
            <article key={project.id} class="project-archive-row">
              <div>
                <h3>
                  <a
                    href={`/projects/${project.id}`}
                    onClick={() =>
                      tracked(`${project.id}-details`)}
                  >
                    {project.name}
                  </a>
                </h3>
                <span class="project-status">Archived</span>
              </div>
              <p>{project.description}</p>
              <a
                href={`/projects/${project.id}`}
                class="project-link"
                onClick={() =>
                  tracked(`${project.id}-details`)}
              >
                Project notes<ProjectArrow />
              </a>
            </article>
          ))}
        </section>
      )}
    </>
  );
}
