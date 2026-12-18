// Home.jsx — hero with typewriter role animation + circular profile image.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

// Roles cycled through the typewriter animation
const ROLES = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Frontend Developer",
  "Website Developer",
  "React Native Developer",
  "Python Developer",
];

// Tech badges shown below the hero
const STACK = [
  "React.js",
  "React Native",
  "TypeScript",
  "Python",
  "Node.js",
  "FastAPI",
  "MongoDB",
  "Firebase",
  "Tailwind CSS",
  "Git & GitHub",
];

export default function Home() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIdx];
    const speed = deleting ? 45 : 90;
    const t = setTimeout(() => {
      const next = deleting
        ? current.slice(0, text.length - 1)
        : current.slice(0, text.length + 1);
      setText(next);
      if (!deleting && next === current) {
        setTimeout(() => setDeleting(true), 1200);
      } else if (deleting && next === "") {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % ROLES.length);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, roleIdx]);

  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-16 sm:pt-24 pb-20">
      {/* Responsive 2-column layout:
          - Mobile: image stacks BELOW text (flex-col)
          - Desktop (lg+): image sits to the RIGHT of text (lg:flex-row) */}
      <div className="flex flex-col-reverse lg:flex-row items-center gap-10 lg:gap-16">
        {/* ===== LEFT: Text content ===== */}
        <div className="flex-1 w-full">
          {/* Availability badge */}
          <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1 text-xs mb-6 animate-fade-in-up">
            <Sparkles size={14} className="text-brown animate-float-slow" />
            Available for Full Stack Developer Role
          </div>

          {/* Main heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] animate-fade-in-up">
            Hi, I'm <span className="text-shimmer animate-shimmer">Swathi</span>
            .
          </h1>

          {/* Typewriter role */}
          <h2
            className="mt-3 text-2xl sm:text-4xl font-semibold animate-fade-in-up"
            style={{ animationDelay: "150ms" }}
          >
            I'm a <span className="text-shimmer animate-shimmer">{text}</span>
            <span className="inline-block w-[2px] h-[1em] align-middle ml-1 bg-brown animate-blink" />
          </h2>

          {/* Subtext */}
          <p
            className="mt-6 max-w-2xl text-base sm:text-lg text-black animate-fade-in-up"
            style={{ animationDelay: "250ms" }}
          >
            I build full-stack web and cross-platform mobile applications using
            React.js, React Native, TypeScript, Python, Node.js, FastAPI,
            MongoDB, and Firebase. Passionate about scalable backends, clean UI,
            and smooth user experiences.
          </p>

          {/* CTA buttons */}
          <div
            className="mt-8 flex flex-wrap gap-3 animate-fade-in-up"
            style={{ animationDelay: "350ms" }}
          >
            <Link
              to="/projects"
              className="btn-pop inline-flex items-center gap-2 rounded-full bg-brown text-beige px-5 py-3 text-sm font-medium"
            >
              View projects <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="btn-pop inline-flex items-center gap-2 rounded-full border border-brown text-black px-5 py-3 text-sm font-medium hover:bg-brown hover:text-beige transition"
            >
              Get in touch
            </Link>
          </div>

          {/* Tech stack chips */}
          <div className="mt-16 flex flex-wrap gap-2">
            {STACK.map((s, i) => (
              <span
                key={s}
                className="rounded-full glass px-3 py-1 text-xs animate-fade-in-up"
                style={{ animationDelay: `${400 + i * 60}ms` }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* ===== RIGHT: Circular profile image ===== */}
        {/* Sizes:
            - Mobile  : 14rem (w-56)
            - Tablet  : 18rem (sm:w-72)
            - Desktop : 20rem (lg:w-80)
            rounded-full = perfect circle
            object-cover = no distortion
            border + shadow = themed frame
            animate-float-slow = subtle floating motion */}
        <div
          className="flex-shrink-0 animate-fade-in-up"
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative">
            {/* Decorative blurred glow behind image */}
            <div className="absolute inset-0 rounded-full bg-brown/30 blur-2xl scale-110" />
            <img
              src="/profile.png" /* <-- Put your photo at: public/profile.jpg */
              alt="Swathi — Full Stack & React Native Developer"
              className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full object-cover border-4 border-brown shadow-xl animate-float-slow"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
