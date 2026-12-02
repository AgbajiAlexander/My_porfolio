export interface Project {
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
  badge: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  type: "Full-Time / Talent" | "Freelance" | "Volunteer";
  bullets: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  category: "AI & ML" | "Data Science" | "Prompt Engineering";
}

export interface StackCategory {
  id: "ai" | "frontend" | "backend" | "infra";
  label: string;
  summary: string;
  items: { name: string; detail: string }[];
}

export const PROFILE = {
  name: "Alexander Agbaji",
  initials: "AA",
  title: "AI/ML & Software Developer",
  headline:
    "Architecting LLM-powered systems & full-stack applications in Python, TypeScript, and Go.",
  location: "Abuja, Nigeria",
  availability: "Available for AI Engineering & Full-Stack Roles",
  summary:
    "Software developer building and deploying production LLM-powered applications in Python, TypeScript, and Go. Delivered 4+ projects since February 2026—including an AI-Powered Lesson Planner and an interactive Career Planner platform. Trained in AI/ML through NITDA's 3MTT programme, mentoring learners at WesOnline, and currently a Tech Talent at Learn2Earn / Talent Nation.",
  email: "alexanderogah@gmail.com",
  phone: "+234 916 041 9974",
  phoneRaw: "09160419974",
  github: "https://github.com/AgbajiAlexander",
  linkedin: "https://linkedin.com/in/agbaji-alexander-253b777a",
  resumePath: "/Alexander_Agbaji_Resume_2026.pdf",
  headshotPath: "/headshot.jpg",
  languages: ["English", "Hausa", "Yoruba", "Idoma"],
};

