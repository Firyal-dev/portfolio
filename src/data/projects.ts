export type Project = {
  name: string;
  description: string;
  stack: string[];
  year: number;
  href: string;
};

export const FEATURED: Project = {
  name: "AI Debate",
  description:
    "Give it an opinion and two AI personas argue over it live, then a third picks the winner. Replies stream into the room over WebSockets as Gemini writes them.",
  stack: ["React", "Express", "Socket.io", "MongoDB", "Prisma", "Gemini", "Docker"],
  year: 2026,
  href: "https://github.com/Firyal-dev/ai-debate",
};

export const PROJECTS: Project[] = [
  {
    name: "Realtime Chat",
    description:
      "Instant messaging with file uploads, Google sign-in, email codes and an interface in English and Indonesian.",
    stack: ["React", "Express", "Socket.io", "MongoDB"],
    year: 2026,
    href: "https://github.com/Firyal-dev/realtime-chat",
  },
  {
    name: "Go URL Shortener",
    description:
      "A Go library that stores short links in any database GORM supports and answers repeat lookups from a Redis cache.",
    stack: ["Go", "GORM", "Redis"],
    year: 2026,
    href: "https://github.com/Firyal-dev/go-url-shortener",
  },
  {
    name: "Duplicate File Cleaner",
    description:
      "A command-line tool that finds identical files by their SHA-256 hash and asks before it deletes anything.",
    stack: ["Go"],
    year: 2026,
    href: "https://github.com/Firyal-dev/duplicate-file-cleaner",
  },
  {
    name: "Influencer Agency",
    description:
      "An agency site where clients register brands and submit campaigns, with an admin panel to manage them and the influencers.",
    stack: ["Laravel", "Filament", "Livewire"],
    year: 2025,
    href: "https://github.com/Firyal-dev/influencer-agency",
  },
];
