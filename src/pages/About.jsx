// About.jsx — short bio, skills grid, experience timeline, education, and certifications.
import { Award, GraduationCap } from "lucide-react";

// Skill groups rendered as cards
const SKILLS = [
  {
    title: "Programming Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    title: "Frontend Development",
    items: [
      "React.js",
      "React Native",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "Tailwind CSS",
      "Flexbox & CSS Grid",
      "Responsive Design",
      "React Hooks",
      "Context API",
    ],
  },
  {
    title: "Backend Development",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "Pydantic",
      "Socket.io",
      "REST API Development",
    ],
  },
  {
    title: "Database",
    items: ["Firebase Firestore", "MongoDB", "MySQL"],
  },
  {
    title: "Authentication & Security",
    items: [
      "Firebase Authentication",
      "JWT Authentication",
      "Role-Based Access Control (RBAC)",
    ],
  },
  {
    title: "Payment Integration",
    items: ["Razorpay Test Mode"],
  },
  {
    title: "Tools & Platforms",
    items: ["Git", "GitHub", "VS Code", "Figma", "Postman", "Netlify", "Expo", "UV"],
  },
  {
    title: "Cloud & Automation",
    items: [
      "Vercel",
      "Cloudinary",
      "n8n",
      "Google Sheets API",
      "Meta Graph API",
    ],
  },
];

// Experience timeline entries
const TIMELINE = [
  {
    year: "04 Aug 2026 — 05 Oct 2026 | Onsite",
    role: "Frontend Developer Intern · Maaya Software Solutions Pvt Ltd",
    highlights: [
      "Contributed to the Textile ERP project, developing and enhancing the HRMS and Sales modules.",
      "Worked on the MaayaRaise project, contributing to internal systematic processes and applications including Strategic Meeting, Tactical Meeting, Wall, Today, and Document Management System (DMS).",
      "Analyzed business requirements and implemented and improved application features to meet them.",
      "Tested functionalities, identified and resolved issues, and verified that developed modules and processes worked effectively.",
      "Gained practical experience in frontend development, requirement analysis, business process understanding, testing, and debugging on real-time enterprise applications.",
    ],
  },
  {
    year: "Jul 2025 — Aug 2025 | Virtual",
    role: "Web Development Intern · VaultofCodes (AICTE Internship)",
    highlights: [
      "Developed and deployed a personal portfolio website and a To-Do List web app using HTML5, CSS3, and vanilla JavaScript, implementing responsive layouts and cross-browser compatibility.",
      "Contributed to the VaultofCodes production website by implementing UI updates, managing feature branches, and maintaining version control using Git and GitHub pull request workflows.",
      "Optimized web pages for mobile-first responsiveness and accessibility standards, ensuring consistent rendering across Chrome, Firefox, and Safari.",
      "Tech Stack: HTML5, CSS3, JavaScript, Git, GitHub, Netlify.",
    ],
  },
  {
    year: "2024 — Present",
    role: "Full Stack, React Native & Python Developer · Personal Projects",
    note: "Built cross-platform mobile apps (React Native, Expo, Firebase), full-stack MERN applications with Socket.io & JWT, Python/FastAPI backends, and n8n automation workflows.",
  },
  {
    year: "2023 — 2024",
    role: "Web Development Learning Journey",
    note: "Learned frontend development fundamentals including HTML, CSS, JavaScript, Bootstrap, and responsive design.",
  },
];

// Education
const EDUCATION = [
  {
    degree: "Bachelor of Commerce in Computer Applications",
    school: "Holy Cross College, Trichy",
    period: "2026",
    score: "GPA: 7.5",
  },
  {
    degree: "HSC (Class XII)",
    school: "Government Girls Higher Secondary School, Karur",
    period: "2023",
    score: "80.33%",
  },
];

