/**
 * Hand-curated featured projects. `repo` must match a GitHub repository name so
 * live stats (stars, language, last push) get merged in automatically. Everything
 * else here is your own copy — edit freely. Reorder this array to reorder the cards.
 */
export interface FeaturedProject {
  repo: string;
  title: string;
  blurb: string;
  tags: string[];
  /** Optional live demo URL (falls back to the repo's homepage field if omitted; null hides the link). */
  demo?: string | null;
}

export const FEATURED: FeaturedProject[] = [
  {
    repo: "spotify-playlist-subscribe-v2",
    title: "PlaylistFox (Web)",
    blurb:
      "Built to solve my own problem: manually keeping playlists fresh across Spotify and Apple Music. Managed playlists auto-sync new tracks on a schedule, an AI assistant handles search and playlist generation from a vibe, and an MCP server exposes it all as tools for your own AI clients.",
    tags: ["Next.js", "TypeScript", "AI SDK", "MCP", "Spotify", "Apple Music"],
  },
  {
    repo: "design-duel",
    title: "Design Duel",
    blurb:
      "A Claude Code plugin for learning a codebase by designing it yourself. Instead of explaining the code, it hands you the problems the code solves, adds real-world constraints until your design holds up or breaks, then puts yours next to the repo's with an honest verdict. Sometimes the repo wins; sometimes you've just found a bug.",
    tags: ["Claude Code", "Agent Skills", "Plugin", "Python"],
    // The repo's homepage field points back at this site, so skip the "Live site" link.
    demo: null,
  },
  {
    repo: "jobfox",
    title: "JobFox",
    blurb:
      "My own job-search pipeline. It pulls postings from Adzuna, Hacker News, and company ATS boards, ranks them with local embeddings, then has Claude score fit against my resume, checked against my own hand labels. For roles I apply to, it drafts tailored bullets and answers, and code verifies every claim traces back to my resume. I still submit everything myself.",
    tags: ["Next.js", "TypeScript", "Claude API", "PostgreSQL", "pgvector", "Prisma", "Zod"],
  },
  {
    repo: "portfolio-website",
    title: "Personal Portfolio",
    blurb:
      "The Next.js site you're looking at now. I modeled and rigged that fox in the hero myself, then brought it into Three.js with React Three Fiber so its head actually follows your cursor (and wanders around on its own if you leave it alone). Media is served via Cloudflare, and everything is animated with Motion.",
    tags: ["Next.js", "React", "TypeScript", "Three.js", "React Three Fiber", "Motion", "Cloudflare"],
    demo: "https://anthonyfox.dev/",
  },
];

export const FEATURED_REPO_NAMES = new Set(FEATURED.map((f) => f.repo));
