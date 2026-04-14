import { Badge } from "@/components/Badge";
import type { Ticket } from "@/data/content";

const priorityTone = {
  High: "high",
  Medium: "medium",
  Low: "low",
} as const;

export function TicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <details className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_8px_32px_rgba(29,31,26,0.04)]">
      <summary className="cursor-pointer list-none">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="accent">{ticket.id}</Badge>
              <Badge tone={priorityTone[ticket.priority]}>{`Priority ${ticket.priority}`}</Badge>
              <Badge>{ticket.theme}</Badge>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--text)]">{ticket.title}</h3>
              <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">{ticket.userStory}</p>
            </div>
          </div>
          <span className="text-sm text-[var(--text-soft)] group-open:rotate-45">+</span>
        </div>
      </summary>

      <div className="mt-6 grid gap-6 border-t border-[var(--border)] pt-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
              Problem Statement
            </p>
            <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">{ticket.problem}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
              Scope
            </p>
            <ul className="mt-2 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
              {ticket.scope.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          {ticket.dependencies?.length ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                Dependencies
              </p>
              <ul className="mt-2 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
                {ticket.dependencies.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>

        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
              Acceptance Criteria
            </p>
            <ul className="mt-2 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
              {ticket.acceptanceCriteria.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
              Definition of Done
            </p>
            <ul className="mt-2 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
              {ticket.definitionOfDone.map((item) => (
                <li key={item}>• {item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </details>
  );
}
