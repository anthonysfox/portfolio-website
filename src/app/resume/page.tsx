import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import Footer from "@/components/Footer";
import styles from "./resume.module.css";

// Display serif is only used on this page, so it's loaded here rather than in the root layout.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

const RESUME_PDF =
  "https://media.anthonyfox.dev/Anthony_Fox_Software_Engineer_Resume.pdf";

export const metadata: Metadata = {
  title: "Resume — Anthony Fox",
  description:
    "Resume of Anthony Fox, a full-stack software engineer specializing in React and TypeScript, with 6+ years building enterprise web applications.",
};

export default function ResumePage() {
  return (
    <main
      className={fraunces.variable}
      style={{ position: "relative", zIndex: 1 }}
    >
      <article className={styles.sheet}>
        <header className={styles.masthead}>
          <div className={styles.mastheadTop}>
            <h1>Anthony&nbsp;Fox</h1>
            <a
              href={RESUME_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn ghost ${styles.noPrint}`}
              style={{ padding: "10px 22px", fontSize: 14 }}
            >
              Download PDF ↗
            </a>
          </div>
          <p className={styles.role}>Full-stack engineer · Emerson, NJ</p>
          <ul className={styles.contact}>
            <li>
              <a href="mailto:anthonysfox1@gmail.com">anthonysfox1@gmail.com</a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/anthony-fox1"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/anthony-fox1
              </a>
            </li>
            <li>
              <a href="https://anthonyfox.dev">anthonyfox.dev</a>
            </li>
            <li>
              <a
                href="https://github.com/anthonysfox"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/anthonysfox
              </a>
            </li>
            <li>
              <a
                href="https://playlistfox.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                playlistfox.com
              </a>
            </li>
          </ul>
        </header>

        <p className={styles.summary}>
          Full-stack software engineer specializing in React and TypeScript,
          with 6+ years building enterprise web applications. Led the frontend
          modernization of two enterprise apps at EarthCam, cutting page load
          from 60+ seconds to under 2, and built the client-facing dashboards
          for AI event alerting, access control and partner integrations. Built
          PlaylistFox, a music web app, end to end in Next.js 15, Node.js and
          PostgreSQL/pgvector, including an MCP server for AI agent workflows.
          AWS Certified Solutions Architect &ndash; Associate.
        </p>

        <section aria-labelledby="skills">
          <h2 id="skills">Technical skills</h2>
          <div className={styles.skills}>
            {SKILLS.map(([label, list]) => (
              <div key={label} className={styles.skillRow}>
                <div className={styles.skillLabel}>{label}</div>
                <div className={styles.skillList}>{list}</div>
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="exp">
          <h2 id="exp">Experience</h2>

          <div className={styles.entry}>
            <div className={styles.when}>Jul 2025 &ndash; Present</div>
            <div className={styles.entryBody}>
              <h3>
                Full-Stack Engineer{" "}
                <span className={styles.org}>
                  · Independent Software Development, Emerson, NJ
                </span>
              </h3>
              <ul className={styles.points}>
                <li>
                  Built PlaylistFox (
                  <a
                    href="https://playlistfox.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    playlistfox.com
                  </a>
                  ), a Next.js 15, React 19, TypeScript, and Prisma/PostgreSQL
                  music web app that syncs new tracks from selected source
                  playlists into managed Spotify playlists via an hourly GitHub
                  Actions cron pipeline.
                </li>
                <li>
                  Built a human-in-the-loop AI assistant on the Vercel AI SDK
                  with streamed responses and Zod-validated tool calls, where
                  every proposed playlist change waits for the user to approve
                  an interactive confirmation card.
                </li>
                <li>
                  Shipped a Model Context Protocol (MCP) server exposing six
                  typed tools behind hashed, expiring, revocable access tokens,
                  letting external AI assistants search, subscribe, trigger
                  syncs, and run semantic queries against the live app.
                </li>
                <li>
                  Built semantic track search on pgvector with Gemini
                  embeddings, traced weak mood results to song titles and noisy
                  metadata, and redesigned the indexing pipeline to embed
                  verified, title-free track descriptions.
                </li>
                <li>
                  Wrote resilient Spotify, MusicBrainz, and Last.fm API clients
                  with shared rate limiting, exponential backoff, and
                  Retry-After handling, shaping the data model around each
                  API&apos;s storage and AI-use compliance terms.
                </li>
                <li>
                  Designed a{" "}
                  <a
                    href="https://github.com/anthonysfox/jobfox"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    job-market data pipeline
                  </a>{" "}
                  (TypeScript, Node.js, PostgreSQL) that ingests and normalizes
                  postings from multiple sources and scores role alignment
                  against a structured profile using LLM evaluation.
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.entry}>
            <div className={styles.when}>Jan 2019 &ndash; Jul 2025</div>
            <div className={styles.entryBody}>
              <h3>
                Software Engineer{" "}
                <span className={styles.org}>
                  · EarthCam, Upper Saddle River, NJ
                </span>
              </h3>
              <p className={styles.note}>
                Promoted from Associate Software Engineer, 2025
              </p>
              <ul className={styles.points}>
                <li>
                  Led the frontend modernization of two legacy AngularJS web
                  applications used by hundreds of enterprise clients to manage
                  thousands of site cameras, rebuilding them in React and
                  TypeScript and cutting initial page load times from 60+
                  seconds to under 2 seconds.
                </li>
                <li>
                  Engineered the client-facing alert configuration dashboard
                  used across hundreds of construction projects, where customers
                  configured notifications for AI-detected job site events
                  (equipment and personnel movement), time windows, recipient
                  routing, and product upgrade paths.
                </li>
                <li>
                  Built the client-facing web interface for a partner
                  integration marketplace, surfacing third-party provider data
                  alongside job site documentation and project records.
                </li>
                <li>
                  Delivered the customer admin portal for user and access
                  management, giving enterprise administrators granular control
                  over multi-user provisioning and per-account permissions
                  across their projects.
                </li>
                <li>
                  Ramped the wider engineering team onto the newly migrated
                  React and TypeScript web codebase and onboarded incoming
                  developers onto the team&apos;s Laravel services.
                </li>
                <li>
                  Automated routine cross-department workflows by building
                  internal web tooling, eliminating an estimated 5 hours of
                  manual recurring work per week.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="creds">
          <h2 id="creds">Certifications &amp; education</h2>
          <div className={styles.creds}>
            {CREDENTIALS.map(([when, name, detail]) => (
              <div key={name} className={styles.cred}>
                <div className={styles.when}>{when}</div>
                <div className={styles.credName}>
                  {name} <span>{detail}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <p className={styles.updated}>Updated November 2026</p>
      </article>

      <div className={styles.noPrint}>
        <Footer />
      </div>
    </main>
  );
}

const SKILLS = [
  ["Languages", "TypeScript, JavaScript (ES6+), SQL, HTML5, CSS3, PHP, Python"],
  [
    "Frontend",
    "React, Next.js, Redux, Zustand, React Hooks, Tailwind CSS, Responsive Design, Performance Optimization",
  ],
  [
    "Backend & APIs",
    "Node.js, Express, RESTful API Design, Authentication & RBAC, OAuth, Rate Limiting & Retry Handling, Scheduled Background Jobs, Laravel (MVC)",
  ],
  [
    "Data & cloud",
    "PostgreSQL, pgvector, Prisma, Schema Design, MySQL, MongoDB, AWS (Certified Solutions Architect), Docker, Linux",
  ],
  [
    "AI & practices",
    "Model Context Protocol (MCP), LLM Tool Calling, Vercel AI SDK, Gemini API, Vector Search & Embeddings, Claude Code, Git, GitHub Actions (CI/CD), Agile/Scrum, Unit & Integration Testing (Vitest)",
  ],
] as const;

const CREDENTIALS = [
  ["2026", "AWS Certified Solutions Architect – Associate", "(SAA-C03)"],
  ["2026", "AWS Certified Cloud Practitioner", "(CLF-C02)"],
  [
    "Dec 2018",
    "BA, Computing and Informatics",
    "· Rowan University, Glassboro, NJ",
  ],
  [
    "2026",
    "AWS Cloud Practitioner & Solutions Architect Training Program",
    "· William Paterson University, NJ",
  ],
] as const;
