export interface ProjectOverride {
  featured?: boolean;
  order?: number;
  image?: string;
  description?: string;
}

export const projectOverrides: Record<string, ProjectOverride> = {
  kioku: {
    featured: true,
    order: 1,
    image: "/images/projects/kioku.webp",
  },
  aniplay: {
    featured: true,
    order: 2,
    image: "/images/projects/aniplay.webp",
  },
};

export interface FeaturedProject {
  id: string;
  name: string;
  description: string;
  tags: string[];
  href: string;
  internal?: boolean;
  badge?: string;
  accent: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    id: "iotaplayer",
    name: "IotaPlayer",
    description:
      "Local-first desktop music player with word-synced lyrics, MPV & Web Audio EQ.",
    tags: ["React", "TypeScript", "Electron"],
    href: "/projects/iotaplayer",
    internal: true,
    badge: "Showcase",
    accent: "#8cc8ff",
  },
  {
    id: "kioku",
    name: "Kioku",
    description:
      "Desktop AniList manager for keeping track of anime and manga.",
    tags: ["React", "Tauri", "Rust"],
    href: "https://github.com/vorlie/kioku",
    accent: "#a9b8ff",
  },
  {
    id: "ani-cli-rs",
    name: "ani-cli-rs",
    description:
      "Cross-platform Rust port of ani-cli with dual catalogs and native playback.",
    tags: ["Rust", "CLI"],
    href: "https://github.com/vorlie/ani-cli-rs",
    accent: "#e69d6d",
  },
];
