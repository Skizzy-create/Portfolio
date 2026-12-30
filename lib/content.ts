// Single source of truth for portfolio copy.

export const heroOptions = [
  {
    headline: "Environments that can't be gamed. Systems that stay up.",
    subline:
      "I build containerized RL environments, deterministic verifiers, and reward-hacking defenses for scaling AI training and safety evaluations, alongside production AI platforms and cybersecurity systems.",
    recommended: true,
  },
  {
    headline: "I build the tests AI has to pass, and the systems it runs on.",
    subline:
      "Agentic coding environments with calibrated graders on one side; live AI products serving 1,000+ concurrent users on the other.",
  },
  {
    headline: "Hard tasks for agents. Hard guarantees for users.",
    subline:
      "Sandboxed RL worlds, delivery-QC gates, and capture farms, plus multi-agent platforms, zero-trust cloud, and 50ms APIs in production.",
  },
  {
    headline: "From sandbox to production.",
    subline:
      "I design the sandboxes agents are trained and evaluated in, and ship the backends, pipelines, and infra that real users depend on.",
  },
  {
    headline: "Execute, don't trust.",
    subline:
      "The rule behind my graders that re-run every cited query, and behind the production systems I've migrated, hardened, and scaled.",
  },
] as const;

export const profile = {
  name: "Kartik Aslia",
  handle: "Skizzy-Create",
  headline: "Environments that can't be gamed. Systems that stay up.",
  subline:
    "I build containerized RL environments, deterministic verifiers, and reward-hacking defenses for scaling AI training and safety evaluations, alongside production AI platforms and cybersecurity systems.",
  roles: [
    "Scaling AI Training & RL Evals",
    "AI Safety & Cybersecurity",
    "Production AI & Cloud Infra",
  ],
  location: "Gurugram, India",
  timezone: "Asia/Kolkata",
  status: "Open to remote roles · Worldwide",
  tagline: "Building the worlds where AI learns.",
  email: "asliakartik@gmail.com",
  resume: "/Kartik_Aslia_Resume.pdf",
  links: {
    github: "https://github.com/Skizzy-create",
    linkedin: "https://linkedin.com/in/kartik-aslia",
    x: "https://x.com/iamKartikAslia",
  },
  manifesto:
    "I build and red-team agentic coding environments, deterministic verifiers, and secure sandboxes for scaling AI training and safety evaluations. Before that, I was the founding engineer on three live AI products: I scaled a compliance platform to 1,000+ concurrent users and moved it from Oracle Cloud to GCP on my own. Either way, I care whether it holds up under load, on deadline, against someone trying to break it.",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Work", href: "#work" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Play", href: "#play" },
  { label: "Contact", href: "#contact" },
] as const;

export const stats = [
  { value: 37, suffix: "×", label: "Faster capture", detail: "Solo-built Docker-in-Docker farm: 50-task batch ~150h → ~4h, built in 3 days" },
  { value: 72, suffix: "%", label: "Of a 50-task delivery", detail: "36 of 50 tasks shipped personally, top of five contributors (next-highest: 10)" },
  { value: 1000, suffix: "+", label: "Concurrent users", detail: "Compliance-heavy due-diligence platform, owned end-to-end" },
  { value: 50, suffix: "ms", label: "API latency", detail: "Down from 200ms via caching, async task queues and worker processing" },
  { value: 93, suffix: "%", label: "Fewer tokens", detail: "1M+ → 75K per report via Gemini File API & a shared OCR registry" },
  { value: 107, suffix: "", label: "Tables migrated", detail: "Oracle Cloud → GCP single-handedly, with KMS envelope encryption & CMEK" },
] as const;

