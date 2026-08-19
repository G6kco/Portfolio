export default function Tag({ children }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-[family-name:var(--font-mono)] bg-[var(--color-accent-soft)] text-[var(--color-accent-dark)] border border-[var(--color-border)]">
      {children}
    </span>
  );
}
