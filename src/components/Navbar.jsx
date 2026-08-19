import { NavLink } from "react-router-dom";
import { profile } from "../data/profile";

const links = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blogs" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-[var(--color-border)]">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 h-16">
        <NavLink
          to="/"
          className="font-[family-name:var(--font-mono)] font-bold text-base tracking-tight text-[var(--color-accent-dark)]"
        >
          G6KCO
        </NavLink>

        <div className="flex items-center gap-1 sm:gap-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `hidden sm:inline-block px-3 py-2 text-sm font-medium border-b-2 transition-colors ${
                  isActive
                    ? "text-[var(--color-accent)] border-[var(--color-accent)]"
                    : "text-[var(--color-ink-muted)] border-transparent hover:text-[var(--color-ink)]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <a
            href={profile.resumeUrl}
            download
            className="ml-2 px-4 py-2 text-sm font-medium rounded-md bg-[var(--color-accent-dark)] text-white hover:bg-[var(--color-accent)] transition-colors"
          >
            Resume
          </a>
        </div>
      </nav>

      {/* mobile nav row */}
      <div className="sm:hidden flex justify-center gap-4 pb-3 border-t border-[var(--color-border)] pt-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              `text-sm font-medium ${
                isActive ? "text-[var(--color-accent)]" : "text-[var(--color-ink-muted)]"
              }`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </div>
    </header>
  );
}
