import type { Reference } from "../types/cv.ts";
import ProjectArrow from "./ProjectArrow.tsx";

interface Props {
  reference: Reference;
  showCompany?: boolean;
  onTrack?: (target: string) => void;
}

export default function Recommendation(
  { reference, onTrack, showCompany = true }: Props,
) {
  return (
    <figure class="recommendation">
      {showCompany && (
        <a
          class="recommendation-brand"
          href={reference.companyUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            onTrack?.(`recommendation-company-${reference.company}`)}
        >
          <img
            src={reference.logo}
            alt={reference.company}
            width="120"
            height="30"
            loading="lazy"
          />
        </a>
      )}
      <blockquote>
        <p>{reference.quote}</p>
      </blockquote>
      <figcaption>
        <img
          class="recommendation-portrait"
          src={reference.portrait}
          alt=""
          width="48"
          height="48"
          loading="lazy"
        />
        <div>
          <a
            class="recommendation-author"
            href={reference.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${reference.person} on LinkedIn`}
            onClick={() => onTrack?.(`recommendation-${reference.person}`)}
          >
            {reference.person}
            <ProjectArrow diagonal />
          </a>
          <p>{reference.title}</p>
        </div>
      </figcaption>
    </figure>
  );
}
