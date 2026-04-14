import type { SectionLink } from "@/data/content";

export function SideNav({ links }: { links: SectionLink[] }) {
  return (
    <aside className="top-6 hidden self-start lg:sticky lg:block">
      <div className="rounded-2xl border border-[var(--border)] bg-[rgba(255,255,255,0.72)] p-4 backdrop-blur">
        <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-[var(--text-soft)]">
          Section Index
        </p>
        <nav aria-label="Section navigation">
          <ul className="space-y-2">
            {links.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="block rounded-lg px-3 py-2 text-sm text-[var(--text-muted)] transition hover:bg-[var(--surface-muted)] hover:text-[var(--text)]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
