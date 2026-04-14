export type SectionLink = {
  id: string;
  label: string;
};

export type HeroMetric = {
  label: string;
  value: string;
  note: string;
};

export type OperatingPrinciple = {
  title: string;
  detail: string;
};

export type Participant = {
  name: string;
  role: string;
  problem: string;
  productNeed: string;
};

export type Risk = {
  title: string;
  detail: string;
};

export type Milestone = {
  label: string;
  detail: string;
};

export type Capability = {
  name: string;
  rationale: string;
  userValue: string;
  complexity: "Low" | "Medium" | "High";
  v1Reason: string;
};

export type DeferredItem = {
  name: string;
  reason: string;
};

export type Insight = {
  sourceType: string;
  observation: string;
  implication: string;
};

export type Sprint = {
  sprint: string;
  objective: string;
  includedWork: string[];
  dependencies: string[];
  risks: string[];
  outcomes: string[];
};

export type Ticket = {
  id: string;
  title: string;
  priority: "High" | "Medium" | "Low";
  theme: string;
  userStory: string;
  problem: string;
  scope: string[];
  acceptanceCriteria: string[];
  definitionOfDone: string[];
  dependencies?: string[];
};

export type AsyncTemplate = {
  title: string;
  purpose: string;
  template: string;
};

export type MetricGroup = {
  category: string;
  metrics: string[];
};

export const sectionLinks: SectionLink[] = [
  { id: "intro", label: "Intro" },
  { id: "thesis", label: "Marketplace Thesis" },
  { id: "mvp", label: "MVP Scope" },
  { id: "discovery", label: "Discovery Synthesis" },
  { id: "plan", label: "Q3 Build Plan" },
  { id: "tickets", label: "Ticket Library" },
  { id: "quality", label: "Quality Standard" },
  { id: "async", label: "Async Operating System" },
  { id: "metrics", label: "Early Measurement" },
  { id: "closing", label: "First 30 Days" },
];

export const heroMetrics: HeroMetric[] = [
  {
    label: "Artifact Type",
    value: "Execution-ready PM system",
    note: "Structured to align founders, operators, and engineering in async workflows.",
  },
  {
    label: "Product Focus",
    value: "B2B resource marketplace",
    note: "Designed around supply activation, matching quality, and trust basics.",
  },
  {
    label: "Working Style",
    value: "Hypothesis-led and scoped",
    note: "Avoids fake certainty and protects the team from premature complexity.",
  },
];

export const operatingPrinciples: OperatingPrinciple[] = [
  {
    title: "Constrain the launch wedge",
    detail:
      "Start with a narrow domain where supply can be structured and repeat demand exists, rather than trying to map every resource at once.",
  },
  {
    title: "Optimize for better referrals, not more clicks",
    detail:
      "The product earns trust when it reduces dead-end handoffs and helps staff route people to plausible next steps faster.",
  },
  {
    title: "Make operations visible",
    detail:
      "Statuses, freshness, moderation, and instrumentation are part of the product system, not cleanup work for later.",
  },
  {
    title: "Document decisions in writing",
    detail:
      "A distributed team moves faster when product choices, risks, and scope changes are durable and easy to inspect asynchronously.",
  },
];

export const participants: Participant[] = [
  {
    name: "Community organizations",
    role: "Demand-side operators serving people with acute needs.",
    problem:
      "They spend time stitching together fragmented resource options, provider relationships, and manual referrals.",
    productNeed:
      "A reliable way to find eligible resources fast, compare fit, and track what happened after a request is made.",
  },
  {
    name: "Service providers and resource partners",
    role: "Supply-side organizations offering programs, services, or material support.",
    problem:
      "Their intake requirements, capacity, and eligibility rules are often opaque or outdated to external partners.",
    productNeed:
      "A low-burden way to publish structured listings, signal availability, and receive better-fit requests.",
  },
  {
    name: "Individuals and families facing barriers",
    role: "End beneficiaries whose needs are often mediated through support staff.",
    problem:
      "They experience repeated form filling, confusing handoffs, and resource dead ends at moments of stress.",
    productNeed:
      "A system that reduces repetition, limits unnecessary burden, and improves connection quality through trusted intermediaries.",
  },
  {
    name: "Volunteer coordinators and case workers",
    role: "Workflow orchestrators who bridge need, service availability, and follow-through.",
    problem:
      "They need a repeatable operating layer, not another directory that turns into stale information.",
    productNeed:
      "Clear intake, match status visibility, notes, and lightweight operational controls that fit existing workflows.",
  },
];

