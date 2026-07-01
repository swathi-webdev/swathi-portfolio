// Projects.jsx — grid of project cards with View Code / View Demo buttons.
import { ExternalLink, Code2 } from "lucide-react";

// Replace `live` and `code` with real URLs
const PROJECTS = [
  {
    title: "personal productivity dashboard",
    desc: "Responsive dashboard for managing tasks and daily productivity with a clean user interface.",
    tags: ["React", "Boostrap"],
    live: "https://www.linkedin.com/feed/update/urn:li:activity:7457437300109582337/",
    code: "https://github.com/swathi-webdev/React-personal-dashboard",
  },
  {
    title: "Vaultofcodes Internship website",
    desc: "Multi-page responsive internship website developed using modern frontend technologies and best practices.",
    tags: ["HTML", "CSS", "JS"],
    live: "https://www.linkedin.com/feed/update/urn:li:activity:7351560823720378369/",
    code: "https://github.com/swathi-webdev/vaultofcodes-intern-project",
  },
  {
    title: "React Authentication System",
    desc: "Login and signup authentication interface built with reusable React components.",
    tags: ["React","Tailwind"],
    live: "https://www.linkedin.com/feed/update/urn:li:activity:7456314656211767296/",
    code: "https://github.com/swathi-webdev/Login-and-Register-Page",
  },
  {
    title: "portfolio website",
    desc: "Personal portfolio website showcasing projects and skills.",
    tags: ["HTML", "CSS", "JS"],
    live: "https://www.linkedin.com/feed/update/urn:li:activity:7353384108317659140/",
    code: "https://swathi-portfolio-developer.netlify.app/",
  },
  {
    title: "TODO-LIST",
    desc: "Task management application with add, delete, and complete task functionality.",
    tags: ["HTML", "CSS", "JS"],
    live: "https://todo-list-project-javascript.netlify.app/",
    code: "https://github.com/swathi-webdev/Todolist",
  },
  {
    title: "Weather website",
    desc: "Weather forecasting application with location-based information and interactive maps.",
    tags: ["HTML", "CSS", "JS"],
    live: "https://www.linkedin.com/feed/update/urn:li:activity:7349079414476787715/",
    code: "https://github.com/swathi-webdev/Weather-App-using-OpenWeatherMap-API",
  },
];

export default function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20 pb-20">
      <h1 className="text-4xl sm:text-5xl font-bold animate-fade-in-up">
        <span className="text-shimmer animate-shimmer">Projects</span>
      </h1>
      <p className="mt-4 text-brown/80 max-w-2xl animate-fade-in-up" style={{ animationDelay: "120ms" }}>
        A selection of things I've built recently. Each project is a chance to
        explore performance, motion, or a new idea.
      </p>

      {/* Responsive grid: 1 column on mobile, 2 columns from `sm` up */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <article
            key={p.title}
            className="glass card-tilt rounded-2xl p-6 animate-fade-in-up"
            // Stagger card entrances by 100ms each
            style={{ animationDelay: `${150 + i * 100}ms` }}
          >
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="mt-3 text-sm text-brown/80">{p.desc}</p>

            {/* Tag chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span key={t} className="rounded-full border border-brown/30 px-2.5 py-0.5 text-xs text-brown/80">
                  {t}
                </span>
              ))}
            </div>

            {/* ---------- Action buttons ---------- */}
            <div className="mt-6 flex flex-wrap gap-3">
              {/* Outline button — links to source code */}
              <a
                href={p.code}
                target="_blank"
                rel="noreferrer"
                className="btn-pop inline-flex items-center gap-2 rounded-full border border-brown px-4 py-2 text-sm font-medium text-brown hover:bg-brown hover:text-beige transition"
              >
                <Code2 size={16} /> View Code
              </a>
              {/* Solid button — links to live demo */}
              <a
                href={p.live}
                target="_blank"
                rel="noreferrer"
                className="btn-pop inline-flex items-center gap-2 rounded-full bg-brown text-beige px-4 py-2 text-sm font-medium hover:opacity-90"
              >
                <ExternalLink size={16} /> View Demo
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