export const METRICS = [
  { value: "4+", label: "Projects Delivered", sub: "Since Feb 2026" },
  { value: "3", label: "Core Languages", sub: "Python • TS • Go" },
  { value: "6", label: "Learners Mentored", sub: "WesOnline Facilitator" },
  { value: "5", label: "Certifications", sub: "MIT • NITDA • IHS" },
];

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "ai",
    label: "AI & LLM Engineering",
    summary:
      "Multi-provider AI orchestration, server-side gateways, and Socratic heuristic engines.",
    items: [
      {
        name: "Multi-Provider AI Routing",
        detail:
          "Unified /api/mentor/chat gateway supporting Google Gemini, OpenAI, and local Socratic heuristics",
      },
      {
        name: "Server-Side AI Gateway",
        detail: "Secure Gemini API orchestration & prompt engineering pipelines",
      },
      {
        name: "Machine & Deep Learning",
        detail: "LLM development, deployment, and applied ML workflows in Python",
      },
      {
        name: "Data Science Stack",
        detail: "NumPy, Pandas, Matplotlib, and Seaborn for analysis & modeling",
      },
    ],
  },
  {
    id: "frontend",
    label: "Frontend & Interactive UI",
    summary:
      "Type-safe, responsive interfaces with isolated in-browser code execution.",
    items: [
      {
        name: "Next.js 15 & React",
        detail: "App Router, Server & Client Components for fast, SEO-ready apps",
      },
      {
        name: "TypeScript 5 & Tailwind CSS 3",
        detail: "Strict end-to-end type safety with utility-first design systems",
      },
      {
        name: "Execution Sandbox",
        detail:
          "Isolated browser runtime with custom console.log interceptor & test assertion runner",
      },
      {
        name: "Lucide React & Canvas Confetti",
        detail: "Crisp iconography and celebratory micro-interactions for learners",
      },
    ],
  },
  {
    id: "backend",
    label: "Backend & Databases",
    summary:
      "High-uptime modular monoliths, REST APIs, and relational persistence.",
    items: [
      {
        name: "Go (Golang)",
        detail: "Modular monolith architecture & high-uptime REST API services",
      },
      {
        name: "PostgreSQL",
        detail: "Managed relational database design, indexing, and data integrity",
      },
      {
        name: "Python Services",
        detail: "AI-powered backend APIs for curriculum and assessment generation",
      },
    ],
  },
  {
    id: "infra",
    label: "Infrastructure & DevOps",
    summary:
      "Automated delivery pipelines, containerization, and isolated worker runtimes.",
    items: [
      {
        name: "Docker & CI/CD",
        detail: "Reproducible containers and automated GitHub workflows",
      },
      {
        name: "Vercel & Managed Cloud",
        detail: "Edge frontend hosting paired with managed backend & PostgreSQL",
      },
      {
        name: "Isolated Sandbox Workers",
        detail: "Dedicated execution workers for safe learner code evaluation",
      },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    title: "AI-Powered Lesson Planner",
    subtitle: "Intelligent Curriculum & Assessment Generator",
    badge: "EdTech • AI Backend",
    description:
      "An AI-driven platform built for educators to automatically generate curriculum-aligned lesson plans, structured assessments, teaching aids, and pedagogical critique suggestions.",
    highlights: [
      "Automates end-to-end lesson structuring aligned with curriculum standards",
      "Generates tailored assessments, classroom teaching aids, and actionable critiques",
      "Built with Python & TypeScript for fast, reliable educator workflows",
    ],
    tags: ["Python", "TypeScript", "LLM Backend", "Prompt Engineering"],
    githubUrl: "https://github.com/AgbajiAlexander/AI_Powered_Lesson_Planner",
    featured: true,
  },
  {
    title: "Career Planner App",
    subtitle: "From Zero Coding Knowledge to AI-Native Full-Stack Proficiency",
    badge: "AI Mentor • Sandbox",
    description:
      "An interactive learning and career acceleration platform that guides aspiring developers from zero coding experience to AI-native full-stack engineering through guided coding and Socratic AI mentorship.",
    highlights: [
      "Multi-provider /api/mentor/chat route (Google Gemini, OpenAI & local Socratic engine)",
      "Isolated browser execution sandbox with custom console.log interceptor & test assertions",
      "Built on Next.js 15 App Router, TypeScript 5, Tailwind CSS 3 & Canvas Confetti",
    ],
    tags: ["Next.js 15", "TypeScript 5", "Tailwind CSS", "Gemini / OpenAI", "Sandbox"],
    githubUrl: "https://github.com/AgbajiAlexander/Career_Planner_App",
    featured: true,
  },
  {
    title: "School Management System API",
    subtitle: "Modular Monolith Backend Service",
    badge: "Go • PostgreSQL",
    description:
      "A production-grade REST API backend service engineered in Go using a modular monolith architecture to manage school operations with consistently high uptime.",
    highlights: [
      "Clean modular monolith boundaries for maintainable domain logic",
      "Backed by managed PostgreSQL for reliable transactional data storage",
      "Designed for high availability and straightforward horizontal scaling",
    ],
    tags: ["Go", "Modular Monolith", "REST API", "PostgreSQL", "Docker"],
    featured: false,
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Tech Talent",
    organization: "Learn2Earn / Talent Nation",
    period: "Current",
    type: "Full-Time / Talent",
    bullets: [
      "Selected as Tech Talent building and shipping modern AI-enabled software solutions.",
      "Applying full-stack TypeScript, Python, and Go engineering practices to real-world deliverables.",
    ],
  },
  {
    role: "Freelance Software & AI Developer",
    organization: "Independent Consulting",
    period: "Nov 2025 – Present",
    type: "Freelance",
    bullets: [
      "Built and deployed AI-powered applications in Python and TypeScript for teachers and aspiring AI engineers, taking learners from zero to full-stack proficiency.",
      "Developed a high-uptime Go backend service handling a School Management System.",
      "Delivered 4+ production projects since February 2026 including the AI-Powered Lesson Planner.",
    ],
  },
  {
    role: "Mentor & Facilitator",
    organization: "WesOnline",
    period: "Volunteer",
    type: "Volunteer",
    bullets: [
      "Mentored and facilitated 6 learners through foundational software engineering and AI-assisted development workflows.",
      "Guided code reviews, debugging sessions, and project-based learning milestones.",
    ],
  },
];

export const EDUCATION = {
  degree: "B.Sc. in Mathematics",
  institution: "Ahmadu Bello University, Zaria",
  year: "2012",
  note: "Strong analytical & quantitative foundation powering modern ML & algorithmic engineering.",
};

export const CERTIFICATIONS: Certification[] = [
  {
    title: "Universal AI",
    issuer: "MIT",
    date: "May 2026",
    category: "AI & ML",
  },
  {
    title: "AI / Machine Learning",
    issuer: "3MTT / NITDA",
    date: "Dec 2025",
    category: "AI & ML",
  },
  {
    title: "AI School Certificate (Phase 1 of 2)",
    issuer: "African Technology Forum (ATF AI Challenge)",
    date: "2025",
    category: "AI & ML",
  },
  {
    title: "Data Science",
    issuer: "IHS",
    date: "Dec 2024",
    category: "Data Science",
  },
  {
    title: "Generative AI and Prompt Engineering",
    issuer: "LinkedIn Learning",
    date: "2024",
    category: "Prompt Engineering",
  },
];
