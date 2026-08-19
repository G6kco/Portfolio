import { profile } from "../data/profile";
import Section from "../components/Section";

export default function Privacy() {
  return (
    <Section eyebrow="Privacy" title="Privacy Policy" className="min-h-[60vh]">
      <div className="max-w-2xl space-y-4 text-[var(--color-ink-muted)] leading-relaxed">
        <p>
          This site is a personal portfolio. It doesn't use tracking cookies, analytics, or
          advertising scripts, and it doesn't sell or share visitor data with anyone.
        </p>
        <p>
          The contact form on this site opens your own email client with a pre-filled draft —
          nothing you type is transmitted to or stored on a server. If you email {profile.name}{" "}
          directly, that message is handled like any normal email.
        </p>
        <p>
          Questions about this policy can be sent to{" "}
          <a
            href={`mailto:${profile.email}`}
            className="text-[var(--color-accent)] hover:text-[var(--color-accent-dark)] font-medium"
          >
            {profile.email}
          </a>
          .
        </p>
      </div>
    </Section>
  );
}
