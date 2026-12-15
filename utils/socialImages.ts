// The generator and the public meta tags must use the same filename.
const releases: Record<string, string> = {
  projects: "20261215",
  "project-memoato": "20261215",
  "project-hills-lab": "20261215",
  "project-playgrnd-draft": "20261215",
};

export function socialImageFile(page: string) {
  return `${page}-${releases[page] ?? "20261214"}.png`;
}
