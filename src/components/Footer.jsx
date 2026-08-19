import { Link } from "react-router-dom";
import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-[var(--color-ink-faint)] font-[family-name:var(--font-mono)]">
          © {new Date().getFullYear()} SEC_PORTFOLIO. All rights reserved.
        </p>
        <div className="flex items-center gap-5 text-xs font-medium text-[var(--color-ink-muted)]">
          <a href={`mailto:${profile.email}`} className="hover:text-[var(--color-accent)] transition-colors">
            Email
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="hover:text-[var(--color-accent)] transition-colors">
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hover:text-[var(--color-accent)] transition-colors">
            GitHub
          </a>
          <Link to="/privacy" className="hover:text-[var(--color-accent)] transition-colors">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