export const risks: Risk[] = [
  {
    title: "Cold start and liquidity",
    detail:
      "The marketplace only works if at least one city or program area reaches enough structured supply and repeat demand to produce visible value.",
  },
  {
    title: "Trust and verification",
    detail:
      "Listings need enough verification to be usable, but heavy credentialing too early would choke supply onboarding.",
  },
  {
    title: "Matching quality",
    detail:
      "Poor fit creates wasted referrals, damages partner confidence, and increases burden on already stretched teams.",
  },
  {
    title: "Supply fragmentation",
    detail:
      "Programs change capacity, geography, hours, and eligibility frequently, so stale data is a core product risk rather than an edge case.",
  },
  {
    title: "User burden and accessibility",
    detail:
      "If the workflow assumes high digital fluency or duplicates existing administrative work, adoption will stall.",
  },
];

export const successMilestones: Milestone[] = [
  {
    label: "Supply activation",
    detail:
      "A focused launch cohort of partners has created and maintained enough high-quality listings to support real requests in one constrained domain.",
  },
  {
    label: "Demand repeatability",
    detail:
      "Community organizations return because they can find relevant options faster than through ad hoc partner outreach.",
  },
  {
    label: "Referral signal quality",
    detail:
      "Requests sent through the system are materially more complete and relevant than email or spreadsheet-based handoffs.",
  },
  {
    label: "Operational learning loop",
    detail:
      "The team can identify where requests fail, why matches break down, and what product or ops intervention should happen next.",
  },
];

export const mvpCapabilities: Capability[] = [
  {
    name: "Partner intake and role-based onboarding",
    rationale:
      "The marketplace needs a controlled way to activate supply-side and demand-side participants without creating support chaos.",
    userValue: "Teams can enter the system with the right permissions and a clear next step.",
    complexity: "Medium",
    v1Reason: "Without structured onboarding, every downstream workflow becomes manual and brittle.",
  },
  {
    name: "Structured resource listings",
    rationale:
      "Search quality depends on normalized listing fields for category, geography, eligibility, capacity signal, and contact path.",
    userValue: "Partners can publish usable opportunities instead of free-text blurbs.",
    complexity: "Medium",
    v1Reason: "This is the core supply object for the marketplace.",
  },
  {
    name: "Search, browse, and filter",
    rationale:
      "Demand-side users need to narrow quickly by need type, location, and fit criteria.",
    userValue: "They can find plausible options without relying on tribal knowledge.",
    complexity: "Medium",
    v1Reason: "Discovery is the basic marketplace utility the product must prove first.",
  },
  {
    name: "Eligibility and fit signals",
    rationale:
      "A simple structured fit layer reduces wasted referrals and gives users confidence before they submit a request.",
    userValue: "Users can see likely fit, required documents, and obvious disqualifiers upfront.",
    complexity: "Medium",
    v1Reason: "This directly improves match quality without requiring a heavy recommendation engine.",
  },
  {
    name: "Request and referral workflow",
    rationale:
      "The system should not stop at discovery; it must support a lightweight handoff and status tracking loop.",
    userValue: "Organizations can submit a request and know whether it was received, in review, or resolved.",
    complexity: "High",
    v1Reason: "This is where marketplace value becomes measurable rather than theoretical.",
  },
  {
    name: "Trust and verification basics",
    rationale:
      "A lightweight verification layer is needed to reduce spam, misinformation, and low-confidence listings.",
    userValue: "Users know which partners are verified and when a listing was last confirmed.",
    complexity: "Low",
    v1Reason: "It improves confidence without overbuilding a compliance machine.",
  },
  {
    name: "Admin moderation and instrumentation",
    rationale:
      "The first version needs operational visibility and controls to maintain listing quality and learn from usage.",
    userValue: "The team can correct stale information, triage issues, and see funnel drop-off.",
    complexity: "Medium",
    v1Reason: "A marketplace without ops controls degrades quickly during pilot use.",
  },
];

