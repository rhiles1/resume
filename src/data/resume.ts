// ───────────────────────────────────────────────────────────────────────────
// All résumé content lives here. Edit this file to update the site.
// Items wrapped in 〔brackets〕 are optional metrics you can fill in later.
// ───────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Rob Hiles",
  handle: "rhiles1",
  title: "Backend Engineer",
  location: "Towson, MD",
  email: "roberthiles19@gmail.com",
  github: "https://github.com/rhiles1",
  linkedin: "https://www.linkedin.com/in/rob-hiles", // TODO: confirm LinkedIn URL
  resumePdf: "/Rob-Hiles-Resume.pdf",
  tagline: "I build distributed services & APIs that other teams bet their uptime on.",
  summary:
    "Backend engineer with 4+ years designing, building, and operating distributed services and APIs across cloud infrastructure. Depth in integration-heavy systems where data integrity and reliability are non-negotiable, built in a regulated, high-stakes environment. Strengths in API design (REST/gRPC), Redis-backed performance optimization, load & performance testing, and CI/CD on cloud infra. I own services end-to-end and ship quickly without breaking what other teams depend on.",
};

export type SkillGroup = { label: string; icon: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    icon: "code",
    items: ["Python", "C# / .NET", "TypeScript", "JavaScript", "Node.js", "Express"],
  },
  {
    label: "Data & Caching",
    icon: "database",
    items: ["PostgreSQL", "SQL Server", "Azure SQL", "Redis", "MongoDB", "Cosmos DB"],
  },
  {
    label: "APIs & Services",
    icon: "plug",
    items: ["REST", "gRPC", "SOAP / WSDL", "SignalR", "Distributed service integration"],
  },
  {
    label: "Cloud & Infra",
    icon: "cloud",
    items: ["Azure", "Terraform (IaC)", "Azure DevOps CI/CD", "YAML pipelines", "Git"],
  },
  {
    label: "Testing & Performance",
    icon: "gauge",
    items: ["Locust", "Apache JMeter", "xUnit / nUnit / MsTest", "Selenium"],
  },
];

export type Job = {
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  bullets: string[];
};

