import { useMemo, useState } from "react";
import { posts } from "../data/blog";
import Section from "../components/Section";

const PAGE_SIZE = 6;

export default function Blog() {
  const categories = useMemo(
    () => ["All", ...new Set(posts.map((p) => p.category).filter(Boolean))],
    []
  );
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(
    () =>
      activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function selectCategory(cat) {
    setActiveCategory(cat);
    setPage(1);
  }

  return (
    <Section
      eyebrow="Blog"
      title="Security Insights & Notes"
      subtitle="Technical deep dives, vulnerability analysis, and operational security thoughts. A collection of writings focused on practical cybersecurity applications."
      className="min-h-[70vh]"
    >
      {posts.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[var(--color-border)] p-12 text-center">
          <p className="text-[var(--color-ink-muted)] mb-1">Nothing published yet.</p>
          <p className="text-sm text-[var(--color-ink-faint)] font-[family-name:var(--font-mono)]">
            posts will show up here as I publish them
          </p>
        </div>
      ) : (
        <>
          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2 mb-8">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => selectCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    activeCategory === cat
                      ? "bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)]"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-6">
            {visible.map((post) => (
              <a
                key={post.title}
                href={post.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-xl border border-[var(--color-border)] bg-white overflow-hidden hover:border-[var(--color-accent)] transition-colors"
              >
                {post.image && (
                  <div className="aspect-[16/9] overflow-hidden bg-[var(--color-bg-subtle)]">
                    <img
                      src={post.image}
                      alt=""
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs mb-2">
                    {post.category && (
                      <span className="px-2 py-0.5 rounded bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)] font-[family-name:var(--font-mono)]">
                        {post.category}
                      </span>
                    )}
                    <span className="text-[var(--color-ink-faint)] font-[family-name:var(--font-mono)]">
                      {post.platform} {post.date ? `· ${post.date}` : ""}
                    </span>
                  </div>
                  <h3 className="font-[family-name:var(--font-display)] font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-accent)] transition-colors mb-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[var(--color-ink-muted)] mb-3">{post.summary}</p>
                  <span className="text-sm font-medium text-[var(--color-accent)]">Read More →</span>
                </div>
              </a>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                type="button"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="w-8 h-8 flex items-center justify-center rounded-md text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] disabled:opacity-30"
                aria-label="Previous page"
              >
                ‹
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={`w-8 h-8 flex items-center justify-center rounded-md text-sm font-medium transition-colors ${
                    n === page
                      ? "bg-[var(--color-accent-dark)] text-white"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded-md text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] disabled:opacity-30"
                aria-label="Next page"
              >
                ›
              </button>
            </div>
          )}
        </>
      )}
    </Section>
  );
}