export const deferredItems: DeferredItem[] = [
  {
    name: "Automated recommendation engine",
    reason:
      "Premature until there is enough structured inventory and outcome data to justify algorithmic ranking beyond transparent filters.",
  },
  {
    name: "Deep external analytics dashboards",
    reason:
      "Foundational instrumentation matters, but external self-serve reporting is a later packaging problem, not an MVP need.",
  },
  {
    name: "Complex trust scoring and credential graphs",
    reason:
      "Start with simple partner verification, listing freshness, and moderation workflows before inventing composite scores.",
  },
  {
    name: "Multi-sided messaging center",
    reason:
      "Notification basics are enough for V1. Full inbox complexity often becomes a product within the product.",
  },
  {
    name: "Advanced automation and routing rules",
    reason:
      "Manual ops and explicit statuses should teach the team where automation is actually worth building.",
  },
  {
    name: "Native beneficiary self-service portal",
    reason:
      "It may become important later, but mediated workflows through organizations are likely the faster path to trustworthy early execution.",
  },
];

export const discoveryInsights: Insight[] = [
  {
    sourceType: "Likely pilot pattern",
    observation:
      "Community organizations often know of resources through individual staff relationships rather than a consistent system of record.",
    implication:
      "The product should replace fragmented memory with maintainable structured listings and explicit referral tracking.",
  },
  {
    sourceType: "Common marketplace friction",
    observation:
      "Supply providers may be willing to participate, but they will not sustain heavy profile maintenance work without visible value.",
    implication:
      "Listing creation must be fast, with only essential structured fields and lightweight update prompts.",
  },
  {
    sourceType: "Mission-driven service design constraint",
    observation:
      "Beneficiaries are often asked to repeat sensitive context multiple times across fragmented services.",
    implication:
      "The request flow should minimize duplicated intake, capture only needed information, and support dignified handoffs.",
  },
  {
    sourceType: "Common marketplace friction",
    observation:
      "A directory that lacks clear eligibility signals produces low-confidence browsing and wasted outreach.",
    implication:
      "V1 should prioritize fit indicators and requirement clarity over a broad catalog with thin detail.",
  },
  {
    sourceType: "Likely operator reality",
    observation:
      "Case workers need to know not just what exists, but whether anything happened after they made a referral.",
    implication:
      "Status tracking and basic notifications should be part of the first shipped loop.",
  },
  {
    sourceType: "Operational best practice",
    observation:
      "Marketplace quality deteriorates quickly when no one owns stale listings and verification exceptions.",
    implication:
      "Admin moderation, freshness markers, and ownership rules are operational requirements, not back-office nice-to-haves.",
  },
  {
    sourceType: "Likely pilot pattern",
    observation:
      "The first wedge is usually not a citywide everything-marketplace; it is a narrower need domain with motivated anchor partners.",
    implication:
      "Initial launch scope should be constrained by geography, need type, or partner cohort to reach usable liquidity faster.",
  },
  {
    sourceType: "Common marketplace friction",
    observation:
      "Distributed teams lose momentum when product decisions live in meetings rather than durable written artifacts.",
    implication:
      "Async operating notes, scoped tickets, and explicit decision logs need to be part of the PM system from day one.",
  },
];

export const synthesisSummary = {
  topProblems: [
    "Resource discovery is fragmented and too dependent on human memory.",
    "Eligibility ambiguity causes wasted referrals and partner fatigue.",
    "The system needs a closed-loop request workflow, not just searchable listings.",
    "Marketplace quality depends on operational controls and freshness management.",
  ],
  majorBets: [
    "A constrained B2B wedge can reach liquidity faster than a broad consumer launch.",
    "Structured fit signals will outperform free-text curation in reducing referral waste.",
    "Admin moderation and instrumentation will unlock the next iteration of scope decisions.",
  ],
  openQuestions: [
    "Which launch segment has the strongest repeat demand and most responsive supply partners?",
    "What minimum intake data is enough to route effectively without adding user burden?",
    "How often do partner listings change in practice, and what freshness workflow is sustainable?",
  ],
};