export const experience: Job[] = [
  {
    role: "Software Engineer",
    company: "CRISP Health",
    location: "Columbia, MD",
    period: "Jul 2022 – Present",
    current: true,
    bullets: [
      "Design, build, and operate backend services in C#/.NET (REST and gRPC) integrating external systems and partner organizations across a statewide healthcare data exchange.",
      "Reduced recurring production incidents and resolved security vulnerabilities across core systems, raising reliability for services other teams depend on.",
      "Led the end-to-end migration of two production applications from an external vendor to internal ownership with no data loss.",
      "Cut hot-path read latency by introducing Redis caching on heavily-hit endpoints.",
      "Mentored interns on backend standards, code review, and incident response.",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "CRISP Health",
    location: "Columbia, MD",
    period: "Jul 2021 – Jul 2022",
    bullets: [
      "Built scalable REST, SOAP, and gRPC APIs in C#/.NET on Azure, supporting data exchange across distributed services.",
      "Authored Terraform IaC and YAML CI/CD pipelines in Azure DevOps, cutting deployment setup time and enabling consistent, repeatable releases.",
    ],
  },
  {
    role: "Quality Assurance Engineer Intern",
    company: "CRISP Health",
    location: "Columbia, MD",
    period: "May 2020 – Jul 2021",
    bullets: [
      "Built API and load-test automation in Python (Locust) and JMeter, simulating concurrent users to surface performance bottlenecks before release.",
      "Integrated automated API test suites (xUnit, nUnit, MsTest) into Azure DevOps CI/CD, catching regressions pre-production.",
      "Validated data integrity and compliance against HIPAA, HL7/FHIR, and IHE International standards.",
    ],
  },
];

export const education = {
  degree: "B.S. Computer Science",
  school: "University of Maryland, Baltimore County",
  short: "UMBC",
  period: "2019 – 2022",
  notes: [
    "Coursework: Data Structures & Algorithms, Operating Systems, Computer Architecture, Databases, Machine Learning, Software Engineering, Computer Security.",
  ],
};

export type Project = {
  name: string;
  tag: string;
  blurb: string;
  description: string;
  stack: string[];
  highlights: string[];
  repo: string;
  emoji: string;
  accent: string;
};

export const projects: Project[] = [
  {
    name: "AutoCoder",
    tag: "BruhConductor · .NET 8 CLI",
    blurb: "An autonomous coding-agent orchestrator.",
    description:
      "A .NET 8 console tool (`bruhc`) that drives an AI coding agent through multi-phase plan directories — running an implement → review → fix loop, gating every step on a real build, and shipping as a global dotnet tool.",
    stack: ["C#", ".NET 8", "CLI", "xUnit", "Process orchestration"],
    highlights: [
      "Implement → review → fix loop until the verdict is CLEAN",
      "Red-build gate halts the loop before a reviewer ever sees broken code",
      "Packaged & distributed as a global `dotnet tool`",
      "Multi-project solution with a real test suite",
    ],
    repo: "https://github.com/rhiles1/AutoCoder",
    emoji: "🤖",
    accent: "#1d4aff",
  },
  {
    name: "AutoReviewer",
    tag: ".NET · AI PR review",
    blurb: "AI pull-request reviewer that posts inline comments.",
    description:
      "A C# CLI that pulls PR context via the GitHub CLI, runs an AI model over the diff, and posts structured inline review comments back to the pull request.",
    stack: ["C#", ".NET", "GitHub API", "Copilot CLI"],
    highlights: [
      "Clean service architecture (Cli / Git / GitHub / Review layers)",
      "Prerequisite validation + IAiReviewService abstraction",
      "Posts severity-tagged inline review comments",
      "Extensible toward Jira / Azure DevOps work items",
    ],
    repo: "https://github.com/rhiles1/AutoReviewer",
    emoji: "🔍",
    accent: "#f54e00",
  },
  {
    name: "bookrot",
    tag: "Native iOS · Swift",
    blurb: "Screen-time app that pays you in minutes for reading.",
    description:
      "A native iOS app built on Apple's FamilyControls + DeviceActivityMonitor + ShieldAction frameworks with three coordinated app extensions and App-Group IPC. A tested Swift package (BookrotKit) holds the ledger & earn economy.",
    stack: ["Swift", "SwiftUI", "FamilyControls", "SPM", "App Extensions"],
    highlights: [
      "Three coordinated app extensions (Monitor, Shield, ShieldAction)",
      "App-Group cross-process IPC between app & extensions",
      "Local SPM core (BookrotKit) with a real unit-test suite",
      "Earn-minutes ledger with deterministic, injectable clock",
    ],
    repo: "https://github.com/rhiles1/bookrot",
    emoji: "📚",
    accent: "#9b51e0",
  },
  {
    name: "stacks",
    tag: "iOS Game · SceneKit",
    blurb: "A 3D block-stacking arcade game.",
    description:
      "A polished SwiftUI + SceneKit 3D block-stacking game — shipped end to end with an App Store listing, privacy policy, icon-generation tooling, and a marketing site.",
    stack: ["Swift", "SwiftUI", "SceneKit", "Game loop", "Audio"],
    highlights: [
      "Real-time 3D rendering & physics-feel with SceneKit",
      "Custom audio manager & haptics",
      "Complete App Store launch package",
      "Self-contained icon-gen tooling",
    ],
    repo: "https://github.com/rhiles1/stacks",
    emoji: "🧱",
    accent: "#f9bd2b",
  },
];

export const facts = [
  "4+ years shipping backend services in a regulated, high-stakes domain",
  "Healthcare data exchange at statewide scale",
  "Owns services end-to-end: design → build → operate",
  "Loves CLIs, AI dev-tooling, and native iOS on the side",
];