// Certifications
const CERTIFICATIONS = [
  {
    title: "CSS, Bootstrap, JavaScript & React JS",
    issuer: "Udemy",
    year: "2025",
  },
  {
    title: "Introduction to Databases and SQL Querying",
    issuer: "Udemy",
    year: "2025",
  },
  {
    title: "Git for Beginners",
    issuer: "Udemy",
    year: "2025",
  },
];

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20 pb-20 font-semibold">
      <h1 className="text-4xl sm:text-5xl font-bold animate-fade-in-up">
        <span className="text-shimmer animate-shimmer">About</span>
      </h1>
      <p className="mt-4 text-black max-w-3xl animate-fade-in-up" style={{ animationDelay: "120ms" }}>
        I’m a B.Com (Computer Applications) graduate (2026) and a passionate Full Stack, React Native, and Python Developer skilled in React.js, React Native, TypeScript, Python, FastAPI, Node.js, Express.js, MongoDB, and Firebase. I enjoy building scalable web and mobile applications with clean UI, secure authentication, and modern automation.
      </p>
      <p className="mt-3 text-black max-w-3xl animate-fade-in-up" style={{ animationDelay: "160ms" }}>
        I’ve built projects including MaayaRaise, an Employee, Project & Task Management System, the AquaPure Water Purifier E-Commerce Mobile Application, a Real-Time Chat Application with Socket.io and JWT, a Library Management System, and a Personal Productivity Dashboard. I’ve completed internships at Maaya Software Solutions Pvt Ltd and VaultofCodes, and solved 50+ problems on LeetCode to strengthen my problem-solving skills.
      </p>

      {/* Technical Skills heading & grid — responsive: 1 / 2 / 4 columns */}
      <h2 className="mt-12 text-2xl font-bold animate-fade-in-up">Technical Skills</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((s, i) => (
          <div
            key={s.title}
            className="glass card-tilt rounded-2xl p-5 animate-fade-in-up"
            style={{ animationDelay: `${150 + i * 70}ms` }}
          >
            <h3 className="font-bold">{s.title}</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-black">
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Experience timeline */}
      <h2 className="mt-16 text-2xl font-bold animate-fade-in-up">Experience</h2>
      <ol className="mt-6 relative border-l border-brown/30 pl-6 space-y-6">
        {TIMELINE.map((t, i) => (
          <li key={`${t.year}-${t.role}`} className="relative animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
            {/* Bullet dot aligned onto the left timeline border */}
            <span className="absolute -left-[31px] mt-1.5 w-3 h-3 rounded-full bg-brown" />
            <p className="text-sm font-bold uppercase tracking-wider text-black">{t.year}</p>
            <p className="mt-0.5 font-bold">{t.role}</p>
            {t.note && <p className="mt-1 text-sm text-black">{t.note}</p>}
            {t.highlights && (
              <ul className="mt-2 space-y-1 text-sm text-black list-disc pl-4">
                {t.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>

      {/* Education */}
      <h2 className="mt-16 text-2xl font-bold animate-fade-in-up">Education</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {EDUCATION.map((ed, i) => (
          <div
            key={ed.degree}
            className="glass card-tilt rounded-2xl p-5 animate-fade-in-up"
            style={{ animationDelay: `${150 + i * 80}ms` }}
          >
            <div className="flex items-start gap-3">
              <GraduationCap size={20} className="text-brown shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm sm:text-base leading-snug">{ed.degree}</h3>
                <p className="mt-1 text-sm text-black">{ed.school}</p>
                <p className="mt-1.5 text-xs text-black">
                  {ed.period} | {ed.score}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <h2 className="mt-16 text-2xl font-bold animate-fade-in-up">Certifications</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        {CERTIFICATIONS.map((c, i) => (
          <div
            key={c.title}
            className="glass card-tilt rounded-2xl p-5 animate-fade-in-up"
            style={{ animationDelay: `${150 + i * 80}ms` }}
          >
            <div className="flex items-start gap-3">
              <Award size={18} className="text-brown shrink-0 mt-0.5" />
              <div>
                <h3 className="font-bold text-sm sm:text-base leading-snug">{c.title}</h3>
                <p className="mt-1.5 text-xs text-black">
                  {c.issuer} ({c.year})
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