export const principles = [
  {
    title: "Execute, don't trust",
    body: "My delivery-QC gate runs every cited query instead of reading the text, which took a client package to 0 errors and 0 warnings.",
  },
  {
    title: "Fail closed",
    body: "The telemetry slot-shift refuses to merge on any time-window collision, and payment access is re-verified with the provider instead of read from a cached row.",
  },
  {
    title: "Pay for expensive work once",
    body: "One shared OCR pass feeds every due-diligence agent, and documents go in through the File API instead of the prompt, taking reports from 1M+ to 75K tokens.",
  },
  {
    title: "Build the tool the team is blocked on",
    body: "When serial capture was going to take ~150h, I spent 3 days on a parallel farm that the whole team then used, bringing it to ~4h.",
  },
] as const;

export type Role = { title: string; org?: string; period: string; points: string[] };
export type Chapter = {
  org: string;
  title: string;
  period: string;
  mode: string;
  summary: string;
  roles?: Role[];
  points?: string[];
  links?: { label: string; href: string }[];
};

export const journey: Chapter[] = [
  {
    org: "Askable",
    title: "Technical Contractor, RL Environments & Evals",
    period: "Nov 2026 — Present",
    mode: "Contract · Remote",
    summary:
      "Building, calibrating, and red-teaming containerized RL environments and secure agent sandboxes for Terminal-Bench 4 and frontier-code benchmarks on behalf of frontier labs.",
    points: [
      "Author and calibrate hard real-world coding and systems tasks to a 0/8 to 2/8 pass rate on frontier models, resisting benchmark saturation while remaining cleanly solvable by a verified reference oracle.",
      "Build reproducible Harbor environments with deterministic verifiers held to oracle 1.0 and no-op 0.0 measurement gates so RL training signals and evaluation scores stay clean.",
      "Red-team tasks, verifiers, and container setups to uncover reward-hacking paths, grader loopholes, and sandbox isolation gaps; inspect failure trajectories to separate capability limits from verifier defects.",
      "Run repeated full-suite oracle and no-op checks across varying Docker CPU limits and host load alongside automated CI and lint gates before sign-off.",
    ],
  },
  {
    org: "Bespoke Labs",
    title: "RL Environments Engineer, Expert",
    period: "Apr 2026 — Nov 2026",
    mode: "Contract · Remote",
    summary:
      "Turning environment ideas into validated agentic coding tasks at scale, and keeping them honest as volume grows.",
    roles: [
      {
        title: "Senior Reviewer",
        org: "Agentic Eval & Trajectory Review",
        period: "Aug 2026 — Nov 2026",
        points: [
          "Reviewed complex agentic coding environments for prompt quality, complexity, and up-to-date research/planning context before release.",
          "Audited agent rollouts and trajectory annotations, maintaining a 50-entry reward-hack ledger and a 112-entry verifier-defect ledger to close shortcuts across tasks.",
        ],
      },
      {
        title: "RL Environments Engineer",
        org: "RCA Worlds & Capture Infra",
        period: "Jul 2026 — Aug 2026",
        points: [
          "Built a parallel Docker-in-Docker capture farm solo in 3 days. The whole team adopted it: 50-task batch ~150h → ~4h (≈37×), recovering 19/19 environments without recapture.",
          "Wrote fail-closed delivery-QC gates executing every cited query, git-mirror checks, and leak guards (0 errors / 0 warnings on client validation).",
          "Built root-cause-analysis incident worlds on a 145-service simulated exchange (Redis/Postgres cascades, Kafka/JWT, blockchain incidents) with AND-gated LLM judges calibrated to 0.15–0.40 pass@1.",
          "Joined ~2 working days before deadline, shipped fixes within hours for the 10-task pilot, and delivered 36 of 50 tasks (72%) in the final package.",
        ],
      },
      {
        title: "Pod Lead → Senior Reviewer",
        org: "Task Authoring & Sandbox Hardening",
        period: "Apr 2026 — Jul 2026",
        points: [
          "Authored 100+ tasks across C, Go, Python, Rust, Java, and TypeScript repos; onboarded contributors and cleared review blockers.",
          "Hardened agent sandboxes against reward hacking: lockfile pinning, unprivileged-UID execution, process-tree reaping, git-hook neutralization, and trusted-side wire/DB grading.",
        ],
      },
    ],
  },
  {
    org: "Clarigen AI",
    title: "Director of Technology & Product Lead",
    period: "Feb 2024 — Present",
    mode: "Founding engineer",
    summary:
      "First engineering hire, owning three live AI products end-to-end: architecture, multi-agent systems, cloud infrastructure, and production security under audit timelines.",
    points: [
      "Scaled a compliance-heavy due-diligence platform to 1,000+ concurrent users and cut latency from 200ms to 50ms with caching, async task queues, and a 5-worker Node.js thread pool.",
      "Cut report cost 80% and tokens 93% (1M+ → 75K) with a shared OCR registry and Gemini File API inside a 6-node LangGraph pipeline; built a 96-tool agent workspace with DeepSearchAgent.",
      "Migrated 107 SQL tables, MongoDB stores, containers, and 597 CDN assets from Oracle Cloud to GCP single-handedly.",
      "Hardened to zero-trust: KMS envelope encryption, TPM/PCR7 staff credential hydration, CMEK storage, Syft SBOM + Grype Critical-CVE gating, and 321 real-Postgres integration tests.",
    ],
    links: [
      { label: "KarmicDD", href: "https://karmicdd.clarigenai.com/" },
      { label: "CLAR Workspace", href: "https://clar.clarigenai.com/" },
      { label: "CLAR for Word", href: "https://clarigenai.com/" },
    ],
  },
  {
    org: "Stealth Web3 / Quant",
    title: "Software Engineer",
    period: "Dec 2024 — Jan 2025",
    mode: "Contract",
    summary: "An autonomous market-intelligence engine for on-chain portfolios.",
    points: [
      "Fused on-chain signals, news feeds and 147+ technical indicators into risk-aware automated portfolio decisions.",
      "Owned architecture and system design, trading off requirements directly with the founding team.",
    ],
  },
  {
    org: "Kishvi Studio",
    title: "Software Developer Intern",
    period: "Jun 2024 — Nov 2024",
    mode: "Remote",
    summary: "Real-time backends and secure infrastructure.",
    points: [
      "Built a WebSocket transaction system (+22% efficiency) and a real-time broadcast server.",
      "Built a microservices API gateway (+34% throughput) and an AES-256 encryption portal.",
    ],
  },
  {
    org: "Travel-tech startup (UK)",
    title: "Machine Learning Engineer Intern",
    period: "Aug 2023 — Jan 2024",
    mode: "Remote",
    summary: "LLM itinerary generation with retrieval.",
    points: [
      "Fine-tuned an LLM with RAG and Self-RAG; an internet-connected pipeline added 47% more search context.",
      "Built a token-cost logger that improved cost tracking by 30%.",
    ],
  },
];

