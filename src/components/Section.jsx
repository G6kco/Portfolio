export default function Section({
  eyebrow,
  title,
  subtitle,
  children,
  className = "",
  subtle = false,
  center = false,
}) {
  return (
    <section className={`${subtle ? "bg-[var(--color-bg-subtle)]" : ""} ${className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        {(eyebrow || title) && (
          <div className={`mb-10 ${center ? "text-center" : ""}`}>
            {eyebrow && (
              <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[var(--color-accent)] mb-2">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold text-[var(--color-ink)]">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className={`mt-2 text-[var(--color-ink-muted)] max-w-2xl leading-relaxed ${center ? "mx-auto" : ""}`}>
                {subtitle}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
