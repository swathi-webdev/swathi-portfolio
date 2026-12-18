// Layout.jsx — sticky glass header, mobile menu, footer with social links + resume.
// Wraps every page via <Outlet />.
import { useState } from "react";
import { NavLink, Outlet, Link } from "react-router-dom";
import { Menu, X, Download } from "lucide-react";

// Nav items shared by desktop + mobile menus
const NAV = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/contact", label: "Contact" },
];

// Small inline SVG icons are used for brand links instead of importing brand
// icons from lucide-react. Some lucide versions do not export Github/Linkedin,
// which causes: "does not provide an export named 'Github'".
function GitHubIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2.17c-3.22.7-3.9-1.38-3.9-1.38-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.04 1.76 2.72 1.25 3.38.96.1-.75.4-1.25.73-1.54-2.57-.29-5.28-1.29-5.28-5.73 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.18 1.19a11.1 11.1 0 0 1 5.8 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.6.23 2.78.11 3.07.74.81 1.19 1.84 1.19 3.11 0 4.45-2.72 5.43-5.3 5.72.42.36.79 1.07.79 2.16v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5ZM.5 8h4V23h-4V8Zm7 0h3.84v2.05h.05c.53-1 1.84-2.05 3.79-2.05C19.23 8 20 10.67 20 14.14V23h-4v-7.85c0-1.87-.03-4.27-2.6-4.27-2.6 0-3 2.03-3 4.13V23h-4V8Z" transform="translate(2 0)" />
    </svg>
  );
}

function LeetCodeIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m16 18 4-4-4-4" />
      <path d="M20 14H9" />
      <path d="m11 4-7 7a3 3 0 0 0 0 4l4 4a3 3 0 0 0 4 0l2-2" />
    </svg>
  );
}

export default function Layout() {
  // Controls the mobile hamburger menu open/close
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-beige text-black">
      {/* ---------- Sticky glass header ---------- */}
      <header className="sticky top-0 z-50 glass">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between">
          {/* Logo / brand */}
          <Link to="/" className="font-display text-lg font-bold tracking-tight">
            Swathi<span className="text-black/70">.dev</span>
          </Link>

          {/* Desktop navigation — hidden on small screens */}
          <nav className="hidden md:flex items-center gap-8 text-sm">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === "/"}
                // Add `link-active` class when route matches for animated underline
                className={({ isActive }) =>
                  `link-underline ${isActive ? "link-active font-semibold" : ""}`
                }
              >
                {n.label}
              </NavLink>
            ))}
            {/* Resume download — opens the resume PDF */}
            <a
              href="https://drive.google.com/file/d/1HcBNEMwAP_yMn0iR7oRH-SlZqYyVKNy2/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              download="Swathi_Suresh_Resume.pdf"
              className="btn-pop inline-flex items-center gap-2 rounded-full bg-brown text-beige px-4 py-2 text-sm font-medium"
            >
              <Download size={16} /> Resume
            </a>
          </nav>

          {/* Mobile hamburger button */}
          <button
            className="md:hidden p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* ---------- Mobile dropdown menu ---------- */}
        {open && (
          <div className="md:hidden border-t border-brown/20 bg-beige/95">
            <nav className="px-5 py-4 flex flex-col gap-3">
              {NAV.map((n) => (
                <NavLink
                  key={n.to}
                  to={n.to}
                  end={n.to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `py-1 ${isActive ? "font-semibold" : ""}`
                  }
                >
                  {n.label}
                </NavLink>
              ))}
              <a
                href="https://drive.google.com/file/d/1HcBNEMwAP_yMn0iR7oRH-SlZqYyVKNy2/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                download="Swathi_Suresh_Resume.pdf"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-brown text-beige px-4 py-2 text-sm w-fit"
              >
                <Download size={16} /> Resume
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* ---------- Page content ----------
          Outlet = the matched child route (Home / About / Projects / Contact).
          `key` on a wrapper would let you re-trigger animations per route. */}
      <main className="flex-1 overflow-x-hidden">
        <Outlet />
      </main>

      {/* ---------- Footer with social links + resume ---------- */}
      <footer className="border-t border-brown/20 mt-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-black">
            © {new Date().getFullYear()} Swathi — Full Stack, React Native & Python Developer
          </p>
          <div className="flex items-center gap-5">
            <a href="https://github.com/swathi-webdev" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-brown/60">
              <GitHubIcon size={20} />
            </a>
            <a href="https://leetcode.com/u/swathi___s/" target="_blank" rel="noreferrer" aria-label="LeetCode" className="hover:text-brown/60">
              <LeetCodeIcon size={20} />
            </a>
            <a href="https://www.linkedin.com/in/swathisureshdeveloper/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-brown/60">
              <LinkedInIcon size={20} />
            </a>
            <a
              href="https://drive.google.com/file/d/1HcBNEMwAP_yMn0iR7oRH-SlZqYyVKNy2/view?usp=sharing"
              target="_blank"
              rel="noreferrer"
              download="Swathi_Suresh_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-brown px-3 py-1.5 text-xs hover:bg-brown hover:text-beige transition"
            >
              <Download size={14} /> Resume
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