export const sprints: Sprint[] = [
  {
    sprint: "Sprint 0",
    objective:
      "Reduce ambiguity before build by locking scope, operating rules, and instrumentation requirements.",
    includedWork: [
      "Define launch wedge, user roles, and MVP workflow boundaries.",
      "Map end-to-end request lifecycle and event instrumentation plan.",
      "Draft ticket set, decision log format, and sprint rituals.",
    ],
    dependencies: [
      "Founder alignment on launch domain and pilot success criteria.",
      "Named engineering owner and design support for core workflows.",
    ],
    risks: [
      "Trying to support too many user types or geographies at once.",
      "Loose definitions for request statuses and ownership.",
    ],
    outcomes: [
      "Locked MVP scope doc.",
      "Approved event taxonomy.",
      "Sequenced ticket library ready for Sprint 1.",
    ],
  },
  {
    sprint: "Sprint 1",
    objective:
      "Stand up the supply side and discovery layer so the marketplace has usable inventory.",
    includedWork: [
      "Partner onboarding and role setup.",
      "Resource listing creation and editing.",
      "Search, browse, and basic fit signals.",
      "Admin moderation controls for listing review.",
    ],
    dependencies: [
      "Content model finalized in Sprint 0.",
      "Agreement on verification basics and moderation rules.",
    ],
    risks: [
      "Listing schema becomes too complex and slows onboarding.",
      "Search filters are incomplete for the chosen launch wedge.",
    ],
    outcomes: [
      "Partners can create structured listings.",
      "Demand-side users can browse and filter usable supply.",
      "Moderators can approve, reject, or request listing updates.",
    ],
  },
  {
    sprint: "Sprint 2",
    objective:
      "Create the first closed-loop request workflow and establish measurable marketplace behavior.",
    includedWork: [
      "Referral request form with fit and eligibility context.",
      "Status model for submitted, in review, accepted, declined, and closed.",
      "Notification basics for request receipt and status change.",
      "Instrumentation for key demand-to-match funnel steps.",
    ],
    dependencies: [
      "Listings and fit data working from Sprint 1.",
      "Operational owner for status handling and exception policy.",
    ],
    risks: [
      "Request intake becomes too long for already busy staff.",
      "Statuses fail to reflect real-world operational nuance.",
    ],
    outcomes: [
      "Organizations can submit and track requests.",
      "Partners receive complete, structured requests.",
      "Team can observe first-pass conversion and failure points.",
    ],
  },
  {
    sprint: "Sprint 3",
    objective:
      "Harden quality, accessibility, and learning loops so the pilot can run with less PM supervision.",
    includedWork: [
      "Listing freshness prompts and verification markers.",
      "Accessibility pass on forms, cards, and status flows.",
      "Analytics QA and pilot review dashboard for internal use.",
      "Documentation updates and sprint review recommendations.",
    ],
    dependencies: [
      "Real or simulated usage data from Sprint 2 flows.",
      "Support from operations on pilot review criteria.",
    ],
    risks: [
      "Instrumentation gaps make outcomes hard to interpret.",
      "Operational workarounds hide real product issues.",
    ],
    outcomes: [
      "Pilot-ready marketplace baseline.",
      "Known backlog of next critical improvements.",
      "Clear readout for founder and engineering alignment.",
    ],
  },
];

