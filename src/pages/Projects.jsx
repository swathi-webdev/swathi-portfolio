// Projects.jsx — grid of project cards with View Code / View Demo buttons.
import { ExternalLink, Code2 } from "lucide-react";

// Replace `live` and `code` with real URLs
const PROJECTS = [
  {
    title: "MaayaRaise",
    desc: "Internal business management application designed to streamline meetings, employee commitments, and organizational workflows.",
    highlights: [
      "Developed modules for Strategic Meetings, Tactical Meetings, Wall, Today, and Document Management System (DMS).",
      "Implemented meeting workflows, employee attendance, commitments, and completion tracking.",
      "Managed organizational documents such as Role Clarity, SOP, SLA, and KPI.",
      "Built responsive interfaces using Next.js and TypeScript.",
      "Integrated Supabase for database management and backend services.",
    ],
    tags: ["Next.js", "TypeScript", "Supabase"],
    code: "",
    live: "https://raise.maayasoft.in/",
  },
  {
    title: "AquaPure – Water Purifier E-Commerce Mobile Application",
    desc: "Cross-platform mobile application for water purifier sales, dealer management, and service booking.",
    highlights: [
      "Developed product catalog, cart, checkout, order history, and service booking.",
      "Implemented Customer, Dealer, and Admin roles with wholesale pricing and order management.",
      "Integrated Firebase Authentication, Firestore, push notifications, and Razorpay Test Mode.",
      "Used Cloudinary for product images and n8n for AI-powered Instagram automation.",
      "Built responsive UI using React Native and Expo.",
    ],
    tags: [
      "React Native",
      "Expo",
      "TypeScript",
      "Firebase",
      "Firestore",
      "Razorpay",
      "Cloudinary",
      "n8n",
    ],
    code: "https://github.com/swathi-webdev/Water_Purifier_Web-and-app",
    live: "",
  },
  {
    title: "Real-Time Chat Application",
    desc: "Full-stack chat application enabling instant messaging with secure authentication.",
    highlights: [
      "Developed a responsive chat application using MERN stack.",
      "Implemented JWT-based authentication and protected APIs.",
      "Integrated REST APIs using Axios and real-time messaging using Socket.io.",
      "Used MongoDB for storing user and message data.",
      "Managed version control using Git and GitHub.",
    ],
    tags: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Socket.io",
      "JWT",
      "Axios",
    ],
    code: "https://github.com/swathi-webdev/chat-app",
    live: "https://chat-app-jhlu.onrender.com/login",
  },
  {
    title: "Library Management System",
    desc: "A web-based application developed to manage library operations efficiently. It allows users to manage books, maintain book records, issue and return books, and track library information.",
    highlights: [
      "Frontend: React.js",
      "Backend: Python, FastAPI, Pydantic, uv",
      "Database: MySQL",
      "API Testing: Swagger UI",
    ],
    tags: [
      "React.js",
      "Python",
      "FastAPI",
      "Pydantic",
      "uv",
      "MySQL",
      "Swagger UI",
    ],
    code: "https://github.com/swathi-webdev/Library-management-system",
    live: "",
  },
  {
    title: "Employee, Project & Task Management System",
    desc: "Full-stack enterprise application for managing employees, projects, and task workflows efficiently.",
    highlights: [
      "Developed employee, project, and task management with CRUD operations.",
      "Implemented JWT-based authentication and REST APIs.",
      "Integrated PostgreSQL with Prisma ORM for database management.",
      "Built a responsive UI with task tracking and project management features.",
      "Designed separate frontend and backend applications for maintainability.",
    ],
    tags: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
    ],
    code: "https://github.com/swathi-webdev/Employee_management_system",
    live: "",
  },
  {
    title: "Personal Productivity Dashboard",
    desc: "Responsive single-page application for task management and daily productivity analytics.",
    highlights: [
      "Built reusable functional components with React.js, Bootstrap, and Hooks (useState, useEffect).",
      "Implemented interactive CRUD task tracking, real-time state updates, and data visualizations.",
      "Integrated an AI assistant using API calls for contextual user support.",
      "Deployed on Netlify with CI/CD and responsive layouts (320px to 1440px).",
    ],
    tags: ["React.js", "Bootstrap", "React Hooks", "Netlify"],
    live: "https://www.linkedin.com/feed/update/urn:li:activity:7457437300109582337/",
    code: "https://github.com/swathi-webdev/React-personal-dashboard",
  },
  {
    title: "VaultofCodes Internship Website",
    desc: "Multi-page responsive internship website developed using modern frontend technologies and best practices.",
    highlights: [
      "Frontend: HTML5, CSS3, JavaScript",
      "Features: Multi-page responsive layout and UI updates",
      "Workflow: Feature branches and pull requests with Git & GitHub",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Git", "GitHub"],
    live: "https://www.linkedin.com/feed/update/urn:li:activity:7351560823720378369/",
    code: "https://github.com/swathi-webdev/vaultofcodes-intern-project",
  },
  {
    title: "React Authentication System",
    desc: "Login and signup authentication interface built with reusable React components.",
    highlights: [
      "Frontend: React.js, Tailwind CSS",
      "Features: Login and registration user interface",
      "Architecture: Modular, reusable React components",
    ],
    tags: ["React.js", "Tailwind CSS"],
    live: "https://www.linkedin.com/feed/update/urn:li:activity:7456314656211767296/",
    code: "https://github.com/swathi-webdev/Login-and-Register-Page",
  },
  {
    title: "Portfolio Website",
    desc: "Personal portfolio website showcasing projects and skills.",
    highlights: [
      "Frontend: HTML5, CSS3, vanilla JavaScript",
      "Features: Responsive layout with cross-browser compatibility",
      "Deployment: Hosted on Netlify",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    live: "https://www.linkedin.com/feed/update/urn:li:activity:7353384108317659140/",
    code: "https://swathi-portfolio-developer.netlify.app/",
  },
  {
    title: "TODO-LIST",
    desc: "Task management application with add, delete, and complete task functionality.",
    highlights: [
      "Frontend: HTML5, CSS3, vanilla JavaScript",
      "Features: Add, delete, and mark tasks as complete",
      "Deployment: Mobile-first responsive UI hosted on Netlify",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "Netlify"],
    live: "https://todo-list-project-javascript.netlify.app/",
    code: "https://github.com/swathi-webdev/Todolist",
  },
  {
    title: "Weather Website",
    desc: "Weather forecasting application with location-based information and interactive maps.",
    highlights: [
      "Frontend: HTML5, CSS3, JavaScript",
      "API Integration: OpenWeatherMap API",
      "Features: Location-based weather forecasts and interactive maps",
    ],
    tags: ["HTML5", "CSS3", "JavaScript", "OpenWeatherMap API"],
    live: "https://www.linkedin.com/feed/update/urn:li:activity:7349079414476787715/",
    code: "https://github.com/swathi-webdev/Weather-App-using-OpenWeatherMap-API",
  },
];

export default function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20 pb-20 font-semibold">
      <h1 className="text-4xl sm:text-5xl font-bold animate-fade-in-up">
        <span className="text-shimmer animate-shimmer">Projects</span>
      </h1>
      <p className="mt-4 text-black max-w-2xl animate-fade-in-up" style={{ animationDelay: "120ms" }}>
        A selection of full-stack, mobile, and frontend applications I've built.
        Each project explores scalable architecture, responsive UI, or real-world
        integrations.
      </p>

      {/* Responsive grid: 1 column on mobile, 2 columns from `sm` up */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <article
            key={p.title}
            className="glass card-tilt min-w-0 rounded-2xl p-6 flex flex-col justify-between gap-5 animate-fade-in-up"
            // Stagger card entrances by 100ms each
            style={{ animationDelay: `${150 + i * 100}ms` }}
          >
            <div className="min-w-0">
              <h3 className="text-xl font-bold">{p.title}</h3>
              <p className="mt-3 text-sm text-black leading-relaxed">{p.desc}</p>

              {/* Detailed highlights when provided */}
              {p.highlights && (
                <ul className="mt-4 space-y-1.5 text-sm text-black list-disc pl-4 leading-relaxed">
                  {p.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>

            {/* Bottom footer: tag chips + action buttons aligned across cards */}
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span key={t} className="rounded-full border border-brown/30 px-2.5 py-0.5 text-xs text-black">
                    {t}
                  </span>
                ))}
              </div>

              {(p.code || p.live) && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {p.code && (
                    <a
                      href={p.code}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pop inline-flex items-center gap-2 rounded-full border border-brown px-4 py-2 text-sm font-bold text-black hover:bg-brown hover:text-beige transition"
                    >
                      <Code2 size={16} /> View Code
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-pop inline-flex items-center gap-2 rounded-full bg-brown text-beige px-4 py-2 text-sm font-bold hover:opacity-90"
                    >
                      <ExternalLink size={16} /> View Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
