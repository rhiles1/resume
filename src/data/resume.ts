// ───────────────────────────────────────────────────────────────────────────
// All résumé content lives here. Edit this file to update the site.
// Items wrapped in 〔brackets〕 are optional metrics you can fill in later.
// ───────────────────────────────────────────────────────────────────────────

export const profile = {
  name: "Rob Hiles",
  handle: "rhiles1",
  title: "Fullstack Engineer",
  location: "Towson, MD",
  email: "roberthiles19@gmail.com",
  github: "https://github.com/rhiles1",
  linkedin: "https://www.linkedin.com/in/rob-hiles-b46291427/",
  resumePdf: "/Rob-Hiles-Resume.pdf",
  tagline: "I build web apps, from the screens people use to the APIs that keep them running.",
  summary:
    "I’m Rob Hiles, a fullstack engineer based in Towson, Maryland. I build and maintain file transfer systems for the CFTC. At CRISP Health, I connected public health agencies to a statewide health information exchange and modernized the web interfaces people used to share data.",
};

export type SkillGroup = { label: string; icon: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    icon: "code",
    items: ["C# / .NET", "Java", "TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    label: "Web Interfaces",
    icon: "sliders",
    items: ["Angular", "Blazor", "Razor", "React", "jQuery"],
  },
  {
    label: "Data & Caching",
    icon: "database",
    items: ["PostgreSQL", "SQL Server", "Azure SQL", "Redis", "MongoDB", "Cosmos DB"],
  },
  {
    label: "APIs & Services",
    icon: "plug",
    items: ["REST", "gRPC", "SOAP / WSDL", "SignalR", "Spring Boot", "Node.js", "Express", "HL7 / FHIR"],
  },
  {
    label: "Cloud & Infra",
    icon: "cloud",
    items: ["Azure", "AWS", "Docker", "Terraform", "Azure DevOps", "GitHub Actions", "Git"],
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
    role: "Azure Cloud Native .NET Developer (Contractor)",
    company: "CFTC",
    location: "Washington, DC",
    period: "Oct 2026 – Present",
    current: true,
    bullets: [
      "Maintain file transfer systems across admin portals, Azure Functions, and IIS-hosted file management services.",
      "Support WCF and CoreWCF services and clients across .NET Framework and .NET Core in a FedRAMP environment.",
    ],
  },
  {
    role: "Software Engineer",
    company: "CRISP Health",
    location: "Columbia, MD",
    period: "Jul 2021 – Oct 2026",
    bullets: [
      "Led immunization system integrations for Maryland, West Virginia, Kentucky, and Rhode Island.",
      "Built responsive interfaces with Angular, Blazor, Razor, and SignalR and developed REST, SOAP, and gRPC APIs in C#.",
      "Improved referral data exchange between the health information exchange, community organizations, and external partners.",
      "Mentored junior engineers and supported automated deployments using Terraform and Azure DevOps.",
    ],
  },
  {
    role: "Quality Assurance Engineer",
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
  live?: string;
  planned?: boolean;
  emoji: string;
  accent: string;
};

export const projects: Project[] = [
  {
    name: "Chat",
    tag: "Angular · Spring Boot",
    blurb: "Switch between GPT, Claude, and Gemini in one chat interface.",
    description:
      "Chatport streams responses as they arrive. Try the built-in demo without a key, or connect your own provider key to use a live model.",
    stack: ["Angular", "TypeScript", "Java", "Spring Boot", "PostgreSQL", "Redis", "AWS"],
    highlights: [
      "Search models by name or filter by provider.",
      "Stop a response, retry a prompt, or export a conversation.",
      "Keep guest chats in the browser or sign in to sync history across devices.",
    ],
    repo: "https://github.com/rhiles1/chat-port",
    live: "https://chat.robhiles.com/",
    emoji: "💬",
    accent: "#1d4aff",
  },
  {
    name: "Poker",
    tag: "Blazor · SignalR",
    blurb: "Vote on story points privately and reveal estimates together.",
    description:
      "Pokerport is a real-time planning poker app for agile teams. Pick a deck, share a room link, and compare estimates without creating an account.",
    stack: ["C#", ".NET 10", "Blazor WebAssembly", "SignalR", "Docker", "AWS"],
    highlights: [
      "Choose Fibonacci, T-shirt sizes, a linear scale, powers of two, or a custom deck.",
      "Join as a voter or watch as an observer.",
      "Reveal the vote distribution and start a fresh round in the same room.",
    ],
    repo: "https://github.com/rhiles1/poker-port",
    live: "https://poker.robhiles.com/",
    emoji: "🃏",
    accent: "#ae3b08",
  },
  {
    name: "Security",
    tag: "Java · In progress",
    blurb: "A desktop tool for reviewing web security tests in plain English.",
    description:
      "Securityport is in development. The first release will compare saved browser recordings, explain changes in security settings, and help developers write regression tests.",
    stack: ["Java", "JavaFX", "SQLite", "JUnit"],
    highlights: [
      "Import browser recordings and remove sensitive values before analysis.",
      "Use plain English to compare cookie settings and response headers across builds.",
      "Trace findings to the recorded evidence and export a review report.",
    ],
    repo: "https://github.com/rhiles1/security-port",
    planned: true,
    emoji: "🛡️",
    accent: "#137646",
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
    repo: "https://github.com/rhiles1/bookrot-ios",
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
    repo: "https://github.com/rhiles1/stacks-ios",
    emoji: "🧱",
    accent: "#f9bd2b",
  },
];

export const facts = [
  "I work with C#, Java, TypeScript, and SQL.",
  "I build interfaces with Angular, Blazor, and React.",
  "I deploy services on Azure and AWS.",
  "I also make iOS apps and games in Swift.",
];