export const tickets: Ticket[] = [
  {
    id: "T-01",
    title: "Partner onboarding flow for organization admins",
    priority: "High",
    theme: "Onboarding",
    userStory:
      "As an organization admin, I want to create my organization profile and invite the right internal users so my team can participate without ad hoc setup.",
    problem:
      "Marketplace adoption stalls when each partner requires manual account provisioning and role explanation.",
    scope: [
      "Create organization setup form with organization type and service region fields.",
      "Support role assignment for provider admin, requester, and moderator-facing metadata.",
      "Show a clear post-setup next step based on role.",
    ],
    acceptanceCriteria: [
      "A new organization admin can complete onboarding in one session.",
      "Role options are constrained to approved marketplace roles.",
      "Successful setup routes the user to the appropriate next action screen.",
    ],
    definitionOfDone: [
      "Happy path and validation states QAed.",
      "Events added for onboarding_started and onboarding_completed.",
      "Setup assumptions documented in product notes.",
    ],
  },
  {
    id: "T-02",
    title: "Resource listing create and edit",
    priority: "High",
    theme: "Supply",
    userStory:
      "As a resource partner, I want to create and update a listing with structured details so demand-side teams can assess fit without email back-and-forth.",
    problem:
      "Free-text listings produce poor search relevance and low-confidence referrals.",
    scope: [
      "Capture title, category, location, service area, eligibility summary, required documents, and contact path.",
      "Support draft and published states.",
      "Show last updated timestamp and listing owner.",
    ],
    acceptanceCriteria: [
      "Required fields are enforced before publish.",
      "Published listings render all structured fields consistently.",
      "Edits update the freshness timestamp.",
    ],
    definitionOfDone: [
      "Form validation and error states QAed.",
      "Publish and edit events instrumented.",
      "Listing field definitions added to docs.",
    ],
  },
  {
    id: "T-03",
    title: "Marketplace browse and filter results",
    priority: "High",
    theme: "Discovery",
    userStory:
      "As a requester, I want to filter listings by need, geography, and eligibility cues so I can reduce the search space quickly.",
    problem:
      "Without strong browse and filter behavior, the marketplace behaves like a static directory and wastes staff time.",
    scope: [
      "Results page with keyword search.",
      "Filters for category, geography, audience, and verification status.",
      "Sort by relevance and recently updated.",
    ],
    acceptanceCriteria: [
      "Filter combinations update results without page reload.",
      "Empty states explain why no results matched.",
      "Results clearly show fit signals and listing freshness.",
    ],
    definitionOfDone: [
      "Responsive layout tested on mobile and desktop.",
      "Search and filter events instrumented.",
      "Basic performance check completed on a seeded data set.",
    ],
  },
  {
    id: "T-04",
    title: "Eligibility and fit signal module",
    priority: "High",
    theme: "Matching",
    userStory:
      "As a requester, I want to see likely fit before I submit a referral so I avoid dead-end requests.",
    problem:
      "Eligibility ambiguity is a primary source of failed referrals and partner fatigue.",
    scope: [
      "Display structured eligibility summary on listing pages.",
      "Show required documents and explicit exclusions when provided.",
      "Render a simple fit checklist component reused in search and detail views.",
    ],
    acceptanceCriteria: [
      "Listings can show both positive fit criteria and exclusion rules.",
      "Fit checklist degrades gracefully when data is incomplete.",
      "Request flow references the same fit data without duplication.",
    ],
    definitionOfDone: [
      "Component reuse validated across listing surfaces.",
      "Edge cases for incomplete provider data documented.",
      "Eligibility interaction events instrumented.",
    ],
    dependencies: ["T-02"],
  },
  {
    id: "T-05",
    title: "Referral request submission flow",
    priority: "High",
    theme: "Referral",
    userStory:
      "As a community organization user, I want to submit a request against a listing so the provider receives the right context without repeated outreach.",
    problem:
      "Discovery without a handoff workflow leaves the highest-value part of the marketplace unmeasured and manual.",
    scope: [
      "Prefill request form with selected listing context.",
      "Capture beneficiary need summary, urgency, and required supporting details.",
      "Create submitted status and confirmation view.",
    ],
    acceptanceCriteria: [
      "A requester can submit a referral tied to a listing.",
      "Required fields are tailored to the selected listing where applicable.",
      "Submission confirmation includes next-step expectations.",
    ],
    definitionOfDone: [
      "Form states and validation QAed.",
      "Events added for request_started and request_submitted.",
      "Support documentation updated with request field definitions.",
    ],
    dependencies: ["T-02", "T-04"],
  },
  {
    id: "T-06",
    title: "Referral status tracking for requesters and providers",
    priority: "High",
    theme: "Referral",
    userStory:
      "As a marketplace participant, I want a shared status model so I can understand whether a referral is in progress or blocked.",
    problem:
      "Teams lose trust when requests disappear into a black box after submission.",
    scope: [
      "Create status model with submitted, in review, accepted, declined, closed.",
      "Expose current status in requester and provider views.",
      "Require optional decline reason and closure note.",
    ],
    acceptanceCriteria: [
      "Status transitions follow allowed rules only.",
      "Participants can view the current request state with timestamp.",
      "Declined and closed states preserve a reason field for internal reporting.",
    ],
    definitionOfDone: [
      "Transition rules covered by QA scenarios.",
      "Status_changed event instrumented.",
      "Decision log updated if statuses change from the agreed model.",
    ],
    dependencies: ["T-05"],
  },
  {
    id: "T-07",
    title: "Verified partner badge and listing freshness indicator",
    priority: "Medium",
    theme: "Trust",
    userStory:
      "As a requester, I want to know whether a partner has been verified and when a listing was last confirmed so I can judge reliability quickly.",
    problem:
      "Trust gaps make users fall back to manual channels even when marketplace data exists.",
    scope: [
      "Add verified partner badge state managed by admins.",
      "Display freshness timestamp and stale warning state.",
      "Allow admins to mark a listing for review.",
    ],
    acceptanceCriteria: [
      "Verified and stale states are visually distinct and accessible.",
      "Freshness logic uses the listing update timestamp consistently.",
      "Marked listings surface in admin views.",
    ],
    definitionOfDone: [
      "Visual states reviewed for contrast and clarity.",
      "Verification and stale flag events instrumented.",
      "Ops rules documented for badge assignment.",
    ],
    dependencies: ["T-02"],
  },
  {
    id: "T-08",
    title: "Admin moderation queue for listings",
    priority: "High",
    theme: "Admin",
    userStory:
      "As an internal operator, I want a review queue so I can keep marketplace supply quality high without manual spreadsheet tracking.",
    problem:
      "New and edited listings need a clear operational checkpoint before they shape marketplace trust.",
    scope: [
      "Queue showing pending, approved, rejected, and needs-update states.",
      "Moderation detail view with listing metadata and review notes.",
      "Action buttons to approve, reject, or request changes.",
    ],
    acceptanceCriteria: [
      "New or updated listings appear in the correct queue state.",
      "Moderators can leave structured notes visible to the listing owner.",
      "State changes update listing availability correctly.",
    ],
    definitionOfDone: [
      "Queue flows QAed across all moderation states.",
      "Admin actions instrumented.",
      "Moderation policy linked from internal docs.",
    ],
    dependencies: ["T-02"],
  },
  {
    id: "T-09",
    title: "Basic notification system for referral lifecycle",
    priority: "Medium",
    theme: "Communication",
    userStory:
      "As a requester or provider, I want basic notifications when important workflow events happen so I do not need to poll the system constantly.",
    problem:
      "Silent status changes create delays, duplicate outreach, and poor marketplace follow-through.",
    scope: [
      "In-product notification states for request submitted and status changed.",
      "Notification copy templates for referral receipt, acceptance, and decline.",
      "Notification preference placeholder for future extension.",
    ],
    acceptanceCriteria: [
      "Participants receive visible notification states for core referral events.",
      "Copy uses plain language and matches system status definitions.",
      "Duplicate notifications are prevented for repeated state saves.",
    ],
    definitionOfDone: [
      "Notification triggers QAed against status transitions.",
      "Delivery events instrumented.",
      "Template copy reviewed in async product notes.",
    ],
    dependencies: ["T-05", "T-06"],
  },
  {
    id: "T-10",
    title: "Internal analytics event taxonomy implementation",
    priority: "High",
    theme: "Analytics",
    userStory:
      "As a product team, we want consistent event tracking so we can learn where supply activation and referral conversion break down.",
    problem:
      "Without disciplined instrumentation, pilot learning turns into anecdote.",
    scope: [
      "Implement event naming for onboarding, listing publish, search, request, and status changes.",
      "Document event properties required for analysis.",
      "Add analytics QA checklist to release flow.",
    ],
    acceptanceCriteria: [
      "Core user actions emit the agreed event names.",
      "Required properties are present and consistently typed.",
      "Instrumentation documentation is accessible to engineering and product.",
    ],
    definitionOfDone: [
      "Event payload samples reviewed.",
      "Analytics QA completed in staging or local verification flow.",
      "Tracking plan published in docs.",
    ],
  },
  {
    id: "T-11",
    title: "Accessible form and card system safeguards",
    priority: "High",
    theme: "Accessibility",
    userStory:
      "As a user under time and cognitive load, I want forms and search results that are readable and navigable so the system does not add avoidable friction.",
    problem:
      "Mission-driven products fail their purpose when interaction patterns assume ideal conditions and high digital fluency.",
    scope: [
      "Ensure semantic headings, labels, keyboard focus states, and clear validation messaging.",
      "Apply contrast checks to badges, cards, and status states.",
      "Review mobile layouts for narrow-screen readability.",
    ],
    acceptanceCriteria: [
      "Interactive elements are keyboard accessible.",
      "Validation errors are announced clearly and positioned near the relevant field.",
      "Mobile layouts preserve hierarchy without truncating critical information.",
    ],
    definitionOfDone: [
      "Accessibility checklist completed.",
      "Manual keyboard QA completed.",
      "Known accessibility limitations documented if any remain.",
    ],
  },
  {
    id: "T-12",
    title: "Requester dashboard for open and closed referrals",
    priority: "Medium",
    theme: "Workflow",
    userStory:
      "As a requester, I want a simple dashboard of my active and closed referrals so I can manage follow-up without personal spreadsheets.",
    problem:
      "Case workers lose operational continuity when they cannot see open requests in one place.",
    scope: [
      "List view segmented by active and closed referrals.",
      "Show listing name, organization, current status, and last update timestamp.",
      "Support sort by recent activity.",
    ],
    acceptanceCriteria: [
      "Users can distinguish active versus closed referrals at a glance.",
      "Each item links to referral detail.",
      "Empty states explain how to start a referral.",
    ],
    definitionOfDone: [
      "Dashboard QAed with multiple status combinations.",
      "View and click events instrumented.",
      "Navigation documented in help notes.",
    ],
    dependencies: ["T-06"],
  },
  {
    id: "T-13",
    title: "Provider request inbox and response actions",
    priority: "Medium",
    theme: "Workflow",
    userStory:
      "As a provider, I want a simple queue of incoming requests so I can review and respond without losing context.",
    problem:
      "If providers cannot process inbound requests efficiently, referral turnaround time and trust will degrade quickly.",
    scope: [
      "Create provider-facing inbox of submitted and in-review requests.",
      "Show request summary, urgency, and required supporting information.",
      "Allow accept, decline, and move to in-review actions.",
    ],
    acceptanceCriteria: [
      "Providers can act on requests from one queue view.",
      "Action buttons respect allowed status transitions.",
      "Request details are readable on mobile.",
    ],
    definitionOfDone: [
      "Queue tested with representative request volumes.",
      "Provider action events instrumented.",
      "Support notes updated with provider workflow.",
    ],
    dependencies: ["T-06"],
  },
  {
    id: "T-14",
    title: "Listing freshness reminder workflow",
    priority: "Low",
    theme: "Trust",
    userStory:
      "As an operator, I want to prompt partners to confirm stale listings so the marketplace does not drift away from reality over time.",
    problem:
      "Stale supply quietly erodes user trust and can be hard to detect until referrals fail.",
    scope: [
      "Flag listings older than a defined freshness threshold.",
      "Surface a reminder action in provider and admin views.",
      "Record refreshed timestamp when a listing is reconfirmed.",
    ],
    acceptanceCriteria: [
      "Listings beyond the threshold are marked consistently.",
      "A reconfirm action updates freshness immediately.",
      "Admin view can filter stale listings.",
    ],
    definitionOfDone: [
      "Threshold logic QAed with edge dates.",
      "Reminder interactions instrumented.",
      "Freshness policy documented.",
    ],
    dependencies: ["T-07", "T-08"],
  },
];

