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
    "Resume of Anthony Fox, a full-stack engineer with 6+ years building enterprise web applications and LLM features into full-stack products.",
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
          Full-stack engineer with 6+ years building and maintaining enterprise
          web applications, now building LLM features into full-stack products.
          At EarthCam, led the AngularJS-to-React and TypeScript rebuild of two
          apps used by hundreds of enterprise clients, cutting page load from
          60+ seconds to under 2 seconds. Built PlaylistFox, a music app with an
          MCP server, a human-in-the-loop AI assistant, semantic search on
          pgvector, and an event-driven AWS pipeline. AWS Certified Solutions
          Architect &ndash; Associate.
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
                  ) end to end on Next.js 15, React 19, TypeScript and
                  Prisma/PostgreSQL, owning the schema design, migrations and
                  raw SQL, with an hourly cron pipeline that syncs playlists
                  unattended.
                </li>
                <li>
                  Built an in-app AI assistant for managing playlists through
                  chat on the Vercel AI SDK, with streamed responses and
                  Zod-validated tool calls, rendering tool results as React
                  components and gating every playlist change behind a
                  confirmation card.
                </li>
                <li>
                  Shipped a Model Context Protocol (MCP) server: six typed tools
                  behind hashed, expiring, revocable access tokens that let
                  external AI assistants search, subscribe, trigger syncs, and
                  run semantic queries against the live app.
                </li>
                <li>
                  Built mood-based track search on pgvector with Gemini
                  embeddings and an HNSW index, then traced weak production
                  results to song titles dominating the embeddings and rebuilt
                  the indexing pipeline around verified, title-free descriptions.
                </li>
                <li>
                  Moved AI cover art generation off the request path onto an
                  event-driven AWS pipeline in Terraform: jobs queue on SQS for
                  a Lambda that writes images to S3, with a dead-letter queue
                  after two attempts, covers served from a private bucket
                  through CloudFront, least-privilege IAM, and CloudWatch
                  logging.
                </li>
                <li>
                  Designed{" "}
                  <a
                    href="https://github.com/anthonysfox/jobfox"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    JobFox
                  </a>{" "}
                  and directed Claude Code through its implementation: a
                  job-market pipeline (TypeScript, Node.js, PostgreSQL) that
                  scores role fit with LLM evaluation, with a deterministic
                  validation layer that retries when output misses a required
                  constraint.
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
                Promoted from Associate Software Engineer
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
                  Built the feature flag that moved clients onto the rebuilt
                  React applications by organization and permissions, with the
                  legacy and new versions running in tandem throughout the
                  migration.
                </li>
                <li>
                  Engineered the client-facing alert configuration dashboard in
                  Laravel and JavaScript, used across hundreds of construction
                  projects, where enterprise customers set their own rules for
                  AI-detected job site events, time windows, recipient routing,
                  and product upgrade paths.
                </li>
                <li>
                  Delivered the customer admin portal for user and access
                  management, modeling per-account permissions across projects
                  so enterprise administrators could provision and manage their
                  own users.
                </li>
                <li>
                  Onboarded engineers onto the React and Laravel codebases, and
                  demoed shipped features to clients, including the New York
                  Department of Transportation, and to other departments.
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

        <p className={styles.updated}>Updated December 2026</p>
      </article>

      <div className={styles.noPrint}>
        <Footer />
      </div>
    </main>
  );
}

const SKILLS = [
  [
    "AI & Agents",
    "Model Context Protocol (MCP), LLM Tool Calling, Human-in-the-Loop Approval, LLM Evaluation, Prompt Design, Vercel AI SDK (streaming, Zod structured outputs), Gemini API (text and embeddings), Claude Code",
  ],
  [
    "Frontend & Languages",
    "React, Next.js, TypeScript, JavaScript (ES6+), Zustand, Redux, Tailwind CSS, Vitest, HTML5, CSS3, PHP, Git, Agile/Scrum",
  ],
  [
    "Backend & APIs",
    "Node.js, Express, RESTful API Design, Third-Party API Integration, OAuth, Authentication & Access Control, Rate Limiting & Retry Handling, Scheduled & Queued Jobs, PHP/Laravel (MVC)",
  ],
  [
    "Data & Vectors",
    "PostgreSQL, pgvector (HNSW, cosine similarity), Prisma (schema design, migrations, raw SQL), SQL, MySQL, MongoDB, Embedding Pipelines & Retrieval",
  ],
  [
    "Cloud & Infra",
    "AWS (Certified Solutions Architect, Lambda, SQS, S3, CloudFront, IAM, CloudWatch), Terraform, Docker, Vercel, Cloudflare R2, GitHub Actions (CI/CD), Linux",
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
] as const;
