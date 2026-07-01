// About.jsx — short bio, skills grid, and an experience timeline.

// Skill groups rendered as cards
const SKILLS = [
 { 
  title: "Languages",  
  items: ["HTML5", "CSS3", "JavaScript (ES6+)", "SQL"] 
},

{ 
  title: "Frameworks", 
  items: ["React JS", "Bootstrap 5"] 
},

{ 
  title: "Styling",    
  items: ["Tailwind CSS", "Responsive Design", "Flexbox", "CSS Grid"] 
},

{ 
  title: "Tooling",    
  items: ["Git", "GitHub", "VS Code", "Netlify", "Firebase", "Postman", "MySQL Workbench"] 
},
];

// Experience timeline entries
const TIMELINE = [
  {
    year: "Jul 2025 — Aug 2025",
    role: "Frontend Web Development Intern · VaultofCodes (AICTE Internship)",
    note: "Worked on frontend development tasks and improved skills in HTML, CSS, JavaScript, Git, and GitHub."
  },

  {
    year: "2024 — Now",
    role: "Frontend Developer · Personal Projects",
    note: "Developed responsive web applications, dashboards, landing pages, and UI projects using React JS and Tailwind CSS."
  },

  {
    year: "2023 — 2024",
    role: "Web Development Learning Journey",
    note: "Learned frontend development fundamentals including HTML, CSS, JavaScript, Bootstrap, and responsive design."
  },
];
export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-20 pb-20">
      <h1 className="text-4xl sm:text-5xl font-bold animate-fade-in-up">
        <span className="text-shimmer animate-shimmer">About</span>
      </h1>
      <p className="mt-4 text-brown/80 max-w-2xl animate-fade-in-up" style={{ animationDelay: "120ms" }}>
       I’m a B.Com (Computer Applications) graduate (2026) and a passionate Frontend Developer skilled in HTML, CSS, JavaScript, React JS, Bootstrap, and Tailwind CSS. I enjoy building responsive and user-friendly web applications with clean UI and modern design.

I’ve worked on projects like a Personal Productivity Dashboard, Landing Pages, Login Page UI, and internship website projects. I also completed an internship at VaultofCodes and solved 50+ problems on LeetCode to improve my problem-solving skills.
      </p>

      {/* Skills grid — responsive: 1 / 2 / 4 columns */}
      {/* change items-start */}
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 "> 
        {SKILLS.map((s, i) => (
          <div
            key={s.title}
            className="glass card-tilt rounded-2xl p-5 animate-fade-in-up"
            style={{ animationDelay: `${150 + i * 80}ms` }}
          >
            <h3 className="font-semibold">{s.title}</h3>
            <ul className="mt-3 space-y-1 text-sm text-brown/80">
              {s.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </div>
        ))}
      </div>

      {/* Experience timeline */}
      <h2 className="mt-16 text-2xl font-semibold animate-fade-in-up">Experience</h2>
      <ol className="mt-6 relative border-l border-brown/30 pl-6 space-y-6">
        {TIMELINE.map((t, i) => (
          <li key={t.year} className="animate-fade-in-up" style={{ animationDelay: `${i * 100}ms` }}>
            {/* Bullet dot */}
            <span className="absolute -left-[7px] mt-1.5 w-3 h-3 rounded-full bg-brown" />
            <p className="text-xs uppercase tracking-wider text-brown/60">{t.year}</p>
            <p className="font-medium">{t.role}</p>
            <p className="text-sm text-brown/80">{t.note}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
