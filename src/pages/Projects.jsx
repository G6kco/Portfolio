import { projects } from "../data/projects";
import Section from "../components/Section";
import Tag from "../components/Tag";
import { IconTarget, IconTerminal, IconKey, IconShield, IconExternal } from "../components/icons";

const PROJECT_ICONS = [IconTarget, IconTerminal, IconKey, IconShield];

const STATUS = {
  active: { label: "Active", dotClass: "bg-[var(--color-accent)]", textClass: "text-[var(--color-accent-dark)]" },
  completed: { label: "Completed", dotClass: "bg-green-600", textClass: "text-green-700" },
  planned: { label: "Planned", dotClass: "bg-[var(--color-ink-faint)]", textClass: "text-[var(--color-ink-faint)]" },
};

export default function Projects() {
  return (
    <Section
      eyebrow="Projects"
      title="Projects"
      subtitle="A curated selection of cybersecurity engineering projects, focusing on robust architecture, automated analysis, and defensive implementation strategies."
      className="min-h-[70vh]"
    >
      {projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--color-border)] p-12 text-center">
          <p className="text-sm text-[var(--color-ink-faint)] font-[family-name:var(--font-mono)]">
            projects in progress — check back soon
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-6">
          {projects.map((project, i) => {
            const Icon = PROJECT_ICONS[i % PROJECT_ICONS.length];
            const status = STATUS[project.status];
            return (
              <article
                key={project.id}
                id={project.id}
                className={`scroll-mt-24 rounded-xl border p-6 sm:p-8 flex flex-col sm:flex-row gap-6 ${
                  project.featured
                    ? "border-[var(--color-accent)] bg-[var(--color-accent-soft)]/30"
                    : "border-[var(--color-border)] bg-white"
                }`}
              >
                <div className="shrink-0 w-11 h-11 rounded-md bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)] flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[var(--color-ink)]">
                      {project.name}
                    </h3>
                    {status && (
                      <span className={`inline-flex items-center gap-1.5 text-xs font-[family-name:var(--font-mono)] shrink-0 ${status.textClass}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${status.dotClass}`} />
                        {status.label}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[var(--color-ink-muted)] leading-relaxed mb-4 max-w-3xl">
                    {project.description}
                  </p>

                  {project.highlights && (
                    <ul className="mb-5 space-y-1.5">
                      {project.highlights.map((h) => (
                        <li key={h} className="text-sm text-[var(--color-ink-muted)] flex gap-2">
                          <span className="text-[var(--color-accent)] shrink-0">›</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <Tag key={s}>{s}</Tag>
                      ))}
                    </div>
                    <div className="flex gap-5 shrink-0">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-ink)] hover:text-[var(--color-accent)] transition-colors"
                      >
                        <IconExternal className="w-3.5 h-3.5" /> GitHub
                      </a>
                      <a
                        href={project.writeupUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-accent)] hover:text-[var(--color-accent-dark)] transition-colors"
                      >
                        <IconExternal className="w-3.5 h-3.5" /> Writeup
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Placeholder row to show the list keeps growing downward as projects are added */}
          <div className="rounded-xl border border-dashed border-[var(--color-border)] p-8 text-center">
            <p className="text-sm text-[var(--color-ink-faint)] font-[family-name:var(--font-mono)]">
              more projects in progress — check back soon
            </p>
          </div>
        </div>
      )}
    </Section>
  );
}
