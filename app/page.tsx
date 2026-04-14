import { Badge } from "@/components/Badge";
import { Section } from "@/components/Section";
import { SideNav } from "@/components/SideNav";
import { TicketCard } from "@/components/TicketCard";
import {
  asyncTemplates,
  deferredItems,
  discoveryInsights,
  firstThirtyDays,
  heroMetrics,
  metricGroups,
  mvpCapabilities,
  operatingPrinciples,
  participants,
  qualityStandard,
  risks,
  sectionLinks,
  successMilestones,
  synthesisSummary,
  sprints,
  tickets,
} from "@/data/content";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-7xl px-5 py-6 md:px-8 md:py-8">
        <div className="grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-14">
          <SideNav links={sectionLinks} />

          <div className="min-w-0">
            <section id="intro" className="section-anchor rounded-[2rem] border border-[var(--border)] bg-[rgba(255,255,255,0.82)] px-6 py-8 shadow-[0_18px_60px_rgba(29,31,26,0.06)] backdrop-blur md:px-10 md:py-12">
              <div className="max-w-4xl space-y-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="accent">Sample Product System</Badge>
                  <Badge>Static Next.js artifact</Badge>
                  <Badge>Execution-focused</Badge>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--text-soft)]">
                    UpFrom Marketplace Product System
                  </p>
                  <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-[var(--text)] md:text-6xl">
                    A sample execution-ready product operating system for the B2B Resource Marketplace
                  </h1>
                  <p className="max-w-3xl text-base leading-8 text-[var(--text-muted)] md:text-lg">
                    This is a sample product operating system built to show how I would
                    structure discovery, scope, sprint planning, and async communication
                    around UpFrom&apos;s B2B Resource Marketplace. It is intentionally
                    hypothesis-driven, constrained, and written as if the work needs to
                    move next week, not someday.
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  {heroMetrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                    >
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                        {metric.label}
                      </p>
                      <p className="mt-3 text-xl font-semibold text-[var(--text)]">{metric.value}</p>
                      <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">{metric.note}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone="accent">Operating principles</Badge>
                    <Badge>How I would run the work</Badge>
                  </div>
                  <div className="mt-5 grid gap-4 md:grid-cols-2">
                    {operatingPrinciples.map((principle) => (
                      <div key={principle.title} className="rounded-xl bg-[var(--surface-muted)] p-4">
                        <p className="font-semibold text-[var(--text)]">{principle.title}</p>
                        <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                          {principle.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <Section
              id="thesis"
              eyebrow="Marketplace Thesis"
              title="Build the smallest marketplace loop that creates trusted, repeatable resource routing"
              description="This is a hypothesis-led draft based on public role context and common marketplace operating patterns. The near-term goal is not to build a comprehensive ecosystem map. It is to create a constrained, useful workflow that helps organizations find relevant resources faster, route better-fit requests, and learn where the system breaks."
            >
              <div className="grid gap-4 md:grid-cols-2">
                {participants.map((participant) => (
                  <article
                    key={participant.name}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <h3 className="text-lg font-semibold text-[var(--text)]">{participant.name}</h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">{participant.role}</p>
                    <div className="mt-5 space-y-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                          Problem framing
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                          {participant.problem}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                          Product need
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                          {participant.productNeed}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-8 grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
                <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <div className="flex items-center gap-2">
                    <Badge tone="accent">Why a marketplace</Badge>
                  </div>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-[var(--text-muted)]">
                    <p>
                      Strategically, a marketplace is valuable because it converts fragmented
                      partner knowledge into a reusable operating layer. That creates leverage
                      in three places: supply visibility, better-fit routing, and measurable
                      learning about where demand is unmet.
                    </p>
                    <p>
                      The wrong way to start is by treating the marketplace as a broad catalog.
                      The better starting point is a constrained loop where supply can be
                      structured, demand can be routed, and outcomes can be observed with enough
                      clarity to inform the next sprint.
                    </p>
                  </div>
                </article>

                <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <div className="flex items-center gap-2">
                    <Badge tone="risk">Key risks</Badge>
                  </div>
                  <div className="mt-4 space-y-4">
                    {risks.map((risk) => (
                      <div key={risk.title} className="rounded-xl bg-[var(--surface-muted)] p-4">
                        <p className="font-semibold text-[var(--text)]">{risk.title}</p>
                        <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">{risk.detail}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>

              <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="flex items-center gap-2">
                  <Badge tone="accent">First 6 months</Badge>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {successMilestones.map((milestone) => (
                    <div key={milestone.label} className="rounded-xl bg-[var(--surface-muted)] p-4">
                      <p className="font-semibold text-[var(--text)]">{milestone.label}</p>
                      <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                        {milestone.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            <Section
              id="mvp"
              eyebrow="Scope Discipline"
              title="MVP Definition: What to Build First"
              description="The first version should prove that the marketplace can support a credible supply-to-request loop. That means shipping only the capabilities required to activate partners, structure listings, route better-fit requests, and learn from real usage."
            >
              <div className="grid gap-4">
                {mvpCapabilities.map((capability) => (
                  <article
                    key={capability.name}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="accent">MVP</Badge>
                      <Badge>{`Complexity ${capability.complexity}`}</Badge>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-[var(--text)]">{capability.name}</h3>
                    <div className="mt-4 grid gap-4 md:grid-cols-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                          Rationale
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                          {capability.rationale}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                          User value
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                          {capability.userValue}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                          Why in V1
                        </p>
                        <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">
                          {capability.v1Reason}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="flex items-center gap-2">
                  <Badge tone="risk">What Not to Build Yet</Badge>
                </div>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                  {deferredItems.map((item) => (
                    <div key={item.name} className="rounded-xl bg-[var(--surface-muted)] p-4">
                      <p className="font-semibold text-[var(--text)]">{item.name}</p>
                      <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">{item.reason}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            <Section
              id="discovery"
              eyebrow="Discovery Synthesis"
              title="Synthetic discovery synthesis based on public role context and marketplace best practices"
              description="This section does not claim internal user research. It simulates the kind of synthesis I would produce from early stakeholder interviews, pilot learnings, and known marketplace friction points."
            >
              <div className="grid gap-4 md:grid-cols-2">
                {discoveryInsights.map((insight, index) => (
                  <article
                    key={`${insight.sourceType}-${index}`}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <div className="flex items-center gap-2">
                      <Badge>{insight.sourceType}</Badge>
                    </div>
                    <p className="mt-4 text-base font-semibold leading-7 text-[var(--text)]">
                      {insight.observation}
                    </p>
                    <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                      {insight.implication}
                    </p>
                  </article>
                ))}
              </div>

              <div className="mt-8 grid gap-4 md:grid-cols-3">
                <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <h3 className="text-lg font-semibold text-[var(--text)]">Top problems to solve first</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
                    {synthesisSummary.topProblems.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </article>
                <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <h3 className="text-lg font-semibold text-[var(--text)]">Major product bets</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
                    {synthesisSummary.majorBets.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </article>
                <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                  <h3 className="text-lg font-semibold text-[var(--text)]">Open questions to validate</h3>
                  <ul className="mt-4 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
                    {synthesisSummary.openQuestions.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </article>
              </div>
            </Section>

            <Section
              id="plan"
              eyebrow="Q3 Build Plan"
              title="A three-week cadence designed for async alignment"
              description="The point of the sprint plan is not ceremony. It is to define outcomes, make dependencies explicit, and keep a distributed team pointed at the same de-risking sequence."
            >
              <div className="grid gap-4">
                {sprints.map((sprint) => (
                  <article
                    key={sprint.sprint}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="accent">{sprint.sprint}</Badge>
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-[var(--text)]">{sprint.objective}</h3>
                    <div className="mt-5 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                          Included work
                        </p>
                        <ul className="mt-3 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
                          {sprint.includedWork.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                          Dependencies
                        </p>
                        <ul className="mt-3 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
                          {sprint.dependencies.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                          Risks
                        </p>
                        <ul className="mt-3 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
                          {sprint.risks.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                          Clear outcomes
                        </p>
                        <ul className="mt-3 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
                          {sprint.outcomes.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Section>

            <Section
              id="tickets"
              eyebrow="Ticket Library"
              title="Engineering-ready tickets for the first marketplace loop"
              description="These tickets are written to create clarity around problem, scope, acceptance criteria, and operational dependencies. They are intentionally compact, but specific enough to hand to engineering without a follow-up meeting for every field."
            >
              <div className="mb-6 flex flex-wrap gap-2">
                <Badge tone="high">Priority High</Badge>
                <Badge tone="medium">Priority Medium</Badge>
                <Badge tone="low">Priority Low</Badge>
              </div>
              <div className="grid gap-4">
                {tickets.map((ticket) => (
                  <TicketCard key={ticket.id} ticket={ticket} />
                ))}
              </div>
            </Section>

            <Section
              id="quality"
              eyebrow="Definition Of Done"
              title="Quality standard for shipped work"
              description="The delivery bar is not just feature complete. It is usable behavior, measurable behavior, and documented behavior."
            >
              <div className="grid gap-4 md:grid-cols-2">
                {qualityStandard.map((item) => (
                  <article
                    key={item}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <p className="text-sm leading-7 text-[var(--text-muted)]">{item}</p>
                  </article>
                ))}
              </div>
            </Section>

            <Section
              id="async"
              eyebrow="Async Operating System"
              title="Write the work down so decisions survive time zones"
              description="In a distributed team, product management should reduce coordination drag. The goal of these templates is to make progress, decisions, and blockers legible without requiring everyone to be in the same room."
            >
              <div className="grid gap-4">
                {asyncTemplates.map((template) => (
                  <article
                    key={template.title}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge tone="accent">{template.title}</Badge>
                    </div>
                    <p className="mt-4 text-sm leading-7 text-[var(--text-muted)]">{template.purpose}</p>
                    <pre className="mt-4 overflow-x-auto rounded-xl bg-[var(--surface-muted)] p-4 text-sm leading-7 whitespace-pre-wrap text-[var(--text-muted)]">
                      {template.template}
                    </pre>
                  </article>
                ))}
              </div>
            </Section>

            <Section
              id="metrics"
              eyebrow="Early Measurement"
              title="First-pass metrics that help the team learn"
              description="This is a deliberate first layer of instrumentation, not an analytics fantasy. The purpose is to understand whether supply is activating, referrals are improving, and operational burden is decreasing."
            >
              <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {metricGroups.map((group) => (
                  <article
                    key={group.category}
                    className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
                  >
                    <h3 className="text-lg font-semibold text-[var(--text)]">{group.category}</h3>
                    <ul className="mt-4 space-y-2 text-sm leading-7 text-[var(--text-muted)]">
                      {group.metrics.map((metric) => (
                        <li key={metric}>• {metric}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </Section>

            <Section
              id="closing"
              eyebrow="First 30 Days"
              title="This is how I would start"
              description="The first month should produce clarity, momentum, and a de-risked path into execution. The work is to narrow the problem, define the first loop, and make the operating cadence durable."
            >
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="grid gap-4 md:grid-cols-2">
                  {firstThirtyDays.map((item, index) => (
                    <article key={item} className="rounded-xl bg-[var(--surface-muted)] p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-soft)]">
                        Step {index + 1}
                      </p>
                      <p className="mt-2 text-sm leading-7 text-[var(--text-muted)]">{item}</p>
                    </article>
                  ))}
                </div>
              </div>
            </Section>

            <div className="border-t border-[var(--border)] py-8">
              <p className="max-w-3xl text-sm leading-7 text-[var(--text-soft)]">
                This artifact is a hypothetical first-pass operating system based on public role context.
                It is meant to demonstrate product judgment, scope control, and async execution quality,
                not to represent internal UpFrom plans or company materials.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
