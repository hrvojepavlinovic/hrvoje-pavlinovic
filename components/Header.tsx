import MobileMenu from "../islands/MobileMenu.tsx";
import ThemeToggle from "../islands/ThemeToggle.tsx";
import {
  currentPage,
  navigation,
  navigationHref,
} from "../utils/navigation.ts";
import home from "../data/home.json" with { type: "json" };

export default function Header({ pathname }: { pathname: string }) {
  const links = navigation.map(({ href, label }) => (
    <a
      key={href}
      href={navigationHref(pathname, href)}
      class="site-nav-link"
      data-internal="true"
      aria-current={currentPage(pathname, href)}
    >
      {label}
    </a>
  ));
  return (
    <header class="site-header">
      <div class="site-nav-shell">
        <a
          href="/"
          class="site-brand"
          aria-label="Hrvoje Pavlinović, home"
          data-internal="true"
          data-track="home"
        >
          <svg
            width="61"
            height="42"
            viewBox="0 0 64 44"
            fill="currentColor"
            aria-hidden="true"
          >
            <g transform="translate(9 1) skewX(-12)">
              <path d="M0 2H8V14Q10.4 11 15 11C21 11 23 14 23 20V34H15V21C15 16 8 16 8 22V34H0Z" />
              <path
                fill-rule="evenodd"
                d="M25 11.6h8v2.3C38 8 49.8 11 49.8 22.8S38 38 33 32v10h-8Zm7.8 11.2a4.6 5.2 0 1 0 9.2 0a4.6 5.2 0 1 0-9.2 0"
              />
            </g>
            <circle cx="57" cy="31" r="4.25" fill="var(--accent)" />
          </svg>
        </a>
        <nav class="site-desktop-links" aria-label="Main navigation">
          {links}
        </nav>
        <div class="site-tools">
          <nav aria-label="Social profiles" class="site-socials">
            {home.socialLinks.filter((link) => link.trackingTarget !== "email")
              .reverse().map((link) => (
                <a
                  key={link.href}
                  aria-label={link.label}
                  title={link.label}
                  data-track={link.trackingTarget}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="19"
                    height="19"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={link.icon} />
                  </svg>
                </a>
              ))}
          </nav>
          <ThemeToggle />
          <div class="js-nav-controls md:hidden">
            <MobileMenu pathname={pathname} />
          </div>
        </div>
      </div>
      <noscript>
        <style>
          {`.js-nav-controls, .theme-toggle { display: none; } @media(max-width:767px){.site-header { position: static; }}`}
        </style>
        <nav aria-label="Main navigation" class="no-script-navigation">
          {links}
        </nav>
      </noscript>
    </header>
  );
}