export const qualityStandard = [
  "Product behavior works as intended across the main user path and known edge conditions.",
  "Basic QA is complete on desktop and mobile, including empty states, validation states, and permission boundaries.",
  "Core events are instrumented and verified against the agreed tracking plan.",
  "User-facing copy and internal documentation are updated to reflect shipped behavior.",
  "Accessibility checks cover semantic structure, keyboard flow, contrast, and error clarity.",
  "Open risks and deferred work are documented explicitly rather than left implicit.",
  "The correct stakeholder signoff path is completed before release or pilot exposure.",
];

export const asyncTemplates: AsyncTemplate[] = [
  {
    title: "Weekly CEO update",
    purpose: "Keep leadership aligned on progress, risk, and decisions without requiring a sync.",
    template:
      "Headline: What moved this week\nProgress: Shipped X, validated Y, unblocked Z\nWhat changed: Decision or scope adjustment with reason\nRisk: Biggest current risk and mitigation\nNext week: The 2-3 outcomes we are driving",
  },
  {
    title: "Sprint planning note",
    purpose: "Create a shared written contract for what the team is trying to achieve in the next three weeks.",
    template:
      "Objective: The sprint outcome in one sentence\nIncluded work: Tickets in scope and why\nNot in scope: Explicit exclusions to protect focus\nDependencies: Inputs or decisions needed\nRisks: What could derail the sprint\nSuccess bar: What must be true by review",
  },
  {
    title: "Sprint review summary",
    purpose: "Document what shipped, what slipped, and what the learnings mean for the next cycle.",
    template:
      "Goal: What this sprint set out to prove\nDelivered: What is live or ready for pilot use\nMissed: What slipped and why\nLearnings: Product or operational takeaways\nFollow-up: Scope changes or next tickets created",
  },
  {
    title: "Decision log entry",
    purpose: "Record a durable product decision so distributed teammates can understand the why later.",
    template:
      "Decision: What we chose\nContext: What problem or ambiguity triggered it\nOptions considered: Brief alternatives\nWhy this path: Main tradeoff logic\nRevisit when: Signal that would cause us to reopen the decision",
  },
  {
    title: "Blocker escalation note",
    purpose: "Escalate quickly without drama when a dependency threatens sprint outcomes.",
    template:
      "Blocker: What is stuck\nImpact: Which ticket or outcome is at risk\nNeeded from: Person or function required to unblock\nDecision deadline: Latest useful response time\nInterim plan: What the team will do while waiting",
  },
];