export type ProjectCategory = "Production" | "RL & Eval" | "Security" | "Research";

export type Project = {
  name: string;
  kicker: string;
  category: ProjectCategory;
  role: string;
  blurb: string;
  problem: string;
  approach: string[];
  architecture: string[];
  hardest: string;
  outcome: string[];
  /** Short chips for the card; mirrors `outcome`. */
  metrics: string[];
  stack: string[];
  image: string;
  hue: string;
  href?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    name: "KarmicDD",
    kicker: "AI due diligence · Live",
    category: "Production",
    role: "Architect & lead engineer",
    blurb:
      "Investor-grade financial, legal, market and belief due diligence from a raw data room: a 6-node LangGraph pipeline with human approval gates.",
    problem:
      "Each analysis agent OCR'd the same data room on its own and pushed 1M+ tokens of raw text into the prompt. Reports were slow and expensive, and long requests blocked users.",
    approach: [
      "A shared OCR registry keyed by entity and document category: the first caller runs OCR and every other agent awaits the same promise.",
      "Documents go to Gemini through the File API instead of being pasted into the prompt, so a 288-page PDF costs ~75K tokens instead of 1M+.",
      "Heavy work moved to deduplicated async jobs. The API returns 202 with a job ID, and clients poll stages (queued → OCR → upload → analysis).",
      "Postgres/Prisma holds users, payments and audit; MongoDB holds documents, reports and caches. Immutable reports are served cache-first, behind JWT + CSRF on client-isolated storage.",
    ],
    architecture: ["Data-room upload", "Shared OCR registry", "Async job queue", "6-node LangGraph", "Human approval gate", "Report cache"],
    hardest:
      "Four agents racing to OCR the same documents. I fixed it with a per-entity, per-category registry where one run is shared and everyone else awaits it, so each document is read once however many analyses need it.",
    outcome: ["1000+ concurrent users", "200ms → 50ms API latency", "93% fewer tokens, 80% lower API cost"],
    metrics: ["1000+ concurrent users", "200ms → 50ms", "93% fewer tokens"],
    stack: ["TypeScript", "Node.js", "LangGraph", "Gemini File API", "PostgreSQL", "Prisma", "MongoDB"],
    image: "/images/work-karmicdd.webp",
    hue: "150 70% 55%",
    href: "https://karmicdd.clarigenai.com/",
  },
  {
    name: "CLAR AI Workspace",
    kicker: "Agentic workspace · Live",
    category: "Production",
    role: "Architect & lead engineer",
    blurb:
      "A 96-tool agent workspace for research and legal work, with a DeepSearch agent that reasons over up to 3M tokens in a session.",
    problem:
      "Research and document tasks run for minutes across dozens of tools. A chat-style request/response loop drops work when a connection or process dies.",
    approach: [
      "96 tools in 11 categories, orchestrated with LangGraph / LangChain and traced end-to-end in LangSmith.",
      "A DeepSearch agent built to hold up to 3M tokens of context per session for multi-step research.",
      "Results stream over dual-prefix SSE with 3-layer crash recovery, so long runs survive dropped connections.",
      "Approval gates and audit logging around AI actions; document pipelines for PDF, DOCX, XLSX, PPTX and OCR.",
    ],
    architecture: ["User task", "LangGraph router", "96 tools · 11 categories", "DeepSearch agent", "SSE stream + recovery", "Audit log"],
    hardest:
      "Keeping multi-minute agent runs alive all the way to the browser. I layered crash recovery onto the SSE stream so a dropped connection doesn't throw away the run.",
    outcome: ["96 tools in production", "Up to 3M tokens / session", "3-layer stream crash recovery"],
    metrics: ["96 tools", "3M tokens / session", "3-layer crash recovery"],
    stack: ["LangGraph", "LangChain", "LangSmith", "Gemini", "SSE", "GCP"],
    image: "/images/work-clar.webp",
    hue: "265 80% 72%",
    href: "https://clar.clarigenai.com/",
  },
  {
    name: "CLAR for Word",
    kicker: "Office.js add-in · Live",
    category: "Production",
    role: "Product & engineering lead",
    blurb:
      "AI editing inside Microsoft Word for enterprise legal teams: 28 typed document actions, Entra SSO and an auditable change history.",
    problem:
      "Enterprise users won't leave Word, and their IT teams won't allow an AI tool that skips corporate sign-on or edits documents without a record.",
    approach: [
      "An Office.js add-in where the AI emits one of 28 document action types instead of free-form rewrites.",
      "Microsoft Entra SSO, so access follows the customer's existing identity policy.",
      "Translation and grammar pipelines run on Node worker threads, off the request path.",
      "A ChangeTracker records every applied edit for review and audit.",
    ],
    architecture: ["Word task pane", "Entra SSO", "Action router · 28 types", "Worker-thread pipelines", "ChangeTracker", "Apply to document"],
    hardest:
      "Running translation and grammar over long contracts without stalling the API. Moving those jobs onto worker threads keeps the event loop free for every other user.",
    outcome: ["28 document action types", "Enterprise SSO via Entra", "Full audit trail of AI edits"],
    metrics: ["28 action types", "Entra SSO", "Audit trail"],
    stack: ["Office.js", "React", "Node.js", "Worker threads", "Microsoft Entra"],
    image: "/images/work-clar-word.webp",
    hue: "200 85% 62%",
    href: "https://clarigenai.com/",
  },
  {
    name: "Capture Farm",
    kicker: "RL infrastructure",
    category: "RL & Eval",
    role: "Sole engineer · built in 3 days",
    blurb:
      "A parallel Docker-in-Docker capture farm with a time-shift scheduler. It turned a week of serial captures into an afternoon, and the whole team adopted it.",
    problem:
      "Each RL environment's telemetry had to be captured one at a time. A 50-task batch took ~150h, longer than the delivery window.",
    approach: [
      "Isolated Docker-in-Docker slots run captures in parallel, each with its own network and cgroup scope.",
      "A time-shift scheduling algorithm keeps parallel captures delivery-compliant.",
      "A Parquet slot-shift and merge (pyarrow over Loki / Tempo / Mimir) lets several incidents share one stack over disjoint time windows.",
      "Merges fail closed on any window collision, so bad telemetry never ships quietly.",
    ],
    architecture: ["Task batch", "Slot scheduler", "DinD workers", "Time-shift", "Parquet merge", "LGTM stack"],
    hardest:
      "Scaling past a few parallel slots hit Docker address-pool exhaustion, a cgroup-delegation race and slot collisions. I cleared all three to make the farm safe at full width.",
    outcome: ["≈37× faster: 150h → 4h", "10-task batch: 21h → 4h", "Adopted by the whole team"],
    metrics: ["≈37× faster", "150h → 4h", "Team-wide adoption"],
    stack: ["Docker-in-Docker", "cgroups & netns", "Python", "pyarrow / Parquet", "Loki / Tempo / Mimir"],
    image: "/images/work-capture-farm.webp",
    hue: "35 95% 65%",
  },
  {
    name: "Delivery-QC Gates",
    kicker: "Reward-hacking defense",
    category: "RL & Eval",
    role: "Author · top contributor on delivery",
    blurb:
      "Automated gates that hold RL task quality as volume grows. They catch grader loopholes, dead citations and leaks before the client does.",
    problem:
      "With five contributors racing to ship 50 tasks, manual review couldn't reliably catch grader loopholes, citations that didn't resolve, or internal material leaking into a package.",
    approach: [
      "A gate that executes each cited query against the evidence stack instead of trusting the text.",
      "Structural checks: a bare-repo git-mirror check (I25) and a relationship-class enum check (I19).",
      "A build-time guard that blocks internal material from reaching the client package.",
      "Sandbox hardening against reward hacking (lockfile pinning, unprivileged UIDs, process-tree reaping, git-hook neutralization), with graders calibrated to a target pass@1.",
    ],
    architecture: ["Task package", "Schema & enum checks", "Execute cited queries", "Git-mirror check", "Leak guard", "Client validator"],
    hardest:
      "Citations that looked correct but returned nothing. The gate re-runs every cited query and fails the build if the evidence isn't there, which closed a whole class of grader loophole.",
    outcome: ["0 errors / 0 warnings on client validator", "36 of 50 tasks shipped personally (72%)", "19/19 environments salvaged, zero recapture"],
    metrics: ["0 errors / 0 warnings", "72% of delivery", "19/19 salvaged"],
    stack: ["Python", "Git", "Docker", "Graders", "pass@1 calibration"],
    image: "/images/work-qc-gates.webp",
    hue: "0 80% 66%",
  },
  {
    name: "SREGym 2.0",
    kicker: "Open-source benchmark · Live",
    category: "RL & Eval",
    role: "Contributor · 15 merged PRs",
    blurb:
      "Harder Kubernetes distributed-systems failure worlds and Harbor framework migration for evaluating AI SRE agents as frontier models saturate older benchmarks.",
    problem:
      "Frontier coding agents were saturating older SRE tasks and passing complex incidents through unintended shortcuts like replica resets or leaked hints.",
    approach: [
      "Built a multi-region split-brain MySQL failover on Kubernetes (KIND + Calico) with async replication, binlog reconciliation, Orchestrator failback, and live-write grading.",
      "Closed hint and replica-reset shortcuts, dropping frontier model pass@1 from 4/6 to 1/6 across 25+ verifier-hardening PRs.",
      "Contributed 7 merged public upstream PRs (Harbor migration, k3s failure diagnostics, netns readiness markers, rollout and oracle stabilization) plus 8 merged PRs in SREGym's private held-out suite.",
    ],
    architecture: ["Kubernetes KIND", "Calico network", "Split-brain MySQL", "Binlog reconciliation", "Harbor harness", "Live-write oracle"],
    hardest:
      "Separating genuine SRE reasoning from shortcut passes. Moving grading to verify every live write and removing hint leakage dropped pass@1 from 4/6 to 1/6.",
    outcome: ["15 merged PRs (7 public + 8 private)", "4/6 → 1/6 calibrated pass@1", "Harbor migration & oracle hardening"],
    metrics: ["15 merged PRs", "4/6 → 1/6 pass@1", "Harbor migration"],
    stack: ["Kubernetes (KIND)", "Calico", "Harbor", "MySQL", "Python", "Docker"],
    image: "",
    hue: "190 85% 60%",
    repo: "https://github.com/SREGym/SREGym/pulls?q=is%3Apr+author%3ASkizzy-create+is%3Amerged",
  },
  {
    name: "Sentinel",
    kicker: "Cybersecurity · Local-AI Red-Teaming",
    category: "Security",
    role: "Creator & architect",
    blurb:
      "A zero-egress multi-agent red-teaming swarm powered by local AI models for authorized live-system penetration testing and vulnerability remediation.",
    problem:
      "Privacy-sensitive enterprise teams cannot send internal network topologies or exploit traces to third-party LLM APIs, yet still need realistic adversarial testing against multi-step attack chains.",
    approach: [
      "Orchestrated specialized local-AI agents running entirely inside the client boundary with zero external model egress.",
      "Scoped engagements under written authorization so clients opt into full multi-step offensive probing.",
      "Chained discovered vulnerabilities into concrete proof-of-concept paths, demonstrating full admin and database takeover so engineering teams could patch root causes before misuse.",
    ],
    architecture: ["Scoped target", "Local LLM runtime", "Recon & exploit swarm", "Vulnerability chaining", "Takeover trace", "Remediation report"],
    hardest:
      "Getting local open-weight models to coordinate multi-step exploit chains reliably without external APIs, while keeping every action strictly within the authorized target scope.",
    outcome: ["Zero external model egress", "Chained full admin & DB takeover", "Closed critical gaps pre-misuse"],
    metrics: ["Zero API egress", "Multi-agent swarm", "Live remediation"],
    stack: ["Local LLMs", "Python", "Multi-agent systems", "Penetration testing", "Security"],
    image: "",
    hue: "350 85% 64%",
  },
  {
    name: "skizzy-protocol",
    kicker: "Agent oversight · Open source",
    category: "Security",
    role: "Creator · C# & MCP",
    blurb:
      "An in-game JSON-RPC host and stdio MCP control plane letting coding agents inspect and command Kerbal Space Program vessels under human-in-the-loop oversight.",
    problem:
      "Giving autonomous coding agents direct command over live simulated systems without guardrails risks runaway actions and zero accountability.",
    approach: [
      "Built a JSON-RPC host in C# paired with a stdio Model Context Protocol (MCP) server for structured inspection and control.",
      "Added explicit human-in-the-loop permission prompts before executing sensitive commands.",
      "Layered append-only action audit logging and an immediate kill switch alongside SubTrim and upstream CKAN/NetKAN mod ports.",
    ],
    architecture: ["Coding agent", "stdio MCP server", "Permission prompt", "JSON-RPC host", "Audit log + kill switch", "Live vessel state"],
    hardest:
      "Keeping real-time simulation control responsive while enforcing clean human approval boundaries and deterministic audit trails on every agent command.",
    outcome: ["Human-in-the-loop MCP control", "Audit log & kill switch", "Shipped SubTrim on CKAN/NetKAN"],
    metrics: ["MCP control plane", "HITL + kill switch", "CKAN / NetKAN"],
    stack: ["C#", "MCP", "JSON-RPC", "GitHub Actions", "KSP"],
    image: "",
    hue: "280 78% 68%",
    repo: "https://github.com/Skizzy-create/skizzy-protocol",
  },
  {
    name: "Oracle → GCP Migration",
    kicker: "Cloud & security",
    category: "Production",
    role: "Sole engineer",
    blurb:
      "A single-handed move of a live multi-tenant compliance platform from Oracle Cloud to GCP, rebuilt zero-trust from the KMS layer up.",
    problem:
      "A compliance platform with regulated customer data had to leave Oracle Cloud without data loss, and come out with a security posture auditors would accept.",
    approach: [
      "Moved 107 SQL tables to Cloud SQL through versioned schema migrations, along with MongoDB stores, OCI containers to Artifact Registry, and 597 CDN assets to CMEK buckets.",
      "KMS envelope encryption and CMEK-backed storage, with staff credentials hydrated through TPM/PCR7 binding.",
      "Cloud Armor and IAP at the edge; Syft SBOM + Grype vulnerability gating blocking deploys on Critical CVEs.",
      "321 real-Postgres integration tests across the encrypted PostgreSQL 17 architecture (61 migrations, 7 isolated schemas, append-only audit store).",
    ],
    architecture: ["Oracle Cloud", "Schema migrations", "Cloud SQL + CMEK GCS", "KMS envelope encryption", "SBOM / Grype gate", "Cloud Armor + IAP"],
    hardest:
      "Proving the migrated system behaved like the old one. 321 integration tests ran against real Postgres instead of mocks, so schema drift showed up before cutover.",
    outcome: ["107 tables + 597 CDN assets migrated", "Zero-trust: KMS + CMEK + TPM/PCR7", "321 real-Postgres integration tests"],
    metrics: ["107 tables", "597 CDN assets", "321 Postgres tests"],
    stack: ["GCP", "Cloud SQL", "Cloud KMS", "Cloud Armor", "IAP", "Syft / Grype"],
    image: "/images/work-gcp.webp",
    hue: "175 70% 50%",
  },
  {
    name: "Dense-LSTM Spacecraft Estimator",
    kicker: "Research · ML",
    category: "Research",
    role: "Researcher",
    blurb:
      "A lightweight Dense-LSTM hybrid for real-time, GPS-denied spacecraft position estimation, trained on Kerbal Space Program telemetry.",
    problem:
      "Without GPS, a spacecraft has to estimate its position from its own telemetry, in real time, on limited onboard compute.",
    approach: [
      "LSTM layers model the time-series dynamics of flight telemetry.",
      "Dense layers regress position, keeping the model small enough for real-time inference.",
      "Trained and evaluated on Kerbal Space Program telemetry as a reproducible flight simulator.",
    ],
    architecture: ["KSP telemetry", "Sequence windows", "LSTM layers", "Dense head", "Position estimate"],
    hardest:
      "Holding accuracy while cutting compute. A shallow hybrid replaced a deep recurrent stack, so it stays light enough for real time.",
    outcome: ["99.6% accuracy", "−92% compute time"],
    metrics: ["99.6% accuracy", "−92% compute time"],
    stack: ["TensorFlow", "LSTM", "Python", "CUDA"],
    image: "/images/work-spacecraft.webp",
    hue: "220 80% 66%",
    repo: "https://github.com/Skizzy-create/Lightweight-Dense-LSTM-Hybrid-Architecture-for-Real-Time-GPS-Denied-Spacecraft-Position-Estimation",
  },
];

