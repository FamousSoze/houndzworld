export type IconName = "home" | "shop" | "music" | "videos" | "events" | "shoutouts" | "affiliates";

export type Section = {
  slug: string;
  href: string;
  label: string;
  icon: IconName;
  blurb: string;
  phase: string;
};

// Main menu, in order. Labels are the final ones chosen for the site.
export const SECTIONS: Section[] = [
  { slug: "", href: "/", label: "HOME", icon: "home", blurb: "Announcements, news and anything new.", phase: "Phase 1" },
  { slug: "shop", href: "/shop", label: "SHOP", icon: "shop", blurb: "ONLYROUGH and HOUNDZWORLD pieces, drops, locked items and the archive.", phase: "Phase 2" },
  { slug: "music", href: "/music", label: "MUSIC", icon: "music", blurb: "New drops and the official playlist.", phase: "Phase 3" },
  { slug: "videos", href: "/videos", label: "VIDEOS", icon: "videos", blurb: "Videos released on YouTube, music or otherwise.", phase: "Phase 3" },
  { slug: "events", href: "/events", label: "EVENTS", icon: "events", blurb: "Upcoming events, with tickets where applicable.", phase: "Phase 3" },
  { slug: "shoutouts", href: "/shoutouts", label: "SHOUTOUTS", icon: "shoutouts", blurb: "A digital magazine showcasing people and projects we rate.", phase: "Phase 3" },
  { slug: "affiliates", href: "/affiliates", label: "AFFILIATES", icon: "affiliates", blurb: "Affiliated artists and creators, with links to their profiles.", phase: "Phase 3" },
];

export const STUB_SLUGS = SECTIONS.filter((s) => !["", "shop"].includes(s.slug)).map((s) => s.slug);
