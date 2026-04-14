type BadgeTone = "default" | "accent" | "risk" | "high" | "medium" | "low";

const toneClasses: Record<BadgeTone, string> = {
  default: "bg-[var(--surface-muted)] text-[var(--text-muted)]",
  accent: "bg-[var(--accent-soft)] text-[var(--accent)]",
  risk: "bg-[var(--risk-soft)] text-[var(--risk)]",
  high: "bg-[var(--priority-high-soft)] text-[var(--priority-high)]",
  medium: "bg-[var(--priority-medium-soft)] text-[var(--priority-medium)]",
  low: "bg-[var(--priority-low-soft)] text-[var(--priority-low)]",
};

export function Badge({
  children,
  tone = "default",
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] ${toneClasses[tone]}`}
    >
      {children}
    </span>
  );
}
