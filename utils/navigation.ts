export const navigation = [
  { href: "/#work", label: "Work" },
  { href: "/#playgrnd", label: "PLAYGRND" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/cv", label: "CV" },
];

// Fresh compares paths without fragments when marking active links.
export function navigationHref(path: string, href: string) {
  return path === "/" && href.startsWith("/#") ? href.slice(1) : href;
}

export function currentPage(path: string, href: string) {
  return path === href || path.startsWith(`${href}/`) ? "page" : undefined;
}
