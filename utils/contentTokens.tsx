import { ComponentChild } from "preact";
import { trackEvent } from "./track.ts";

export type TokenReplacement = ComponentChild | (() => ComponentChild);

interface TokenDefinition {
  render: TokenReplacement;
}

function trackedExternalLink(
  href: string,
  label: string,
  trackingTarget: string,
): ComponentChild {
  return (
    <a
      key={trackingTarget}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackEvent({
          type: "click",
          clickType: "link",
          target: trackingTarget,
        })}
    >
      {label}
    </a>
  );
}

export const contentTokenRegistry: Record<string, TokenDefinition> = {
  PLAYGRND: {
    render: () => (
      <a
        href="#playgrnd"
        onClick={() =>
          trackEvent({
            type: "click",
            clickType: "link",
            target: "home-playgrnd",
          })}
      >
        PLAYGRND
      </a>
    ),
  },
  TILT_URL: {
    render: () => trackedExternalLink("https://tilt.app", "Tilt", "tilt"),
  },
};

/**
 * Replaces placeholder tokens (e.g., {{TOKEN}}) in copy with JSX fragments.
 */
export function renderTemplateWithComponents(
  template: string,
  overrides: Record<string, TokenReplacement> = {},
): ComponentChild[] {
  const nodes: ComponentChild[] = [];
  const tokenRegex = /{{\s*([^{}]+?)\s*}}/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  const replacements = Object.fromEntries(
    Object.entries(contentTokenRegistry).map(([key, def]) => [
      key,
      def.render,
    ]),
  );

  for (const [key, value] of Object.entries(overrides)) {
    replacements[key] = value;
  }

  while ((match = tokenRegex.exec(template)) !== null) {
    const [fullMatch, rawKey] = match;
    const start = match.index;

    if (start > lastIndex) {
      nodes.push(template.slice(lastIndex, start));
    }

    const key = rawKey.trim();
    const replacement = replacements[key];

    if (replacement) {
      nodes.push(
        typeof replacement === "function" ? replacement() : replacement,
      );
    } else {
      nodes.push(fullMatch);
    }

    lastIndex = start + fullMatch.length;
  }

  if (lastIndex < template.length) {
    nodes.push(template.slice(lastIndex));
  }

  if (!nodes.length) {
    nodes.push(template);
  }

  return nodes;
}