export const ecosystem = [
  {
    name: "RL Training & Safety Evals",
    blurb: "Writing agentic tasks hard enough to matter, and graders strict enough that they can't be gamed.",
    items: ["RL environments", "Deterministic verifiers", "LLM-as-a-Judge", "Reward-hacking defense", "Trajectory review", "pass@1 calibration", "Terminal-Bench 4", "Harbor", "SREGym"],
    image: "/images/eco-rl.webp",
    proof: "0/8 to 2/8 frontier calibration, 50 reward-hack & 112 verifier-defect ledgers, and QC gates with 0 client validator errors.",
  },
  {
    name: "Security & Cloud Infra",
    blurb: "Isolated, parallel, zero-trust execution for untrusted agent sandboxes and regulated production alike.",
    items: ["Agent sandboxing", "Red-teaming", "Docker-in-Docker", "Kubernetes (KIND / Calico)", "cgroups & netns", "Grafana LGTM", "Parquet / pyarrow", "GCP & AWS", "KMS / TPM / Syft / Grype"],
    image: "/images/eco-infra.webp",
    proof: "Solo capture farm cut 50-task batches from ~150h to ~4h; solo Oracle → GCP migration moved 107 tables with zero-trust controls.",
  },
  {
    name: "Applied AI & Agents",
    blurb: "Multi-agent systems with human gates, audit logs, local LLM runs, and a token budget.",
    items: ["LangGraph", "LangChain", "LangSmith", "Gemini", "Local LLMs", "MCP", "Multi-agent systems", "RAG / Self-RAG", "OCR / document AI"],
    image: "/images/eco-ai.webp",
    proof: "6-node LangGraph DD pipeline went from 1M+ to 75K tokens per report; 96-tool workspace in production; Sentinel local red-team swarm.",
  },
  {
    name: "Backend & Data",
    blurb: "Async-first TypeScript, Python, and C# services on the right store for each job.",
    items: ["Python", "TypeScript", "Node.js", "C#", "PostgreSQL", "Prisma", "MongoDB", "Redis", "Kafka", "SSE & WebSockets"],
    image: "/images/eco-backend.webp",
    proof: "Caching, async queues, and a 5-worker thread pool scaled production to 1,000+ concurrent users at 50ms latency.",
  },
];

