import { useState } from "react";
import { profile } from "../data/profile";
import { IconMail, IconLink, IconExternal } from "../components/icons";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || "someone"}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="dot-grid min-h-[70vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-widest text-[var(--color-accent)] mb-2">
              Contact
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-bold text-[var(--color-ink)] mb-4">
              Let's Talk
            </h1>
            <p className="text-[var(--color-ink-muted)] max-w-md leading-relaxed mb-10">
              Interested in collaborating on a project, discussing cybersecurity, or just want to
              say hi? Fill out the form and I'll get back to you.
            </p>

            <h2 className="font-semibold text-[var(--color-ink)] mb-4">Connect with me</h2>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2.5 text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors"
              >
                <IconMail className="w-[18px] h-[18px]" /> {profile.email}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors"
              >
                <IconLink className="w-[18px] h-[18px]" /> LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 text-[var(--color-ink-muted)] hover:text-[var(--color-accent)] transition-colors"
              >
                <IconExternal className="w-[18px] h-[18px]" /> GitHub
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-[var(--color-border)] bg-white shadow-sm p-6 sm:p-8 space-y-5"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] outline-none transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] outline-none transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-[var(--color-ink)] mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-md border border-[var(--color-border)] bg-[var(--color-bg-subtle)] px-3.5 py-2.5 text-sm text-[var(--color-ink)] focus:border-[var(--color-accent)] outline-none transition-colors resize-none"
                placeholder="How can I help you?"
              />
            </div>
            <button
              type="submit"
              className="w-full px-5 py-2.5 rounded-md bg-[var(--color-accent-dark)] text-white text-sm font-medium hover:bg-[var(--color-accent)] transition-colors"
            >
              Send Message
            </button>
            <p className="text-xs text-[var(--color-ink-faint)]">
              Opens your email client. Swap this for Formspree or similar if you'd rather it send
              directly.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
