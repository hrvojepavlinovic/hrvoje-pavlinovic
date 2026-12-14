export interface SocialLink {
  label: string;
  href: string;
  icon: string;
  trackingTarget: string;
}

export interface CtaLink {
  label: string;
  href: string;
  trackingTarget: string;
  variant: "primary" | "secondary";
}

export interface Team {
  id: string;
  company: string;
  headline: string;
  detail: string;
}

export interface HomeData {
  name: string;
  title: string;
  role: string;
  location: string;
  metaTitle: string;
  description: string;
  avatar: { src: string; small: string; alt: string };
  heroParagraphs: string[];
  socialLinks: SocialLink[];
  ctaLinks: CtaLink[];
  teams: Team[];
  feature: {
    name: string;
    intro: string;
    business: string;
    image: string;
    match: string;
    goal: string;
    goalLabel: string;
    pitch: string;
    email: string;
    stats: string;
    asOf: string;
    matches: number;
    players: number;
    views: number;
    viewMonth: string;
  };
  memoato: {
    name: string;
    description: string;
    detail: string;
    href: string;
    image: string;
    imageAlt: string;
    width: number;
    height: number;
  };
  personalNote: string;
  contact: string;
}
