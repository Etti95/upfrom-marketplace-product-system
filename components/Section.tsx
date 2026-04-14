import { Badge } from "@/components/Badge";

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow?: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section-anchor border-t border-[var(--border)] py-10 first:border-t-0 first:pt-0 md:py-14">
      <div className="mb-8 space-y-3">
        {eyebrow ? <Badge tone="accent">{eyebrow}</Badge> : null}
        <div className="max-w-3xl space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--text)] md:text-3xl">
            {title}
          </h2>
          {description ? (
            <p className="prose-copy text-sm leading-7 md:text-base">{description}</p>
          ) : null}
        </div>
      </div>
      {children}
    </section>
  );
}
