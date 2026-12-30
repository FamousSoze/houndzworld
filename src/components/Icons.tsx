import type { IconName } from "@/lib/sections";

// Simple geometric icons (24x24, stroked with currentColor).
const PATHS: Record<IconName, React.ReactNode> = {
  home: <path d="M3 11 12 3l9 8M5 10v10h5v-6h4v6h5V10" />,
  shop: <path d="M5 8h14l-1 12H6L5 8Zm4 0V6a3 3 0 0 1 6 0v2" />,
  music: <path d="M9 18V6l10-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm10-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />,
  videos: <path d="M3 5h18v14H3V5Zm7 3.5v7l6-3.5-6-3.5Z" />,
  events: <path d="M4 6h16v14H4V6Zm0 5h16M8 3v5M16 3v5" />,
  shoutouts: <path d="M4 4h16v12H11l-5 4v-4H4V4Zm4 5h8M8 12h5" />,
  affiliates: <path d="M9 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-6 10c0-3.3 2.7-6 6-6s6 2.7 6 6M17 11a2.5 2.5 0 1 0 0-5M16 14.2c2.8.3 5 2.6 5 5.8" />,
};

export function Icon({ name }: { name: IconName }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  );
}