export const publications = [
  {
    venue: "IEEE ICAECT 2026",
    date: "Jan 2026",
    title: "Algorithmic Chain Encryption (ACE): Enhancing Cryptographic Security through Dynamic Sequential Multi-Algorithm Application",
    authors: "K. Aslia, N. Kaur, R. Kumar",
    href: "https://doi.org/10.1109/icaect68478.2026.11425894",
  },
  {
    venue: "ITIDS'2024 Proceedings · UUST",
    date: "Apr 2025",
    title: "Understanding the Potential of Open and Closed-Source AI Models: A Comparative Study on Model Development and Distribution",
    authors: "B. Kaur, K. Aslia, N. Samal · Vol. 2, Ed. 2, pp. 31–37",
    href: "https://uust.ru/media/documents/digital-publications/2025/038.pdf#page=46",
  },
];

export const honors = [
  { place: "2nd", title: "TON Gurugram Bootcamp", note: "Led the team · 1,500 USDT prize" },
  { place: "AIR 5", title: "IDEATHON 2023", note: "Out of 500+ teams nationwide" },
  { place: "Top 6", title: "Smart India Hackathon", note: "Team lead" },
];

export const education = {
  school: "Chandigarh University",
  degree: "B.E. CSE (Hons. Big Data Analytics)",
  period: "2022 — 2026",
  grade: "CGPA 7.98 / 10",
};