export const metricGroups: MetricGroup[] = [
  {
    category: "Supply activation",
    metrics: [
      "Number of activated partner organizations",
      "Published listings per activated provider",
      "Listing freshness rate within target window",
    ],
  },
  {
    category: "Demand activation",
    metrics: [
      "Active requesting organizations",
      "Search-to-listing-detail conversion",
      "Referral requests submitted per active requester",
    ],
  },
  {
    category: "Matching success",
    metrics: [
      "Request acceptance rate",
      "Decline rate by reason category",
      "Share of requests with clear eligibility fit before submission",
    ],
  },
  {
    category: "Time to resource connection",
    metrics: [
      "Median time from request submitted to first provider action",
      "Median time from request submitted to closed outcome",
      "Backlog of requests with no update beyond SLA threshold",
    ],
  },
  {
    category: "Trust and quality",
    metrics: [
      "Verified partner share of active supply",
      "Stale listing rate",
      "Moderation turnaround time",
    ],
  },
  {
    category: "Operational metrics",
    metrics: [
      "Manual interventions per 100 requests",
      "Support issues by workflow step",
      "Top reasons for incomplete onboarding or abandoned referral submission",
    ],
  },
];

export const firstThirtyDays = [
  "Narrow the launch wedge with founders and operators: geography, need domain, partner cohort, and success criteria.",
  "Run structured discovery with likely supply and demand participants, then translate patterns into explicit product bets and open questions.",
  "Lock the MVP around listings, fit signals, referral flow, trust basics, and instrumentation rather than a broad feature map.",
  "Stand up the async operating cadence: decision log, weekly update, sprint planning note, and review summary templates.",
  "Sequence engineering-ready tickets that create a working closed loop by the end of the first sprint cycle.",
  "Use pilot feedback and event data to decide whether the next move is more supply depth, better matching quality, or reduced workflow burden.",
];
