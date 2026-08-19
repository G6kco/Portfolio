import { Link } from "react-router-dom";
import { profile } from "../data/profile";
import { projects } from "../data/projects";
import Section from "../components/Section";
import Tag from "../components/Tag";
import {
  IconShield,
  IconTarget,
  IconKey,
  IconCloud,
  IconTerminal,
  IconGraduationCap,
  IconBadgeCheck,
  IconArrowRight,
} from "../components/icons";

const CATEGORY_ICON = {
  "Offensive Security": IconTarget,
  "Network & Infrastructure Security": IconShield,
  "Security Engineering": IconKey,
  "DevSecOps & Cloud": IconCloud,
};

const OPERATION_ICONS = [IconTarget, IconTerminal, IconKey, IconShield];

const CERT_STATUS = {
  completed: { label: "completed", className: "text-green-700" },
  "in-progress": { label: "in progress", className: "text-[var(--color-accent)]" },
  planned: { label: "planned", className: "text-[var(--color-ink-faint)]" },
};

export default function Home() {
  const recentProjects = projects.slice(0, 3);
  const credentials = [
    ...profile.education.map((e) => ({ ...e, kind: "education" })),
    ...profile.certifications.map((c) => ({ ...c, kind: "certification" })),
  ];

  return (
    <div>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-20 sm:pt-20 sm:pb-24 fade-in">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-[family-name:var(--font-mono)] bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)] mb-5">
          <IconShield className="w-3.5 h-3.5" />
          {profile.title}
        </span>
        <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-bold tracking-tight text-[var(--color-ink)] max-w-2xl">
          {profile.name}
        </h1>
        <p className="mt-5 text-lg text-[var(--color-ink-muted)] max-w-xl leading-relaxed">
          {profile.pitch}
        </p>
        <div className="corner-marks inline-flex items-center gap-5 mt-8 pb-3">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-md bg-[var(--color-accent-dark)] text-white text-sm font-medium hover:bg-[var(--color-accent)] transition-colors"
          >
            View Projects <IconArrowRight />
          </Link>
          <Link
            to="/contact"
            className="font-[family-name:var(--font-mono)] text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-dark)] transition-colors"
          >
            Contact Me
          </Link>
        </div>
      </section>

      {/* Recent Operations */}
      <Section subtle>
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-[var(--color-ink)]">
              Recent Operations
            </h2>
            <p className="mt-2 text-[var(--color-ink-muted)]">
              Practical applications of security concepts in simulated environments.
            </p>
          </div>
          <Link
            to="/projects"
            className="hidden sm:inline-flex items-center gap-1 shrink-0 text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-dark)]"
          >
            View all <IconArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {recentProjects.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[var(--color-border)] p-12 text-center bg-white">
            <p className="text-sm text-[var(--color-ink-faint)] font-[family-name:var(--font-mono)]">
              projects in progress — check back soon
            </p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {recentProjects.map((project, i) => {
              const Icon = OPERATION_ICONS[i % OPERATION_ICONS.length];
              return (
                <Link
                  key={project.id}
                  to={`/projects#${project.id}`}
                  className="group flex flex-col rounded-xl border border-[var(--color-border)] bg-white p-6 sm:p-7 hover:border-[var(--color-accent)] hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-md bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)] flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-ink)] mb-1.5 group-hover:text-[var(--color-accent)] transition-colors">
                    {project.name}
                  </h3>
                  <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-[var(--color-accent)] mb-3">
                    {project.tagline}
                  </p>
                  <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed mb-5 line-clamp-4 flex-1">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.stack.slice(0, 4).map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                  <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-accent)] group-hover:text-[var(--color-accent-dark)] transition-colors">
                    View Project <IconArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </Section>

      {/* Technical Arsenal */}
      <Section
        title="Technical Arsenal"
        subtitle="Core competencies and tools utilized in analytical and offensive security contexts."
        center
      >
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8">
          {Object.entries(profile.skills).map(([category, items]) => {
            const Icon = CATEGORY_ICON[category] ?? IconShield;
            return (
              <div key={category}>
                <h3 className="flex items-center gap-2 font-semibold text-[var(--color-ink)] mb-3">
                  <Icon className="w-[18px] h-[18px] text-[var(--color-accent)]" />
                  {category}
                </h3>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-[var(--color-ink-muted)]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)] shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Education & Certifications */}
      <Section
        title="Education & Certifications"
        subtitle="Academic background and industry-recognized credentials."
        subtle
        center
      >
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {credentials.map((cred) => {
            const status = CERT_STATUS[cred.status];
            return (
              <div
                key={cred.name}
                className="rounded-lg border border-[var(--color-border)] bg-white p-5 text-left"
              >
                <div className="w-9 h-9 rounded-md bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)] flex items-center justify-center mb-4">
                  {cred.kind === "education" ? (
                    <IconGraduationCap className="w-[18px] h-[18px]" />
                  ) : (
                    <IconBadgeCheck className="w-[18px] h-[18px]" />
                  )}
                </div>
                <p className="font-semibold text-[var(--color-ink)]">{cred.name}</p>
                {cred.issuer && (
                  <p className="text-sm text-[var(--color-ink-muted)] mt-1">{cred.issuer}</p>
                )}
                {cred.detail ? (
                  <p className="text-xs font-[family-name:var(--font-mono)] text-[var(--color-accent)] mt-1.5">
                    {cred.detail}
                  </p>
                ) : (
                  status && (
                    <p className={`text-xs font-[family-name:var(--font-mono)] mt-1.5 ${status.className}`}>
                      {status.label}
                    </p>
                  )
                )}
              </div>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
