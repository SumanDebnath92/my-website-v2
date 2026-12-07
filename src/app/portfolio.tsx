"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Hand,
  LoaderCircle,
  Bot,
  ChevronDown,
  Cloud,
  Code,
  Gauge,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Plane,
  UserRound,
  FolderKanban,
  BriefcaseBusiness,
  Mouse,
  Phone,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  VideoOff,
  Crosshair,
  Gamepad2,
  MousePointer2,
  X,
  Send,
  CircleCheck,
  CircleAlert,
} from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type SVGProps,
} from "react";

/* ════════════════════════════════════════════════════════════════════════════
 * Content — sourced from Suman Debnath's resume
 * ════════════════════════════════════════════════════════════════════════════ */

const PROFILE = {
  name: "Suman Debnath",
  firstName: "Suman",
  lastName: "Debnath",
  title: "Senior Frontend Engineer",
  specialty: "React.js & Next.js Specialist · Full Stack (Node.js)",
  bio: "I turn complex product ideas into fast, scalable React applications. I built and owned a React Flow workflow automation builder used by 155+ customer organizations running 1,200+ live workflows. I ship production code in React.js, Next.js (SSR, SSG, ISR) and TypeScript, lead teams through reviews and mentoring, and use AI-assisted development (Claude Code + Figma MCP) to deliver 65 to 70% faster. I also deliver full stack features with Node.js, Express and MongoDB.",
  totalYears: "12+",
  /** Career phases in order — the bar widths follow the years, so the total reads as a journey, not 12 years of one thing. */
  path: [
    { label: "Web Designer & HTML", years: 1 },
    { label: "Frontend (JS, jQuery)", years: 2 },
    { label: "React.js & Next.js", years: 6 },
    { label: "Full Stack (Node.js)", years: 3 },
  ],
  location: "Kolkata, West Bengal, India",
  relocation: "Open to relocate: on-site anywhere in India · Hybrid · Remote",
};

const CONTACT = {
  email: "suman.debnath.web@gmail.com",
  phone: "+91 98049 67495",
  phoneHref: "tel:+919804967495",
  linkedin: "https://www.linkedin.com/in/suman--debnath",
  linkedinLabel: "linkedin.com/in/suman--debnath",
  github: "https://github.com/SumanDebnath92",
  githubLabel: "github.com/SumanDebnath92",
};

const STATS = [
  { value: "155+", label: "Customer orgs on my React Flow builder" },
  { value: "1,200+", label: "Live automation workflows" },
  { value: "65–70%", label: "Faster delivery with Claude Code + Figma MCP" },
  { value: "60–70%", label: "Fewer redundant API calls" },
  { value: "6", label: "Engineers led across 12–14 live products" },
  { value: "1,000+", label: "Concurrent users on the platform" },
];

const EXPERTISE = [
  { name: "React.js", level: "Expert", pct: 96 },
  { name: "JavaScript (ES6+)", level: "Expert", pct: 95 },
  { name: "HTML5 / CSS3", level: "Expert", pct: 95 },
  { name: "React Flow", level: "Expert", pct: 94 },
  { name: "Next.js (App Router)", level: "Advanced", pct: 86 },
  { name: "TypeScript", level: "Advanced", pct: 84 },
  { name: "Node.js", level: "Intermediate", pct: 70 },
  { name: "Express.js", level: "Intermediate", pct: 70 },
];

type StackGroup = {
  title: string;
  icon: typeof Layers;
  groups: { label: string; items: string[] }[];
  className?: string;
};

/** Order matters: index = orbit ring in the right-side constellation. */
const STACK: StackGroup[] = [
  {
    title: "Frontend",
    icon: Layers,
    className: "sm:col-span-2",
    groups: [
      {
        label: "State & Data",
        items: ["Redux Toolkit", "Zustand", "TanStack Query", "Context API", "Axios", "REST APIs", "Zod"],
      },
      {
        label: "UI & Styling",
        items: ["Tailwind CSS", "SCSS", "CSS Modules", "Responsive / Mobile First", "Figma to Code", "Design Systems", "Storybook", "WCAG 2.1 / ARIA"],
      },
    ],
  },
  {
    title: "Full Stack & Cloud",
    icon: Cloud,
    groups: [
      {
        label: "Backend & Database",
        items: ["Node.js", "Express.js", "MongoDB", "Mongoose", "RESTful APIs", "JWT Auth", "Middleware", "MVC", "Rate Limiting"],
      },
      {
        label: "DevOps & Cloud",
        items: ["Docker", "AWS EC2", "Vercel", "Railway", "GitHub Actions CI/CD", "Postman"],
      },
    ],
  },
  {
    title: "AI-Assisted Dev",
    icon: Bot,
    groups: [
      {
        label: "Ship faster",
        items: ["Claude Code", "Figma MCP", "GitHub Copilot", "OpenAI Codex", "Prompt Engineering", "Spec Driven Dev"],
      },
    ],
  },
  {
    title: "Engineering Quality",
    icon: Gauge,
    className: "sm:col-span-2",
    groups: [
      { label: "Performance", items: ["Code Splitting", "Lazy Loading", "Virtualization", "Memoization", "Debounce / Throttle"] },
      { label: "Testing", items: ["Jest", "React Testing Library"] },
      { label: "Architecture & Tooling", items: ["Component Libraries", "Vite", "Webpack", "Git", "Agile / Scrum", "JIRA"] },
    ],
  },
];

const STRENGTHS = [
  { title: "Performance first", text: "Fast, lean UIs on data-heavy pages" },
  { title: "AI-accelerated delivery", text: "Claude Code + Figma MCP, 65–70% faster" },
  { title: "Team leadership", text: "Reviews, standards and mentoring" },
  { title: "Complex UI at scale", text: "Flow, IVR and node builders for 1,000+ users" },
];

/*
 * One site, three framings. Each resume links to its own address, so a recruiter lands on the version that matches
 * the role they are hiring for — same facts, different emphasis:
 *   /          balanced: full stack first, with senior frontend depth (Google, LinkedIn, GitHub)
 *   /frontend  "Senior Frontend Engineer" resume — React.js & Next.js depth first
 *   /fullstack "Full Stack Developer" resume — UI-to-database delivery first
 */
export type Variant = "default" | "frontend" | "fullstack";

type VariantContent = {
  title: string;
  specialty: string;
  bio: string;
  stats: { value: string; label: string }[];
  expertise: { name: string; level: string; pct: number }[];
  strengths: { title: string; text: string }[];
};

const STAT_FULL_STACK = { value: "3+ yrs", label: "Full stack delivery: UI, APIs, DB, deploy" };
const STRENGTH_END_TO_END = { title: "End-to-end ownership", text: "UI, REST APIs, MongoDB and deployment" };

const VARIANTS: Record<Variant, VariantContent> = {
  default: {
    title: "Full Stack Developer",
    specialty: "Senior Frontend Engineer · React.js · Next.js · Node.js",
    bio: "I'm a Full Stack Developer with a senior frontend core: 12+ years building for the web, 6+ years in React.js & Next.js, and 3+ years delivering end to end with Node.js, Express.js and MongoDB. I built and owned a React Flow workflow automation builder used by 155+ customer organizations running 1,200+ live workflows, lead teams through reviews and mentoring, and use AI-assisted development (Claude Code + Figma MCP) to deliver 65 to 70% faster.",
    stats: [STATS[0], STATS[1], STATS[2], STATS[3], STATS[4], STAT_FULL_STACK],
    expertise: [
      { name: "React.js", level: "Expert", pct: 96 },
      { name: "JavaScript (ES6+)", level: "Expert", pct: 95 },
      { name: "Next.js (App Router)", level: "Advanced", pct: 86 },
      { name: "TypeScript", level: "Advanced", pct: 84 },
      { name: "React Flow", level: "Expert", pct: 94 },
      { name: "HTML5 / CSS3", level: "Expert", pct: 95 },
      { name: "Node.js", level: "Proficient", pct: 78 },
      { name: "Express.js · MongoDB", level: "Proficient", pct: 76 },
    ],
    strengths: [STRENGTHS[0], STRENGTH_END_TO_END, STRENGTHS[1], STRENGTHS[2]],
  },
  frontend: {
    title: "Senior Frontend Engineer",
    specialty: "React.js & Next.js Specialist · Full Stack (Node.js)",
    bio: PROFILE.bio,
    stats: STATS,
    expertise: EXPERTISE,
    strengths: STRENGTHS,
  },
  fullstack: {
    title: "Full Stack Developer",
    specialty: "React.js · Next.js · Node.js · MongoDB",
    bio: "I'm a Full Stack Developer with 3+ years of end to end delivery on React.js, Next.js, Node.js, Express.js and MongoDB, backed by 12+ years of frontend engineering. I build features from UI to database: responsive interfaces, RESTful APIs, JWT authentication, CRUD modules and deployment on Vercel, Railway and Docker. I built and owned a React Flow workflow automation builder used by 155+ organizations, led a 6-engineer team, and ship 65 to 70% faster with Claude Code + Figma MCP.",
    stats: [STATS[0], STATS[1], STATS[2], STATS[3], STATS[4], STAT_FULL_STACK],
    expertise: [
      { name: "React.js", level: "Expert", pct: 96 },
      { name: "Next.js (App Router)", level: "Advanced", pct: 86 },
      { name: "JavaScript (ES6+)", level: "Expert", pct: 95 },
      { name: "TypeScript", level: "Advanced", pct: 84 },
      { name: "Node.js", level: "Proficient", pct: 78 },
      { name: "Express.js", level: "Proficient", pct: 78 },
      { name: "MongoDB", level: "Proficient", pct: 76 },
      { name: "HTML5 / CSS3", level: "Expert", pct: 95 },
    ],
    strengths: [STRENGTH_END_TO_END, STRENGTHS[0], STRENGTHS[1], STRENGTHS[2]],
  },
};

const VariantContext = createContext<VariantContent>(VARIANTS.default);
const useVariant = () => useContext(VariantContext);

type Project = {
  name: string;
  badge: string;
  summary: string;
  url?: { href: string; label: string };
  features?: { title: string; text: string }[];
  tags: string[];
};

const PROJECTS: Project[] = [
  {
    name: "Hospital Management Software",
    badge: "Full stack",
    summary:
      "Real-time tracking for hospitals: see where every patient bed, CCTV camera and piece of equipment is, room by room, and its status. The hospital's own system sends the data to our server, and our Next.js + Express.js app shows it live. Built it end to end at Webingo.",
    features: [
      {
        title: "Live location tracking",
        text: "Find any bed, camera (with its number and room) or device across the building, with its current status, from one live view. Track-only: the devices are never controlled from the app.",
      },
      {
        title: "Data from the hospital's system",
        text: "Location and status data flows from the hospital's own system into our Express.js backend, which processes it and serves it to the Next.js frontend.",
      },
      {
        title: "Notes & status updates",
        text: "Staff can add notes to an item and update its status, saved through our REST APIs.",
      },
      {
        title: "Reusable staff flows",
        text: "Reusable list, create, edit and delete screens with loading, error and validation states for a smooth staff experience.",
      },
    ],
    tags: ["Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Real-time tracking"],
  },
  {
    name: "Training Management System",
    badge: "Full stack",
    summary:
      "A training platform for gym owners and staff: trainings with video lessons, training paths, time-bound challenges and student progress tracking. Built front end and back end: Next.js App Router with a Server/Client Component split, JWT auth with middleware route protection, TanStack Query mutations, Zod validation on both ends, rate-limited APIs and Jest tests. Dockerized and deployed on Vercel + Railway.",
    features: [
      {
        title: "Trainings",
        text: "Staff create any training (kickboxing, boxing and more) with a name, description, criteria and YouTube videos.",
      },
      {
        title: "Training paths",
        text: "Several trainings in a set order (push-ups → sit-ups → weightlifting → running); completing a path makes a student eligible for the next training.",
      },
      {
        title: "Challenges",
        text: "One or more trainings to complete within a set number of hours, days, weeks or months.",
      },
      {
        title: "Criteria",
        text: "Belt colour and attendance decide who qualifies: pick, say, yellow or blue belt, and the students at that level can be assigned.",
      },
    ],
    tags: ["Next.js", "TypeScript", "TanStack Query", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Docker", "Jest"],
  },
  {
    name: "Red Belt Gym Management Software",
    badge: "Flagship",
    summary:
      "All-in-one platform for gym owners to manage contacts, attendance, appointments, transactions and communication, plus a mobile app for members.",
    url: { href: "https://redbeltgym.com", label: "redbeltgym.com" },
    features: [
      {
        title: "Workflow Automation Builder",
        text: "Drag-and-drop React Flow canvas connecting triggers (e.g. “contact created”) to actions like email or SMS. Custom nodes, Yes/No branches and auto layout — used by 155+ organizations.",
      },
      {
        title: "In-App Message Builder",
        text: "Drag-and-drop designer for member notifications with a live mobile preview that updates instantly.",
      },
      {
        title: "Contact Management",
        text: "Contact list with bulk add and a detailed profile view with all member information in one place.",
      },
    ],
    tags: ["React.js", "TypeScript", "React Flow", "Redux", "Node.js", "Express.js"],
  },
  {
    name: "Chirply — CRM & Communication",
    badge: "Frontend owner",
    summary:
      "A subscription CRM for shops and businesses: reach customers by call, SMS or email from one contact list, answer their calls right in the browser, and keep every call recording and message in one history. I built the complete frontend (Laravel backend by another team), fully responsive.",
    url: { href: "https://chirply.io", label: "chirply.io" },
    features: [
      {
        title: "Contacts & one-click outreach",
        text: "A contact list with name, email, phone and more; call, SMS or email any customer straight from the portal.",
      },
      {
        title: "Calls in the browser + history",
        text: "When a customer calls the business number, staff answer from the computer. Call recordings and sent / received messages are all tracked in history.",
      },
      {
        title: "Visual IVR Builder",
        text: "Each business designs its own phone menu (“Press 1 for support, 2 for products, 3 for offers”) as drag-and-drop connected nodes, nested to any depth, in plain JavaScript.",
      },
    ],
    tags: ["JavaScript", "HTML5", "CSS3", "Drag & Drop", "Responsive Design"],
  },
  {
    name: "Legal Will Creation Platform",
    badge: "Web app",
    summary:
      "Secure multi-step will wizard with authentication, beneficiary management and asset allocation.",
    tags: ["Angular", "HTML5", "CSS3"],
  },
];

type Role = {
  role: string;
  company: string;
  meta: string;
  period: string;
  note?: string;
  points: string[];
  tags?: string[];
};

const EXPERIENCE: Role[] = [
  {
    role: "Full Stack Developer (3-Month Contract)",
    company: "Webingo",
    meta: "Hospital Management Software",
    period: "12 Aug 2026 — 24 Nov 2026",
    points: [
      "Built a Hospital Management Software end to end, with Next.js on the frontend and Node.js, Express.js + MongoDB on the backend.",
      "Designed and built REST APIs in Express.js and integrated them in Next.js, delivering full CRUD operations across the core hospital modules.",
      "Built reusable pages and components for list, create, edit and delete flows, with loading, error and validation states for a smooth staff experience.",
    ],
    tags: ["Next.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "CRUD"],
  },
  {
    role: "Group Leader, Frontend Engineering",
    company: "Tier5 Technology Solutions Pvt. Ltd.",
    meta: "Kolkata · Product company (CRM, SaaS, Workflow Automation)",
    period: "Mar 2018 — Aug 2026",
    note: "Frontend Developer → Senior Developer → Group Leader",
    points: [
      "Built and owned the visual Workflow Automation Builder (React.js + React Flow) — the platform's core differentiator, adopted by 155+ organizations running 1,200+ live workflows for 1,000+ concurrent users.",
      "Led frontend for 12–14 concurrent products with a 6-engineer team, owning technical decisions, code reviews, sprint planning and delivery.",
      "Delivered features 65–70% faster by bringing Claude Code + Figma MCP and structured prompting into the team workflow — it became the internal delivery benchmark and earned direct client appreciation.",
      "Reduced redundant network requests by 60–70% with list virtualization, de-duplicated API calls and debounced search; tuned data-heavy pages with React.memo, useMemo and useCallback.",
      "Designed a recursive tree layout algorithm for React Flow that removed node overlap in deeply nested workflows, fixing a blocking UX issue for every client account.",
      "Proposed an in-app OTP check-in flow for gym kiosk tablets that removed SMS costs completely; adopted by the client.",
      "Grew 4 junior engineers into mid-senior contributors over 3 years through architecture guidelines, reviews and hands-on sessions.",
    ],
    tags: ["React.js", "React Flow", "Redux", "Next.js", "TypeScript", "Zustand", "Zod", "Jest", "React Testing Library"],
  },
];

const EARLIER_ROLES = [
  {
    role: "Frontend Developer",
    company: "Mapps IT Services Pvt. Ltd.",
    period: "May 2015 — Mar 2018",
    text: "Frontend for Experiture (omnichannel marketing automation SaaS) and EasyPURL (personalized URL platform) for automotive, healthcare, retail and education clients.",
  },
  {
    role: "Frontend Developer",
    company: "Capital Numbers Infotech Pvt. Ltd.",
    period: "Aug 2013 — Sep 2014",
    text: "Pixel-perfect responsive websites for international clients, with JavaScript interactions and fast production hotfixes.",
  },
  {
    role: "Web Designer & Frontend Developer",
    company: "Infoware",
    period: "Aug 2012 — Sep 2013",
    text: "Owned delivery from Photoshop design to responsive HTML, CSS and JavaScript websites, plus brand assets for FMCG clients.",
  },
];

const CREDENTIALS = [
  { icon: Award, title: "Claude Code in Action · Claude Code 101 · Claude 101", meta: "Anthropic Academy · 2026" },
  { icon: Award, title: "Introduction to Modern AI", meta: "Cisco Networking Academy · 2026" },
  { icon: GraduationCap, title: "Bachelor of Computer Applications", meta: "Municipal University · expected 2027" },
  { icon: GraduationCap, title: "Bachelor of Arts (Geography)", meta: "Shridhar University" },
];

const STAGES = [
  { id: "intro", label: "Intro", title: "Hero Intro" },
  { id: "stack", label: "Stack", title: "Full-Stack Tech Stack" },
  { id: "projects", label: "Projects", title: "Featured Projects" },
  { id: "experience", label: "Experience", title: "Experience" },
  { id: "contact", label: "Contact", title: "Contact" },
] as const;

const STAGE_COUNT = STAGES.length;

/* ════════════════════════════════════════════════════════════════════════════
 * Visual-stage data — what the right-side particles morph into
 * ════════════════════════════════════════════════════════════════════════════ */

type Scene =
  | { kind: "portrait" }
  | { kind: "stack"; group: number } // group: -1 none, 0..3 = STACK ring, 4 = core
  | { kind: "flow"; project: number }
  | { kind: "globe"; variant: "experience" | "contact" };

/** Morph only when the shape changes — hover highlights don't re-scatter particles. */
const sceneKey = (s: Scene) => (s.kind === "flow" ? `flow-${s.project}` : s.kind);

/** Orbit rings of the skill constellation, aligned with STACK order. */
const RINGS = [
  { r: 0.4, tilt: 0.05, roll: 0.16, speed: 0.2, nodes: ["TypeScript", "Redux Toolkit", "Zustand", "TanStack Query", "Tailwind CSS", "React Flow"] },
  { r: 0.6, tilt: 0.28, roll: -0.18, speed: -0.14, nodes: ["Node.js", "Express", "MongoDB", "Docker", "AWS EC2", "Vercel"] },
  { r: 0.79, tilt: -0.22, roll: 0.28, speed: 0.1, nodes: ["Claude Code", "Figma MCP", "Copilot", "Codex"] },
  { r: 0.98, tilt: 0.12, roll: -0.08, speed: -0.07, nodes: ["Jest", "RTL", "Virtualization", "Storybook", "CI/CD"] },
];
const CORE_LABEL = "React.js · Next.js";

/**
 * Stack icons drawn on the constellation canvas (24×24 viewBox).
 * Brand marks are path data from Simple Icons (CC0, simpleicons.org); `stroke` entries are
 * outline glyphs for items without a brand mark.
 */
const STACK_ICONS: Record<string, { d: string; stroke?: boolean }> = {
  "React.js": { d: "M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278zm-.005 1.09v.006c.225 0 .406.044.558.127.666.382.955 1.835.73 3.704-.054.46-.142.945-.25 1.44-.96-.236-2.006-.417-3.107-.534-.66-.905-1.345-1.727-2.035-2.447 1.592-1.48 3.087-2.292 4.105-2.295zm-9.77.02c1.012 0 2.514.808 4.11 2.28-.686.72-1.37 1.537-2.02 2.442-1.107.117-2.154.298-3.113.538-.112-.49-.195-.964-.254-1.42-.23-1.868.054-3.32.714-3.707.19-.09.4-.127.563-.132zm4.882 3.05c.455.468.91.992 1.36 1.564-.44-.02-.89-.034-1.345-.034-.46 0-.915.01-1.36.034.44-.572.895-1.096 1.345-1.565zM12 8.1c.74 0 1.477.034 2.202.093.406.582.802 1.203 1.183 1.86.372.64.71 1.29 1.018 1.946-.308.655-.646 1.31-1.013 1.95-.38.66-.773 1.288-1.18 1.87-.728.063-1.466.098-2.21.098-.74 0-1.477-.035-2.202-.093-.406-.582-.802-1.204-1.183-1.86-.372-.64-.71-1.29-1.018-1.946.303-.657.646-1.313 1.013-1.954.38-.66.773-1.286 1.18-1.868.728-.064 1.466-.098 2.21-.098zm-3.635.254c-.24.377-.48.763-.704 1.16-.225.39-.435.782-.635 1.174-.265-.656-.49-1.31-.676-1.947.64-.15 1.315-.283 2.015-.386zm7.26 0c.695.103 1.365.23 2.006.387-.18.632-.405 1.282-.66 1.933-.2-.39-.41-.783-.64-1.174-.225-.392-.465-.774-.705-1.146zm3.063.675c.484.15.944.317 1.375.498 1.732.74 2.852 1.708 2.852 2.476-.005.768-1.125 1.74-2.857 2.475-.42.18-.88.342-1.355.493-.28-.958-.646-1.956-1.1-2.98.45-1.017.81-2.01 1.085-2.964zm-13.395.004c.278.96.645 1.957 1.1 2.98-.45 1.017-.812 2.01-1.086 2.964-.484-.15-.944-.318-1.37-.5-1.732-.737-2.852-1.706-2.852-2.474 0-.768 1.12-1.742 2.852-2.476.42-.18.88-.342 1.356-.494zm11.678 4.28c.265.657.49 1.312.676 1.948-.64.157-1.316.29-2.016.39.24-.375.48-.762.705-1.158.225-.39.435-.788.636-1.18zm-9.945.02c.2.392.41.783.64 1.175.23.39.465.772.705 1.143-.695-.102-1.365-.23-2.006-.386.18-.63.406-1.282.66-1.933zM17.92 16.32c.112.493.2.968.254 1.423.23 1.868-.054 3.32-.714 3.708-.147.09-.338.128-.563.128-1.012 0-2.514-.807-4.11-2.28.686-.72 1.37-1.536 2.02-2.44 1.107-.118 2.154-.3 3.113-.54zm-11.83.01c.96.234 2.006.415 3.107.532.66.905 1.345 1.727 2.035 2.446-1.595 1.483-3.092 2.295-4.11 2.295-.22-.005-.406-.05-.553-.132-.666-.38-.955-1.834-.73-3.703.054-.46.142-.944.25-1.438zm4.56.64c.44.02.89.034 1.345.034.46 0 .915-.01 1.36-.034-.44.572-.895 1.095-1.345 1.565-.455-.47-.91-.993-1.36-1.565z" },
  "Next.js": { d: "M18.665 21.978C16.758 23.255 14.465 24 12 24 5.377 24 0 18.623 0 12S5.377 0 12 0s12 5.377 12 12c0 3.583-1.574 6.801-4.067 9.001L9.219 7.2H7.2v9.596h1.615V9.251l9.85 12.727Zm-3.332-8.533 1.6 2.061V7.2h-1.6v6.245Z" },
  "TypeScript": { d: "M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" },
  "Redux Toolkit": { d: "M16.634 16.504c.87-.075 1.543-.84 1.5-1.754-.047-.914-.796-1.648-1.709-1.648h-.061a1.71 1.71 0 00-1.648 1.769c.03.479.226.869.494 1.153-1.048 2.038-2.621 3.536-5.005 4.795-1.603.838-3.296 1.154-4.944.93-1.378-.195-2.456-.81-3.116-1.799-.988-1.499-1.078-3.116-.255-4.734.6-1.17 1.499-2.023 2.099-2.443a9.96 9.96 0 01-.42-1.543C-.868 14.408-.416 18.752.932 20.805c1.004 1.498 3.057 2.456 5.304 2.456.6 0 1.23-.044 1.843-.194 3.897-.749 6.848-3.086 8.541-6.532zm5.348-3.746c-2.32-2.728-5.738-4.226-9.634-4.226h-.51c-.253-.554-.837-.899-1.498-.899h-.045c-.943 0-1.678.81-1.647 1.753.03.898.794 1.648 1.708 1.648h.074a1.69 1.69 0 001.499-1.049h.555c2.309 0 4.495.674 6.488 1.992 1.527 1.005 2.622 2.323 3.237 3.897.538 1.288.509 2.547-.045 3.597-.855 1.647-2.294 2.517-4.196 2.517-1.199 0-2.367-.375-2.967-.644-.36.298-.96.793-1.394 1.093 1.318.598 2.652.943 3.94.943 2.922 0 5.094-1.647 5.919-3.236.898-1.798.824-4.824-1.47-7.416zM6.49 17.042c.03.899.793 1.648 1.708 1.648h.06a1.688 1.688 0 001.648-1.768c0-.9-.779-1.647-1.693-1.647h-.06c-.06 0-.15 0-.226.029-1.243-2.098-1.768-4.347-1.572-6.772.12-1.828.72-3.417 1.797-4.735.9-1.124 2.593-1.68 3.747-1.708 3.236-.061 4.585 3.971 4.689 5.574l1.498.45C17.741 3.197 14.686.62 11.764.62 9.02.62 6.49 2.613 5.47 5.535 4.077 9.43 4.991 13.177 6.7 16.174c-.15.195-.24.539-.21.868z" },
  "TanStack Query": { d: "M12 0c6.627 0 9.166 4.102 9.166 12S18.626 24 12 24s-9.166-4.096-9.166-12c0-7.898 2.54-12 9.166-12m3.031 17.485c-.861 0-1.33.234-1.708.423-.327.164-.582.292-1.148.292-.567 0-.822-.128-1.148-.292-.378-.189-.848-.423-1.71-.423-.86 0-1.33.234-1.708.423-.327.164-.581.292-1.148.292v1.251c.862 0 1.331-.234 1.709-.423.326-.163.581-.292 1.148-.292s.821.129 1.148.292c.378.189.847.423 1.709.423.861 0 1.33-.234 1.709-.423.326-.163.58-.292 1.147-.292s.822.129 1.148.292c.378.189.848.423 1.71.423v-1.25c-.565 0-.822-.13-1.149-.293-.377-.189-.847-.423-1.709-.423m.41-12.536c.65-.586 0-1.648-.813-1.328-.45.18-.873.438-1.251.779a4.2 4.2 0 0 0-1.202 1.94 4.2 4.2 0 0 0-1.203-1.94 4.3 4.3 0 0 0-1.25-.779c-.814-.32-1.463.742-.814 1.328l2.385 2.153a4.86 4.86 0 0 0-2.731-.839c-.552 0-1.082.09-1.58.26-.836.284-.604 1.532.275 1.532h3.326a4.2 4.2 0 0 0-2.012.988 4 4 0 0 0-.9 1.165c-.403.776.588 1.529 1.237.948l2.686-2.42-.2 6.656c0 .08-.047.158-.107.223a5 5 0 0 1-.257-.123c-.378-.189-.848-.423-1.71-.423-.861 0-1.33.234-1.708.423-.327.164-.581.292-1.148.292v1.251c.861 0 1.33-.234 1.709-.423.326-.164.58-.292 1.148-.292.566 0 .821.128 1.148.292.377.189.847.423 1.708.423.862 0 1.332-.234 1.71-.423.326-.164.58-.292 1.147-.292s.822.128 1.148.292c.378.189.848.423 1.71.423v-1.25c-.565 0-.822-.13-1.149-.293v-.005c-.378-.19-.847-.424-1.709-.424-.861 0-1.33.235-1.709.424-.097.045-.189.094-.283.131a.34.34 0 0 1-.12-.232l-.2-6.69 2.722 2.457c.65.587 1.64-.166 1.236-.948a4.11 4.11 0 0 0-2.911-2.153h3.326c.882 0 1.108-1.245.275-1.531a4.88 4.88 0 0 0-4.311.578l2.385-2.152z" },
  "Tailwind CSS": { d: "M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" },
  "React Flow": { d: "M2 0a2 2 0 0 0-2 2v6.667a2 2 0 0 0 2 2h6.667a2 2 0 0 0 2-2V7.22a2 2 0 0 1-1.334 0v1.447a.667.667 0 0 1-.666.666H2a.667.667 0 0 1-.667-.666V2c0-.368.299-.667.667-.667h6.667c.368 0 .666.299.666.667v1.447a2 2 0 0 1 1.334 0V2a2 2 0 0 0-2-2zm11.333 2a2 2 0 0 1 2-2H22a2 2 0 0 1 2 2v6.667a2 2 0 0 1-2 2h-1.447a2 2 0 0 0 0-1.334H22a.667.667 0 0 0 .667-.666V2A.667.667 0 0 0 22 1.333h-6.667a.667.667 0 0 0-.666.667v1.447a2 2 0 0 0-1.334 0zm3.448 7.333h-1.448a.667.667 0 0 1-.666-.666V7.22a2 2 0 0 1-1.334 0v1.447a2 2 0 0 0 2 2h1.447a2 2 0 0 1 0-1.334M0 15.333a2 2 0 0 1 2-2h6.667a2 2 0 0 1 2 2v1.447a2 2 0 0 0-1.334 0v-1.447a.667.667 0 0 0-.666-.666H2a.667.667 0 0 0-.667.666V22c0 .368.299.667.667.667h6.667A.667.667 0 0 0 9.333 22v-1.447a2 2 0 0 0 1.334 0V22a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm22-.666h-1.447a2 2 0 0 0 0-1.334H22a2 2 0 0 1 2 2V22a2 2 0 0 1-2 2h-6.667a2 2 0 0 1-2-2v-1.447a2 2 0 0 0 1.334 0V22c0 .368.298.667.666.667H22a.667.667 0 0 0 .667-.667v-6.667a.667.667 0 0 0-.667-.666m-7.333 2.114v-1.448c0-.368.298-.666.666-.666h1.447a2 2 0 0 1 0-1.334h-1.447a2 2 0 0 0-2 2v1.447a2 2 0 0 1 1.334 0M20 14a1.333 1.333 0 1 1-1.667-1.291V11.29a1.334 1.334 0 1 1 .667 0v1.418c.575.148 1 .67 1 1.291m-10 6c.621 0 1.143-.425 1.291-1h1.418a1.334 1.334 0 1 0 0-.667H11.29A1.334 1.334 0 1 0 10 20m1.291-14.333a1.334 1.334 0 1 1 0-.667h1.418a1.334 1.334 0 1 1 0 .667z" },
  "Node.js": { d: "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z" },
  "Express": { d: "M12.262 16.666h1.146l6.975-9.325H19.22zm9.778 1.441v.004l-4.334-5.706-.557.74 4.873 6.682H.945V4.173h9.505l5.026 6.7.574-.772-4.374-5.928h.003l-.719-.945H0v17.544h24zM10.917 8.705a3.8 3.8 0 0 0-1.292-1.183q-.796-.45-1.916-.45c-.746 0-1.37.14-1.906.424a3.76 3.76 0 0 0-1.31 1.12 4.9 4.9 0 0 0-.75 1.581 7.17 7.17 0 0 0 0 3.696c.148.567.402 1.101.75 1.573a3.5 3.5 0 0 0 1.31 1.066q.803.39 1.906.389 1.77 0 2.739-.868.966-.867 1.328-2.457h-1.139q-.271 1.084-.977 1.734-.704.651-1.952.65-.812 0-1.392-.342a3.1 3.1 0 0 1-.957-.869 3.5 3.5 0 0 1-.551-1.182 5 5 0 0 1-.17-1.133 9 9 0 0 0-.015-.286 4.5 4.5 0 0 1 .015-.829c.047-.418.147-.83.296-1.223A3.7 3.7 0 0 1 5.54 9.05a2.9 2.9 0 0 1 .922-.742q.541-.28 1.246-.28c.47 0 .869.093 1.23.28q.541.281.922.742.379.461.587 1.057t.225 1.246H5.625l.004.957h6.182a7.3 7.3 0 0 0-.18-1.924 4.9 4.9 0 0 0-.715-1.68z" },
  "MongoDB": { d: "M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0111.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 003.639-8.464c.01-.814-.103-1.662-.197-2.218zm-5.336 8.195s0-8.291.275-8.29c.213 0 .49 10.695.49 10.695-.381-.045-.765-1.76-.765-2.405z" },
  "Docker": { d: "M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.185.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.185.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.185.186.186m5.893 2.715h2.118a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.184-.186h-2.12a.186.186 0 00-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 00-.75.748 11.376 11.376 0 00.692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 003.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288Z" },
  "Vercel": { d: "m12 1.608 12 20.784H0Z" },
  "Claude Code": { d: "m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" },
  "Figma MCP": { d: "M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z" },
  "Copilot": { d: "M23.922 16.997C23.061 18.492 18.063 22.02 12 22.02 5.937 22.02.939 18.492.078 16.997A.641.641 0 0 1 0 16.741v-2.869a.883.883 0 0 1 .053-.22c.372-.935 1.347-2.292 2.605-2.656.167-.429.414-1.055.644-1.517a10.098 10.098 0 0 1-.052-1.086c0-1.331.282-2.499 1.132-3.368.397-.406.89-.717 1.474-.952C7.255 2.937 9.248 1.98 11.978 1.98c2.731 0 4.767.957 6.166 2.093.584.235 1.077.546 1.474.952.85.869 1.132 2.037 1.132 3.368 0 .368-.014.733-.052 1.086.23.462.477 1.088.644 1.517 1.258.364 2.233 1.721 2.605 2.656a.841.841 0 0 1 .053.22v2.869a.641.641 0 0 1-.078.256Zm-11.75-5.992h-.344a4.359 4.359 0 0 1-.355.508c-.77.947-1.918 1.492-3.508 1.492-1.725 0-2.989-.359-3.782-1.259a2.137 2.137 0 0 1-.085-.104L4 11.746v6.585c1.435.779 4.514 2.179 8 2.179 3.486 0 6.565-1.4 8-2.179v-6.585l-.098-.104s-.033.045-.085.104c-.793.9-2.057 1.259-3.782 1.259-1.59 0-2.738-.545-3.508-1.492a4.359 4.359 0 0 1-.355-.508Zm2.328 3.25c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm-5 0c.549 0 1 .451 1 1v2c0 .549-.451 1-1 1-.549 0-1-.451-1-1v-2c0-.549.451-1 1-1Zm3.313-6.185c.136 1.057.403 1.913.878 2.497.442.544 1.134.938 2.344.938 1.573 0 2.292-.337 2.657-.751.384-.435.558-1.15.558-2.361 0-1.14-.243-1.847-.705-2.319-.477-.488-1.319-.862-2.824-1.025-1.487-.161-2.192.138-2.533.529-.269.307-.437.808-.438 1.578v.021c0 .265.021.562.063.893Zm-1.626 0c.042-.331.063-.628.063-.894v-.02c-.001-.77-.169-1.271-.438-1.578-.341-.391-1.046-.69-2.533-.529-1.505.163-2.347.537-2.824 1.025-.462.472-.705 1.179-.705 2.319 0 1.211.175 1.926.558 2.361.365.414 1.084.751 2.657.751 1.21 0 1.902-.394 2.344-.938.475-.584.742-1.44.878-2.497Z" },
  "Jest": { d: "M22.251 11.82a3.117 3.117 0 0 0-2.328-3.01L22.911 0H8.104L11.1 8.838a3.116 3.116 0 0 0-2.244 2.988c0 1.043.52 1.967 1.313 2.536a8.279 8.279 0 0 1-1.084 1.244 8.14 8.14 0 0 1-2.55 1.647c-.834-.563-1.195-1.556-.869-2.446a3.11 3.11 0 0 0-.91-6.08 3.117 3.117 0 0 0-3.113 3.113c0 .848.347 1.626.903 2.182-.048.097-.097.195-.146.299-.465.959-.993 2.043-1.195 3.259-.403 2.432.257 4.384 1.849 5.489A5.093 5.093 0 0 0 5.999 24c1.827 0 3.682-.917 5.475-1.807 1.279-.632 2.599-1.292 3.898-1.612.48-.118.98-.187 1.508-.264 1.07-.153 2.175-.312 3.168-.89a4.482 4.482 0 0 0 2.182-3.091c.174-.994 0-1.994-.444-2.87.298-.48.465-1.042.465-1.647zm-1.355 0c0 .965-.785 1.75-1.75 1.75a1.753 1.753 0 0 1-1.085-3.126l.007-.007c.056-.042.118-.084.18-.125 0 0 .008 0 .008-.007.028-.014.055-.035.083-.05.007 0 .014-.006.021-.006.028-.014.063-.028.097-.042.035-.014.07-.027.098-.041.007 0 .013-.007.02-.007.028-.007.056-.021.084-.028.007 0 .02-.007.028-.007.034-.007.062-.014.097-.02h.007l.104-.022c.007 0 .02 0 .028-.007.028 0 .055-.007.083-.007h.035c.035 0 .07-.007.111-.007h.09c.028 0 .05 0 .077.007h.014c.055.007.111.014.167.028a1.766 1.766 0 0 1 1.396 1.723zM10.043 1.39h10.93l-2.509 7.4c-.104.02-.208.055-.312.09l-2.64-5.385-2.648 5.35c-.104-.034-.216-.055-.327-.076l-2.494-7.38zm4.968 9.825a3.083 3.083 0 0 0-.938-1.668l1.438-2.904 1.452 2.967c-.43.43-.743.98-.868 1.605H15.01zm-3.481-1.098c.034-.007.062-.014.097-.02h.02c.029-.008.056-.008.084-.015h.028c.028 0 .049-.007.076-.007h.271c.028 0 .049.007.07.007.014 0 .02 0 .035.007.027.007.048.007.076.014.007 0 .014 0 .028.007l.097.02h.007c.028.008.056.015.083.029.007 0 .014.007.028.007.021.007.049.014.07.027.007 0 .014.007.02.007.028.014.056.021.084.035h.007a.374.374 0 0 1 .09.049h.007c.028.014.056.034.084.048.007 0 .007.007.013.007.028.014.05.035.077.049l.007.007c.083.062.16.132.236.201l.007.007a1.747 1.747 0 0 1 .48 1.209 1.752 1.752 0 0 1-3.502 0 1.742 1.742 0 0 1 1.32-1.695zm-6.838-.049c.966 0 1.751.786 1.751 1.751s-.785 1.751-1.75 1.751-1.752-.785-1.752-1.75.786-1.752 1.751-1.752zm16.163 6.025a3.07 3.07 0 0 1-1.508 2.133c-.758.438-1.689.577-2.669.716a17.29 17.29 0 0 0-1.64.291c-1.445.355-2.834 1.05-4.182 1.717-1.724.854-3.35 1.66-4.857 1.66a3.645 3.645 0 0 1-2.154-.688c-1.529-1.056-1.453-3.036-1.272-4.12.167-1.015.632-1.966 1.077-2.877.028-.055.049-.104.077-.16.152.056.312.098.479.126-.264 1.473.486 2.994 1.946 3.745l.264.139.284-.104c1.216-.431 2.342-1.133 3.336-2.071a9.334 9.334 0 0 0 1.445-1.716c.16.027.32.034.48.034a3.117 3.117 0 0 0 3.008-2.327h1.167a3.109 3.109 0 0 0 3.01 2.327c.576 0 1.11-.16 1.57-.43.18.52.236 1.063.139 1.605z" },
  "RTL": { d: "M23.447 9.756c.028.05.053.113.078.186-.028-.06-.047-.129-.078-.186.592 2.304-1.95 5.003-5.13 4.239h.001c4.596-3.01 2.332-6.772.19-8.58-1.762-1.49-.721-1.95.021-1.95.237 0 .443.046.519.121l-.005-.004.006.004c-.018-1.433-5.066-1.11-.65 3.494 2.268 2.365-.408 7.596-3.596 3.618a.974.974 0 0 1-.071-.113c.515-.214.937-.795.937-1.753a2.383 2.383 0 0 0-.197-.986c.368-.75.707-1.647.707-2.77 0-2.684-1.742-5.076-4.18-5.076s-4.18 2.392-4.18 5.076c0 1.123.339 2.02.707 2.771a2.374 2.374 0 0 0-.197.988c0 .958.421 1.54.937 1.753a.985.985 0 0 1-.072.113C6.006 14.679 3.33 9.447 5.598 7.083c4.417-4.604-.633-4.926-.651-3.494l.008-.004c.078-.074.28-.12.515-.12.742 0 1.783.46.021 1.95-2.133 1.8-4.383 5.538.139 8.542.018.013.03.027.049.04-3.176.764-5.714-1.928-5.131-4.232l.004-.01c-.001.002-.002.005-.004.006l.001-.003-.003.007c-1.174 1.61-.606 5.779 3.778 6.168.019.003.035.009.054.012-4.36 1-3.048 7.02.021 6.056L4.388 22l.016-.003C2.27 21.652 2.11 19 3.176 18.087c1.172-1.006 2.519-.137 5.302-.932l.03-.004c-.03 2.446 2.352 3.76 1.103 5.16-1.316 1.473-3.112-.1-2.858-1.55l.006-.029-.004.008v-.004l-.004.012C5.65 22.598 7.044 24 8.61 24c.899 0 1.855-.462 2.429-1.567 1.214-2.337-2.385-6.432.96-6.432 3.344 0-.255 4.095.959 6.432.574 1.105 1.53 1.567 2.43 1.567 1.571 0 2.97-1.411 1.85-3.268l.005.021-.006-.017c.276 1.457-1.533 3.057-2.855 1.575-1.244-1.404 1.131-2.718 1.106-5.163 2.806.812 4.157-.072 5.334.94 1.066.911.906 3.564-1.228 3.91h.007c3.07.958 4.377-5.054.018-6.057l.005-.001c4.44-.362 5.009-4.573 3.822-6.184zm-20.238.39C3.072 7.9 5.019 6.073 5.62 5.565c.838-.707 1.165-1.272.998-1.727a.809.809 0 0 0-.656-.512 1.411 1.411 0 0 0-.573.03c.169-.082.365-.13.574-.13.475 0 .866.223.995.569.117.313.12 1.007-1.174 2.133-2.047 1.783-2.213 3.922-1.685 5.33.458 1.223 1.47 2.014 2.58 2.014.177 0 .355-.02.533-.057-.54.46-1.16.61-1.412.656-1.494-1.045-2.512-2.419-2.591-3.727zm5.208 6.873c-1.135.302-2.295.319-3.038.323-.924.006-1.655.01-2.333.593-.617.528-.873 1.594-.609 2.536.091.325.19.656.426.857.178.153.482.37.787.522l-.016-.004c.019.01.033.023.052.033-.993-.212-1.572-1.18-1.642-2.134-.088-1.205.602-2.728 2.832-3.055.354-.052.728-.083 1.101-.114.91-.076 1.85-.155 2.497-.54-.024.38-.046.788-.057.983zm.25-2.684c-.65.998-1.936 1.153-3.07 1.29-.32.038-.613.083-.883.138l-.356-.024c-1.801-.156-3.141-1.006-3.775-2.396a4.068 4.068 0 0 1-.353-2.055s.038-.376.108-.77c-.087 1.095.207 2.138.88 2.997a4.649 4.649 0 0 0 3.636 1.762c1.33 0 2.588-.59 3.545-1.663.33-.37.478-.398.516-.398.128.186.019.708-.247 1.119zm6.372-5.503c0 1.347-1.527 1.347-1.527 0s1.527-1.347 1.527 0zM13.234 3.34c0 .741-1.235.741-1.235 0 0-.74 1.235-.74 1.235 0zm-.258 8.156c0 .749-.06 1.356-.133 1.356s-.126-.605-.125-1.355c0-.75.062-1.356.133-1.356.07 0 .128.606.125 1.355zm-.952-1.614c.056 0 .1.73.1 1.631s-.044 1.631-.1 1.631-.1-.73-.1-1.63c0-.902.045-1.632.1-1.632zm-.193-8.21c0 .511-.849.511-.849 0s.85-.506.85 0zm-.587 4.22c0-.354.587-.351.587 0 0 .354-.587.354-.587 0zm.046 5.622c0 .768-.064 1.39-.137 1.39-.073 0-.132-.622-.131-1.389s.064-1.389.138-1.389c.074 0 .132.62.13 1.388zm0-7.495c0 .51-.849.51-.849 0s.849-.51.849 0zm-1.147-1.234c0 .353-.587.353-.587 0s.587-.353.587 0zm-.08 2.508c0 .255-.425.255-.425 0 0-.256.424-.256.424 0zm-1.1 3.54c0-1.347 1.528-1.347 1.528 0s-1.528 1.347-1.528 0zm5.327 9.088c-.078.74-.273 1.38-.446 1.946-.347 1.138-.622 2.036.242 3.002.363.407.829.622 1.346.622.64 0 1.278-.34 1.664-.889a1.97 1.97 0 0 0 .325-.844c.017.16.026.31.015.417a1.623 1.623 0 0 1-.197.646c-.336.595-1.063.98-1.85.98-.95 0-1.77-.532-2.253-1.459-.481-.927-.132-2.214.177-3.35.302-1.115.564-2.077.104-2.678-.263-.345-.727-.512-1.417-.512-.691 0-1.155.167-1.418.512-.46.6-.198 1.563.104 2.678.309 1.136.658 2.423.177 3.35-.482.927-1.303 1.459-2.252 1.459-.788 0-1.515-.385-1.851-.98a1.623 1.623 0 0 1-.182-1.058c.048.296.142.582.323.84.387.547 1.025.888 1.665.888.518 0 .984-.215 1.348-.622.862-.966.588-1.862.24-2.998-.173-.567-.369-1.21-.445-1.95-.1-.966.119-1.827.6-2.36.399-.441.967-.666 1.69-.666s1.293.224 1.69.665c.48.533.7 1.393.6 2.36zm3.029-4.647c1.11 0 2.122-.79 2.579-2.014.526-1.408.36-3.547-1.69-5.33-1.295-1.127-1.292-1.82-1.175-2.134.13-.345.52-.569.994-.569.193 0 .372.045.532.115l.011.004a1.466 1.466 0 0 0-.533-.018.809.809 0 0 0-.656.512c-.166.455.16 1.02.998 1.728.6.507 2.548 2.334 2.411 4.578-.08 1.308-1.097 2.682-2.591 3.727a3.072 3.072 0 0 1-1.412-.656c.177.038.356.057.532.057zm4.635 6.469c-.07.956-.65 1.922-1.645 2.134.015-.008.028-.018.042-.027.305-.153.608-.368.785-.52.235-.202.335-.533.426-.858.264-.942.008-2.008-.609-2.536-.678-.582-1.409-.587-2.333-.593-.743-.004-1.903-.021-3.04-.323-.01-.196-.03-.602-.054-.983.647.386 1.589.465 2.5.542.373.031.744.062 1.097.113 2.23.327 2.919 1.848 2.83 3.05zm-2.666-3.979c-.271-.056-.565-.1-.886-.14-1.135-.136-2.421-.291-3.07-1.29-.268-.41-.38-.93-.292-1.09a.145.145 0 0 1 .048-.009c.09 0 .238.073.511.379.957 1.073 2.217 1.663 3.546 1.663 1.414 0 2.774-.66 3.637-1.763.672-.858.965-1.9.88-2.994.07.393.107.77.107.77a4.068 4.068 0 0 1-.353 2.054c-.634 1.39-1.974 2.24-3.775 2.396l-.353.024zm-9.69-7.495a.236.236 0 0 1 .11.221.236.236 0 1 1-.47 0 .235.235 0 0 1 .36-.221zm4.295.443a.235.235 0 0 1-.11-.222.235.235 0 1 1 .469 0 .236.236 0 0 1-.359.222z" },
  "Storybook": { d: "M16.71.243l-.12 2.71a.18.18 0 00.29.15l1.06-.8.9.7a.18.18 0 00.28-.14l-.1-2.76 1.33-.1a1.2 1.2 0 011.279 1.2v21.596a1.2 1.2 0 01-1.26 1.2l-16.096-.72a1.2 1.2 0 01-1.15-1.16l-.75-19.797a1.2 1.2 0 011.13-1.27L16.7.222zM13.64 9.3c0 .47 3.16.24 3.59-.08 0-3.2-1.72-4.89-4.859-4.89-3.15 0-4.899 1.72-4.899 4.29 0 4.45 5.999 4.53 5.999 6.959 0 .7-.32 1.1-1.05 1.1-.96 0-1.35-.49-1.3-2.16 0-.36-3.649-.48-3.769 0-.27 4.03 2.23 5.2 5.099 5.2 2.79 0 4.969-1.49 4.969-4.18 0-4.77-6.099-4.64-6.099-6.999 0-.97.72-1.1 1.13-1.1.45 0 1.25.07 1.19 1.87z" },
  "CI/CD": { d: "M10.984 13.836a.5.5 0 0 1-.353-.146l-.745-.743a.5.5 0 1 1 .706-.708l.392.391 1.181-1.18a.5.5 0 0 1 .708.707l-1.535 1.533a.504.504 0 0 1-.354.146zm9.353-.147l1.534-1.532a.5.5 0 0 0-.707-.707l-1.181 1.18-.392-.391a.5.5 0 1 0-.706.708l.746.743a.497.497 0 0 0 .706-.001zM4.527 7.452l2.557-1.585A1 1 0 0 0 7.09 4.17L4.533 2.56A1 1 0 0 0 3 3.406v3.196a1.001 1.001 0 0 0 1.527.85zm2.03-2.436L4 6.602V3.406l2.557 1.61zM24 12.5c0 1.93-1.57 3.5-3.5 3.5a3.503 3.503 0 0 1-3.46-3h-2.08a3.503 3.503 0 0 1-3.46 3 3.502 3.502 0 0 1-3.46-3h-.558c-.972 0-1.85-.399-2.482-1.042V17c0 1.654 1.346 3 3 3h.04c.244-1.693 1.7-3 3.46-3 1.93 0 3.5 1.57 3.5 3.5S13.43 24 11.5 24a3.502 3.502 0 0 1-3.46-3H8c-2.206 0-4-1.794-4-4V9.899A5.008 5.008 0 0 1 0 5c0-2.757 2.243-5 5-5s5 2.243 5 5a5.005 5.005 0 0 1-4.952 4.998A2.482 2.482 0 0 0 7.482 12h.558c.244-1.693 1.7-3 3.46-3a3.502 3.502 0 0 1 3.46 3h2.08a3.503 3.503 0 0 1 3.46-3c1.93 0 3.5 1.57 3.5 3.5zm-15 8c0 1.378 1.122 2.5 2.5 2.5s2.5-1.122 2.5-2.5-1.122-2.5-2.5-2.5S9 19.122 9 20.5zM5 9c2.206 0 4-1.794 4-4S7.206 1 5 1 1 2.794 1 5s1.794 4 4 4zm9 3.5c0-1.378-1.122-2.5-2.5-2.5S9 11.122 9 12.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5zm9 0c0-1.378-1.122-2.5-2.5-2.5S18 11.122 18 12.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5zm-13 8a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0zm2 0a.5.5 0 1 0 1 0 .5.5 0 0 0-1 0zm12 0c0 1.93-1.57 3.5-3.5 3.5a3.503 3.503 0 0 1-3.46-3.002c-.007.001-.013.005-.021.005l-.506.017h-.017a.5.5 0 0 1-.016-.999l.506-.017c.018-.002.035.006.052.007A3.503 3.503 0 0 1 20.5 17c1.93 0 3.5 1.57 3.5 3.5zm-1 0c0-1.378-1.122-2.5-2.5-2.5S18 19.122 18 20.5s1.122 2.5 2.5 2.5 2.5-1.122 2.5-2.5z" },
  Zustand: { d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16ZM3.3 7 12 12l8.7-5M12 22V12", stroke: true },
  "AWS EC2": { d: "M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z", stroke: true },
  Codex: { d: "M4 17l6-6-6-6M12 19h8", stroke: true },
  Virtualization: { d: "M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM3 9h18M3 15h18", stroke: true },
  // Workflow-builder node glyphs (outline style)
  "flow:user-plus": { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M19 8v6M22 11h-6", stroke: true },
  "flow:filter": { d: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z", stroke: true },
  "flow:mail": { d: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 6l-10 7L2 6", stroke: true },
  "flow:bed": { d: "M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9", stroke: true },
  "flow:cctv": { d: "M16 13l5.2 3.5a.5.5 0 0 0 .8-.4V7.9a.5.5 0 0 0-.8-.4L16 10.5M4 6h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z", stroke: true },
  "flow:pulse": { d: "M22 12h-4l-3 9L9 3l-3 9H2", stroke: true },
  "flow:pin": { d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0zM15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0", stroke: true },
  "flow:server": { d: "M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM6 6h.01M6 18h.01", stroke: true },
  "flow:floorplan": { d: "M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z", stroke: true },
  "flow:monitor": { d: "M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 21h8M12 17v4", stroke: true },
  "flow:sync": { d: "M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5", stroke: true },
  "flow:shield": { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4", stroke: true },
  "flow:database": { d: "M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0", stroke: true },
  "flow:box": { d: "M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8", stroke: true },
  "flow:phone": { d: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z", stroke: true },
  "flow:menu": { d: "M3 6h18M3 12h18M3 18h18", stroke: true },
  "flow:sales": { d: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", stroke: true },
  "flow:headset": { d: "M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3", stroke: true },
  "flow:branch": { d: "M6 3v12M18 9a3 3 0 1 0 0-6a3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6a3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9", stroke: true },
  "flow:user": { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0", stroke: true },
  "flow:lock": { d: "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM7 11V7a5 5 0 0 1 10 0v4", stroke: true },
  "flow:users": { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M13 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8", stroke: true },
  "flow:home": { d: "M3 10l9-7 9 7v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10", stroke: true },
  "flow:check": { d: "M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4", stroke: true },
  "flow:file": { d: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8", stroke: true },
  "flow:eye": { d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM15 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0", stroke: true },
  "flow:note": { d: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z", stroke: true },
  "flow:hospital": { d: "M12 6v4M14 8h-4M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16M2 21h20M9 21v-4h6v4M6 12H4a2 2 0 0 0-2 2v7M18 12h2a2 2 0 0 1 2 2v7", stroke: true },
  "flow:dumbbell": { d: "M14.4 14.4L9.6 9.6M18.7 21.5a2 2 0 1 1-2.8-2.8l-1.8 1.8a2 2 0 1 1-2.8-2.8l6.4-6.4a2 2 0 1 1 2.8 2.8l1.8-1.8a2 2 0 1 1 2.8 2.8zM21.5 21.5l-1.4-1.4M3.9 3.9L2.5 2.5M6.4 12.8a2 2 0 1 1-2.8-2.8l1.8-1.8a2 2 0 1 1-2.8-2.8l2.8-2.8a2 2 0 1 1 2.8 2.8l1.8-1.8a2 2 0 1 1 2.8 2.8z", stroke: true },
  "flow:route": { d: "M3 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15M15 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0", stroke: true },
  "flow:timer": { d: "M10 2h4M12 14l3-3M20 14a8 8 0 1 1-16 0a8 8 0 1 1 16 0", stroke: true },
  "flow:award": { d: "M15.5 12.9L17 21.5l-5-3-5 3 1.5-8.6M18 8a6 6 0 1 1-12 0a6 6 0 1 1 12 0", stroke: true },
  "flow:history": { d: "M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l4 2", stroke: true },
  "flow:phone-in": { d: "M16 2v6h6M22 2l-6 6M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z", stroke: true },
  "flow:sms": { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM7 8h10M7 12h6", stroke: true },
};
const nodeAngle = (k: number, j: number) => (j / RINGS[k].nodes.length) * Math.PI * 2 + k * 0.7;

type FlowNode = { id: string; label: string; sub?: string; icon?: string; x: number; y: number; /** label above the badge (when an edge enters from below) */ labelUp?: boolean };
type FlowSpec = {
  title: string;
  url: string;
  nodes: FlowNode[];
  edges: [string, string, string?][];
  /** Play the scripted trigger → filter → email → SMS run instead of generic pulses. */
  script?: boolean;
};

/** One live system diagram per project (unit coords, x ∈ [-1,1], y ∈ [-0.9,0.9]). */
const FLOWS: FlowSpec[] = [
  {
    title: "hospital-location-tracking",
    url: "next.js + express",
    nodes: [
      { id: "bed", label: "Beds", icon: "flow:bed", x: -0.62, y: -0.52 },
      { id: "cam", label: "CCTV", icon: "flow:cctv", x: 0, y: -0.52 },
      { id: "eq", label: "Equipment", icon: "flow:pulse", x: 0.62, y: -0.52 },
      { id: "hosp", label: "Hospital system", icon: "flow:hospital", x: 0, y: -0.04 },
      { id: "api", label: "Our server", icon: "flow:server", x: -0.5, y: 0.5 },
      { id: "view", label: "Live tracking", icon: "flow:eye", x: 0.12, y: 0.5 },
      { id: "notes", label: "Notes & status", icon: "flow:note", x: 0.68, y: 0.5 },
    ],
    edges: [["bed", "hosp"], ["cam", "hosp"], ["eq", "hosp"], ["hosp", "api"], ["api", "view"], ["view", "notes"]],
  },
  {
    title: "training-management-system",
    url: "next.js + express",
    // Order = highlight sequence: staff create trainings → paths → challenges; criteria decide which students.
    nodes: [
      { id: "staff", label: "Gym staff", icon: "flow:user", x: -0.62, y: -0.5 },
      { id: "tr", label: "Trainings", icon: "flow:dumbbell", x: 0, y: -0.5 },
      { id: "path", label: "Training path", icon: "flow:route", x: 0.62, y: -0.5 },
      { id: "ch", label: "Challenges", icon: "flow:timer", x: 0.62, y: 0.42 },
      { id: "crit", label: "Belt & attendance", icon: "flow:award", x: -0.62, y: 0.42 },
      { id: "stu", label: "Students", icon: "flow:users", x: 0, y: 0.42 },
    ],
    edges: [["staff", "tr"], ["tr", "path"], ["path", "ch"], ["ch", "stu"], ["staff", "crit"], ["crit", "stu"]],
  },
  {
    title: "workflow-automation-builder",
    url: "redbeltgym.com",
    script: true,
    nodes: [
      { id: "t", label: "New contact", icon: "flow:user-plus", x: 0, y: -0.56 },
      { id: "f", label: "Filter", icon: "flow:filter", x: 0, y: -0.2 },
      { id: "ey", label: "Email", icon: "flow:mail", x: -0.48, y: 0.16 },
      { id: "en", label: "Email", icon: "flow:mail", x: 0.48, y: 0.16 },
      { id: "sy", label: "SMS", icon: "flow:sms", x: -0.48, y: 0.52 },
      { id: "sn", label: "SMS", icon: "flow:sms", x: 0.48, y: 0.52 },
    ],
    edges: [["t", "f"], ["f", "ey", "yes"], ["f", "en", "no"], ["ey", "sy"], ["en", "sn"]],
  },
  {
    title: "crm-calls-sms-email",
    url: "chirply.io",
    // Top: reach customers from the contact list. Bottom: customers call in → IVR → staff answer in the browser.
    // Everything lands in History (call recordings + messages), which the business tracks and manages.
    nodes: [
      { id: "contacts", label: "Contacts", icon: "flow:users", x: -0.66, y: -0.3 },
      { id: "call", label: "Call", icon: "flow:phone", x: -0.04, y: -0.6 },
      { id: "sms", label: "SMS", icon: "flow:sms", x: -0.04, y: -0.18 },
      { id: "mail", label: "Email", icon: "flow:mail", x: -0.04, y: 0.24 },
      { id: "hist", label: "History", icon: "flow:history", x: 0.66, y: -0.08 },
      { id: "in", label: "Customer calls", icon: "flow:phone-in", x: -0.66, y: 0.6 },
      { id: "ivr", label: "IVR menu", icon: "flow:branch", x: -0.04, y: 0.62 },
      { id: "agent", label: "Answer in browser", icon: "flow:headset", x: 0.66, y: 0.6 },
      { id: "manage", label: "Track & manage", icon: "flow:floorplan", x: 0.66, y: -0.56, labelUp: true },
    ],
    edges: [
      ["contacts", "call"], ["contacts", "sms"], ["contacts", "mail"],
      ["call", "hist"], ["sms", "hist"], ["mail", "hist"],
      ["in", "ivr"], ["ivr", "agent"], ["agent", "hist"],
      ["hist", "manage"],
    ],
  },
  {
    title: "will-creation-wizard",
    url: "angular",
    nodes: [
      { id: "a", label: "Sign in", icon: "flow:lock", x: -0.62, y: -0.38 },
      { id: "b", label: "Details", icon: "flow:user", x: 0, y: -0.38 },
      { id: "c", label: "Family", icon: "flow:users", x: 0.62, y: -0.38 },
      { id: "d", label: "Assets", icon: "flow:home", x: 0.62, y: 0.38 },
      { id: "e", label: "Review", icon: "flow:check", x: 0, y: 0.38 },
      { id: "f", label: "Will ready", icon: "flow:file", x: -0.62, y: 0.38 },
    ],
    edges: [["a", "b"], ["b", "c"], ["c", "d"], ["d", "e"], ["e", "f"]],
  },
];

const HOME = { name: "Kolkata, IN", lat: 22.57, lon: 88.36 };
type SatKind = "panel" | "dish" | "station" | "weather" | "scope" | "relay" | "radar" | "broadband";
/**
 * Satellites orbiting the globe: radius (globe units), inclination, node rotation,
 * angular speed (rad/s — slow), phase, design and accent colour.
 */
/** Candidate launch sites (lat, lon): a grid — the rocket lifts off from one on the far side of the globe. */
const LAUNCH_PADS: [number, number][] = [];
for (let la = -45; la <= 45; la += 15) for (let lo = -180; lo < 180; lo += 15) LAUNCH_PADS.push([la, lo]);
/** Rocket launch timeline (seconds after a satellite is destroyed): lift-off → deploy → done. */
const LAUNCH = { ignite: 0.25, liftoff: 0.5, deploy: 6.5, satIn: 0.9, end: 8.5 };
const SAT_DESTROYED_EVENT = "portfolio:satellite-destroyed";
const SAT_SCALE = 1.12; // satellites drawn 12% larger

const SATELLITES: { r: number; inc: number; node: number; speed: number; phase: number; kind: SatKind; color: string }[] = [
  { r: 1.0, inc: 0.95, node: 0.4, speed: 0.15, phase: 0, kind: "panel", color: "56,189,248" },
  { r: 1.14, inc: -0.45, node: 1.9, speed: -0.1, phase: 2.2, kind: "station", color: "224,242,254" },
  { r: 0.92, inc: 1.45, node: -0.7, speed: 0.19, phase: 4.1, kind: "weather", color: "52,211,153" },
  { r: 1.06, inc: 0.3, node: 2.8, speed: 0.12, phase: 1.1, kind: "dish", color: "251,191,36" },
  { r: 0.96, inc: -1.1, node: 0.9, speed: -0.16, phase: 3.3, kind: "scope", color: "167,139,250" },
  { r: 1.2, inc: 0.6, node: -1.8, speed: 0.08, phase: 5.2, kind: "relay", color: "244,114,182" },
  { r: 1.1, inc: -0.8, node: -0.3, speed: 0.11, phase: 0.6, kind: "radar", color: "251,146,60" },
  { r: 0.99, inc: 1.2, node: 2.2, speed: -0.13, phase: 2.7, kind: "broadband", color: "34,211,238" },
];

/** Twinkling city lights on the globe map (lat, lon). */
const CITY_LIGHTS: [number, number][] = [
  [40.71, -74.0], [37.77, -122.42], [43.65, -79.38], [19.43, -99.13], [-23.55, -46.63], [-34.6, -58.38],
  [48.86, 2.35], [52.52, 13.4], [55.75, 37.62], [41.01, 28.98], [30.04, 31.24], [6.52, 3.38], [-26.2, 28.05],
  [25.2, 55.27], [24.86, 67.0], [28.61, 77.2], [19.07, 72.87], [12.97, 77.59], [13.08, 80.27], [17.38, 78.48],
  [23.81, 90.41], [27.7, 85.32], [13.75, 100.5], [1.35, 103.82], [-6.2, 106.85], [22.32, 114.17], [31.23, 121.47],
  [39.9, 116.4], [37.57, 126.98], [35.68, 139.69], [14.6, 120.98], [-33.86, 151.2], [-37.81, 144.96], [-36.85, 174.76],
];
const CITIES = [
  { name: "Bengaluru", lat: 12.97, lon: 77.59 },
  { name: "Mumbai", lat: 19.07, lon: 72.87 },
  { name: "Delhi", lat: 28.61, lon: 77.2 },
  { name: "Singapore", lat: 1.35, lon: 103.82 },
  { name: "Dubai", lat: 25.2, lon: 55.27 },
  { name: "London", lat: 51.5, lon: -0.12 },
  { name: "Sydney", lat: -33.86, lon: 151.2 },
];

const SCENE_CAPTIONS = {
  portrait: { k: "portrait", title: "portrait.assemble()", text: "Hover to disturb the particles" },
  stack: { k: "stack", title: "stack.constellation", text: "Hover a group on the left to light its orbit" },
  experience: { k: "experience", title: "career.signal", text: "12+ years · 5 companies · broadcasting from Kolkata" },
  contact: { k: "contact", title: "beacon.online", text: "Remote · Hybrid · On-site anywhere in India" },
};

/* ════════════════════════════════════════════════════════════════════════════
 * Particle engine (HTML5 Canvas, no dependencies)
 * ════════════════════════════════════════════════════════════════════════════ */

/**
 * Portrait 3-stop depth gradient (12 steps):
 * indigo/violet shadows rgb(67,56,202) → electric blue midtones rgb(59,130,246) → sky-blue highlights rgb(186,230,253).
 */
const PORTRAIT_STOPS = [
  [67, 56, 202],
  [59, 130, 246],
  [186, 230, 253],
];
const PORTRAIT_TONE_STEPS = 12; // along the depth gradient
const PORTRAIT_BRIGHT_STEPS = 4; // along the original two-tone blue (75,155,225) → (147,210,255)
/** Share of the original bright/flat rendering mixed into the depth rendering (0 = pure depth, 1 = pure bright). */
const PORTRAIT_BRIGHT_MIX = 0.3;
const PORTRAIT_TONES = Array.from({ length: PORTRAIT_TONE_STEPS * PORTRAIT_BRIGHT_STEPS }, (_, k) => {
  const t = Math.floor(k / PORTRAIT_BRIGHT_STEPS) / (PORTRAIT_TONE_STEPS - 1);
  const t2 = (k % PORTRAIT_BRIGHT_STEPS) / (PORTRAIT_BRIGHT_STEPS - 1);
  const [a, b, u] = t < 0.5 ? [PORTRAIT_STOPS[0], PORTRAIT_STOPS[1], t / 0.5] : [PORTRAIT_STOPS[1], PORTRAIT_STOPS[2], (t - 0.5) / 0.5];
  const depth = [0, 1, 2].map((j) => a[j] + (b[j] - a[j]) * u);
  const bright = [75 + t2 * 72, 155 + t2 * 55, 225 + t2 * 30];
  const mix = depth.map((d, j) => Math.round(d * (1 - PORTRAIT_BRIGHT_MIX) + bright[j] * PORTRAIT_BRIGHT_MIX));
  return `rgb(${mix[0]},${mix[1]},${mix[2]})`;
});
const PORTRAIT_TONE0 = 8;

const PALETTE = ["#7c3aed", "#8b5cf6", "#a78bfa", "#818cf8", "#60a5fa", "#38bdf8", "#7dd3fc", "#bae6fd", ...PORTRAIT_TONES, "#22c55e", "#f87171"];
const TONE_YES = PALETTE.length - 2; // green — "yes" branch
const TONE_NO = PALETTE.length - 1; // red — "no" branch

type Pt = { x: number; y: number; z: number; ring: number; ang: number; rad: number; tone: number; alpha: number; size: number; tag: number };

type Model = {
  count: number;
  screen: boolean; // true = x/y already in canvas px (portrait)
  x: Float32Array; y: Float32Array; z: Float32Array;
  ring: Int8Array; ang: Float32Array; rad: Float32Array;
  tone: Uint8Array; alpha: Float32Array; size: Float32Array; tag: Int8Array;
  /** Portrait only: particle indices sorted by (tone, alpha bucket) so dots draw as a few batched arc paths. */
  order?: Uint32Array;
};

/** Normalised dot targets: x/y in 0..1 of the portrait box, r = dot radius (px), a = alpha, c = colour position 0..1. */
type PortraitSamples = {
  x: Float32Array; y: Float32Array; r: Float32Array; a: Float32Array; c: Float32Array; b: Float32Array;
  count: number; aspect: number;
};

const pt = (x: number, y: number, z: number, o: Partial<Pt> = {}): Pt => ({
  x, y, z, ring: -1, ang: 0, rad: 0, tone: 5, alpha: 0.9, size: 1.3, tag: -1, ...o,
});

function finalize(pts: Pt[], max: number, screen: boolean): Model {
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  const n = Math.min(pts.length, max);
  const m: Model = {
    count: n, screen,
    x: new Float32Array(n), y: new Float32Array(n), z: new Float32Array(n),
    ring: new Int8Array(n), ang: new Float32Array(n), rad: new Float32Array(n),
    tone: new Uint8Array(n), alpha: new Float32Array(n), size: new Float32Array(n), tag: new Int8Array(n),
  };
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    m.x[i] = p.x; m.y[i] = p.y; m.z[i] = p.z;
    m.ring[i] = p.ring; m.ang[i] = p.ang; m.rad[i] = p.rad;
    m.tone[i] = p.tone; m.alpha[i] = p.alpha; m.size[i] = p.size; m.tag[i] = p.tag;
  }
  return m;
}

const rand = (a = -1, b = 1) => a + Math.random() * (b - a);

/*
 * Stippled portrait — dot coordinates ported from the original standalone particle portrait:
 *  · regular grid (≈2px step on a 340×560 canvas → ~170 columns), each cell box-averaged
 *  · luminance threshold drops the dark navy background
 *
 * Depth shading (rendering only — coordinates unchanged), tuned between "flat & bright" and "too dark":
 *  · mild local-contrast relief (cell vs. blurred neighbourhood) so features read as form
 *  · one continuous roundness falloff over head + neck + chest (smooth union of two ellipses),
 *    so there is no brightness break between the face and the chest
 *  · soft gamma (1.6): shadows fall to indigo, midtones stay electric blue, highlights reach sky-blue
 *  · radius 0.6px (shadow) → 1.8px (highlight), 3-stop indigo → electric blue → sky-blue
 *  · dark hair/blazer dots keep a floor so the silhouette stays complete
 *  · cosine fade at the bottom of the chest
 */
const PORTRAIT_THRESHOLD = 0.11; // navy background averages ≈ 0.065
const PORTRAIT_GAMMA = 1.6;
const PORTRAIT_RELIEF = 0.8; // local-contrast strength
const PORTRAIT_FORM = 0.25; // edge falloff strength
const PORTRAIT_ALPHA_MIN = 0.2;
const PORTRAIT_R_MIN = 0.6;
const PORTRAIT_R_MAX = 1.8;
const PORTRAIT_REF_H = 700; // radii are in px for a ~700px-tall portrait; scaled for other sizes
const CHEST_FADE_START = 0.8;
const CHEST_FADE_END = 0.97;

/** Separable gaussian blur on a single-channel grid. */
function blurGrid(src: Float32Array, W: number, H: number, sigma: number) {
  const rad = Math.ceil(sigma * 2);
  const k = Array.from({ length: rad * 2 + 1 }, (_, i) => Math.exp(-((i - rad) ** 2) / (2 * sigma * sigma)));
  const ks = k.reduce((a, b) => a + b, 0);
  const tmp = new Float32Array(W * H);
  const out = new Float32Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let s = 0;
      for (let j = -rad; j <= rad; j++) s += src[y * W + Math.min(W - 1, Math.max(0, x + j))] * k[j + rad];
      tmp[y * W + x] = s / ks;
    }
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      let s = 0;
      for (let j = -rad; j <= rad; j++) s += tmp[Math.min(H - 1, Math.max(0, y + j)) * W + x] * k[j + rad];
      out[y * W + x] = s / ks;
    }
  return out;
}

/** Roundness: 0 at the centre of the bust, →1 toward its silhouette. Head and torso blend smoothly through the neck. */
function bustDistance(nx: number, ny: number) {
  const dh = ((nx - 0.5) / 0.26) ** 2 + ((ny - 0.43) / 0.33) ** 2;
  const dt = ((nx - 0.5) / 0.5) ** 2 + ((ny - 1.0) / 0.42) ** 2;
  const k = 0.35;
  return -k * Math.log(Math.exp(-dh / k) + Math.exp(-dt / k)); // smooth min
}

function samplePortrait(img: HTMLImageElement, cols: number): PortraitSamples {
  const W = cols;
  const H = Math.round((W * img.naturalHeight) / img.naturalWidth);
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.imageSmoothingEnabled = true;
  g.imageSmoothingQuality = "high"; // box-average each grid cell
  g.drawImage(img, 0, 0, W, H);
  const data = g.getImageData(0, 0, W, H).data;

  const lum = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) lum[i] = (0.3 * data[i * 4] + 0.59 * data[i * 4 + 1] + 0.11 * data[i * 4 + 2]) / 255;
  // Despeckle the mouth / beard area: a lone light speck inside the dark beard (two sit just under the lower lip)
  // would otherwise get the full local-contrast boost and turn into one of the brightest dots in the portrait.
  // Pull such specks (a cell, or a pair of cells, much brighter than everything around them) down to their
  // surroundings. Limited to this band so the catchlights in the eyes stay.
  {
    const src = lum.slice();
    for (let y = 1; y < H - 1; y++) {
      const ny = (y + 0.5) / H;
      if (ny < 0.45 || ny > 0.75) continue;
      for (let x = 1; x < W - 1; x++) {
        const l = src[y * W + x];
        let sum = 0, similar = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) {
            if (!dx && !dy) continue;
            const n = src[(y + dy) * W + x + dx];
            sum += n;
            if (n > l - 0.12) similar++;
          }
        const mean = sum / 8;
        if (similar <= 2 && l - mean > 0.18) lum[y * W + x] = mean + 0.08;
      }
    }
  }
  const soft = blurGrid(lum, W, H, 4 * (W / 170));

  // Pass 1: same cells as the original portrait; relief + roundness adjusted brightness per dot.
  const xs = new Float32Array(W * H), ys = new Float32Array(W * H), vs = new Float32Array(W * H);
  const raw = new Float32Array(W * H); // untouched cell luminance, for the original bright rendering
  let count = 0;
  for (let gy = 0; gy < H; gy++) {
    for (let gx = 0; gx < W; gx++) {
      const nx = (gx + 0.5) / W;
      const ny = (gy + 0.5) / H;
      // Skip the small sparkle watermark in the bottom-right corner.
      if (nx > 0.81 && nx < 0.92 && ny > 0.85 && ny < 0.95) continue;
      const l = lum[gy * W + gx];
      if (l < PORTRAIT_THRESHOLD) continue;
      let v = l + PORTRAIT_RELIEF * (l - soft[gy * W + gx]);
      v *= 1 - PORTRAIT_FORM * Math.pow(Math.min(1, Math.max(0, bustDistance(nx, ny))), 1.5);
      xs[count] = nx + ((Math.random() - 0.5) * 0.6) / W;
      ys[count] = ny + ((Math.random() - 0.5) * 0.6) / H;
      vs[count] = v;
      raw[count] = l;
      count++;
    }
  }

  // Pass 2: robust normalisation, then the soft gamma curve.
  const sorted = vs.slice(0, count).sort();
  const lo = sorted[Math.floor(count * 0.02)] ?? 0;
  const hi = sorted[Math.floor(count * 0.995)] ?? 1;
  const rs = new Float32Array(count), as = new Float32Array(count), cs = new Float32Array(count), bs = new Float32Array(count);
  const mix = PORTRAIT_BRIGHT_MIX;
  let kept = 0;
  for (let i = 0; i < count; i++) {
    const nx = xs[i], ny = ys[i];

    // Depth rendering (current look).
    const t = Math.min(1, Math.max(0, (vs[i] - lo) / Math.max(1e-6, hi - lo)));
    const gm = Math.pow(t, PORTRAIT_GAMMA);
    let alphaDepth = PORTRAIT_ALPHA_MIN + (1 - PORTRAIT_ALPHA_MIN) * gm;
    if (gm < 0.25) {
      if (ny < 0.22 && nx > 0.3 && nx < 0.8) alphaDepth = Math.max(alphaDepth, 0.45); // hair
      else if (ny < 0.52 && (nx < 0.3 || nx > 0.72)) alphaDepth = Math.max(alphaDepth, 0.4); // head sides
      else if (ny > 0.6 && ny < 0.9 && (nx < 0.42 || nx > 0.58)) alphaDepth = Math.max(alphaDepth, 0.4); // collar / blazer
      else if (ny > 0.55 && (nx < 0.22 || nx > 0.78)) alphaDepth = Math.max(alphaDepth, 0.35); // shoulders
    }
    const rDepth = PORTRAIT_R_MIN + (PORTRAIT_R_MAX - PORTRAIT_R_MIN) * gm;

    // Original bright rendering (positive shading straight from luminance).
    const tb = Math.min(1, Math.max(0, (raw[i] - 0.1) / 0.62));
    const sizeB = 0.25 + 0.7 * Math.min(1, Math.max(0, (tb - 0.22) / 0.78));
    let alphaBright = 0.04 + 0.93 * tb;
    if (sizeB < 0.55) {
      if (ny < 0.22 && nx > 0.3 && nx < 0.8) alphaBright = Math.max(alphaBright, 0.78);
      else if (ny < 0.52 && (nx < 0.3 || nx > 0.72)) alphaBright = Math.max(alphaBright, 0.72);
      else if (ny > 0.6 && ny < 0.9 && (nx < 0.42 || nx > 0.58)) alphaBright = Math.max(alphaBright, 0.68);
      else if (ny > 0.55 && (nx < 0.22 || nx > 0.78)) alphaBright = Math.max(alphaBright, 0.65);
      else alphaBright = Math.max(alphaBright, 0.38);
    }
    // Original radius was defined on a 560px-tall canvas; express it at the 700px reference.
    const rBright = Math.max(0.3, sizeB) * (PORTRAIT_REF_H / 560);

    let alpha = alphaDepth * (1 - mix) + alphaBright * mix;
    if (ny > CHEST_FADE_START) {
      const f = Math.min(1, (ny - CHEST_FADE_START) / (CHEST_FADE_END - CHEST_FADE_START));
      alpha *= 0.5 * (1 + Math.cos(Math.PI * f));
    }
    if (alpha < 0.015) continue;
    xs[kept] = nx;
    ys[kept] = ny;
    rs[kept] = rDepth * (1 - mix) + rBright * mix;
    as[kept] = alpha;
    cs[kept] = Math.pow(t, (PORTRAIT_GAMMA + 1) / 2);
    bs[kept] = (sizeB - 0.25) / 0.7;
    kept++;
  }
  return { x: xs, y: ys, r: rs, a: as, c: cs, b: bs, count: kept, aspect: W / H };
}

const ALPHA_BUCKETS = 16;

function buildPortrait(s: PortraitSamples | null, w: number, h: number, max: number, compact: boolean): Model {
  if (!s) return finalize([], max, true);
  let ph = h * (compact ? 0.62 : 0.88);
  let pw = ph * s.aspect;
  if (pw > w * 0.88) {
    pw = w * 0.88;
    ph = pw / s.aspect;
  }
  const ox = (w - pw) / 2;
  const oy = compact ? h * 0.06 : (h - ph) / 2;
  const scale = Math.min(1.15, Math.max(0.7, ph / PORTRAIT_REF_H));
  const pts: Pt[] = [];
  for (let i = 0; i < s.count; i++) {
    pts.push(
      pt(ox + s.x[i] * pw, oy + s.y[i] * ph, 0, {
        tone:
          PORTRAIT_TONE0 +
          Math.round(s.c[i] * (PORTRAIT_TONE_STEPS - 1)) * PORTRAIT_BRIGHT_STEPS +
          Math.round(s.b[i] * (PORTRAIT_BRIGHT_STEPS - 1)),
        alpha: s.a[i],
        size: s.r[i] * scale, // radius in px
      }),
    );
  }
  const m = finalize(pts, max, true);
  // Pre-sort by (tone, alpha bucket): dark dots first so highlights sit on top, few fill() calls.
  const key = (i: number) => m.tone[i] * ALPHA_BUCKETS + Math.min(ALPHA_BUCKETS - 1, Math.floor(m.alpha[i] * ALPHA_BUCKETS));
  m.order = Uint32Array.from({ length: m.count }, (_, i) => i).sort((a, b) => key(a) - key(b));
  return m;
}

function buildStack(max: number): Model {
  const pts: Pt[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < 260; i++) {
    const y = 1 - (i / 259) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * golden;
    const rr = 0.15 + rand(0, 0.02);
    pts.push(pt(Math.cos(a) * r * rr, y * rr, Math.sin(a) * r * rr, { tone: 6 + (i % 2), alpha: 0.9, size: 1.4, tag: 4 }));
  }
  RINGS.forEach((ring, k) => {
    const pathN = Math.round(160 + ring.r * 180);
    for (let i = 0; i < pathN; i++) {
      pts.push(pt(rand() * 0.008, rand() * 0.008, rand() * 0.008, {
        ring: k, ang: (i / pathN) * Math.PI * 2, rad: ring.r,
        tone: k % 2 ? 2 : 5, alpha: 0.5, size: 1.05, tag: k,
      }));
    }
    ring.nodes.forEach((_, j) => {
      for (let m = 0; m < 40; m++) {
        pts.push(pt(rand() * 0.035, rand() * 0.035, rand() * 0.035, {
          ring: k, ang: nodeAngle(k, j), rad: ring.r,
          tone: m % 3 ? 7 : 2, alpha: 1, size: 1.5, tag: k,
        }));
      }
    });
  });
  return finalize(pts, max, false);
}

/** Flow nodes are round icon badges of this radius (unit coords). */
const NODE_R = 0.125;

const edgeTone = (tag?: string) => (tag === "yes" ? TONE_YES : tag === "no" ? TONE_NO : 4);

/** Edge between two round nodes, trimmed to start and end at the circles' rims. */
function edgeEnds(a: FlowNode, b: FlowNode) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len, uy = dy / len;
  const gap = NODE_R + 0.015;
  return {
    x1: a.x + ux * gap, y1: a.y + uy * gap,
    x2: b.x - ux * gap, y2: b.y - uy * gap,
  };
}

function buildFlow(index: number, max: number): Model {
  const f = FLOWS[index];
  const pts: Pt[] = [];
  const line = (x1: number, y1: number, x2: number, y2: number, step: number, o: Partial<Pt>) => {
    const len = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.max(2, Math.round(len / step));
    for (let i = 0; i <= n; i++) {
      const u = i / n;
      pts.push(pt(x1 + (x2 - x1) * u + rand() * 0.003, y1 + (y2 - y1) * u + rand() * 0.003, rand() * 0.01, o));
    }
  };
  const rect = (x: number, y: number, w: number, h: number, step: number, o: Partial<Pt>) => {
    line(x, y, x + w, y, step, o);
    line(x + w, y, x + w, y + h, step, o);
    line(x + w, y + h, x, y + h, step, o);
    line(x, y + h, x, y, step, o);
  };
  // Browser-window wireframe
  rect(-1, -0.92, 2, 1.8, 0.03, { tone: 2, alpha: 0.35, size: 1, tag: 1 });
  line(-1, -0.76, 1, -0.76, 0.04, { tone: 2, alpha: 0.25, size: 1, tag: 1 });
  const byId = Object.fromEntries(f.nodes.map((n) => [n.id, n]));
  f.edges.forEach(([a, b, tag]) => {
    const e = edgeEnds(byId[a], byId[b]);
    line(e.x1, e.y1, e.x2, e.y2, 0.02, { tone: edgeTone(tag), alpha: 0.6, size: 1.1, tag: 2 });
  });
  f.nodes.forEach((n) => {
    // round badge outline
    const steps = 46;
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      pts.push(pt(n.x + Math.cos(a) * NODE_R, n.y + Math.sin(a) * NODE_R, rand() * 0.01, { tone: 6, alpha: 0.95, size: 1.3, tag: 0 }));
    }
  });
  return finalize(pts, max, false);
}

const GLOBE_R = 0.78;

/**
 * World land mask, 1° resolution (360 × 180, row 0 = 90°N, col 0 = 180°W), one bit per cell, base64.
 * Rasterised from Natural Earth 1:50m land (public domain) via world-atlas.
 */
const LAND_MASK_B64 =
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAfwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/P8/AGD//z8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8//+F/////3/5AAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAH8H/+//////8HAAAAAAAAADSAAQAAAB8AAAAAAAAAAAAAAAAAAAAAAAAAAPD//wf4//////8BAACAdT8AAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAB4+Jzn//D//////38AAACAewMAAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAIA4BHAyO0D8/////38AAAAAPAoAAAAAAAAAAAA4AAAAAAAAAAAAAAAAAAAAAFhAmPPVH4D//////z8AAAAAAAAAAAAA4AEAAAD8HwAAAAAAAAAAAAAAAAAAAAD/Az/fDwAA/P////8BAAAAAAAAAADABwAAwP//PwAA4FsAAAAAAAAAAAAAAAQMAAQQAAAA8P////8BAAAAAAAAAABwAAAA+P//FwAAAAAAAAAAAAAAAAAAAP8BxvMxfwAA8P///3cAAAAAAAAAAAAcAIDh//9/3IcLAAcAAAAAAAAAAAAAgN9/xy+8xwEA4P///zcAAAAAAAAAAAAGAJ7i//////8fAD4AAAAAAwAAAAAAAMf+D2L8/wsAoP///x0AAAAAAAAAAAAOAG9+//////8fef8HAAAAAADwTwAAAADwH/D4//8AwP7/fxEAAAAAANgHAAAAgN9/////////////DwAAAAD+//+Bvob/H9SBof8AwP7//w8AAAAAoP8PAAAAD9///////////////48/A8D///////8LD8jNA/wBgP///wAAAAAA6P//AwN6//79////////////////HwD///////9//+/vh/EPwP//BwAAAAAA8P//H/H//8///////////////////4Hw//////////+fAfw/wP//AQAAAAAA/v+fH/////P/////////////////8fD///////////9XAPwZgP8PANA/AAAA/+N/8P//////////////////////wAD4///////////Pw/gHAP4PAMA/AACA//F//v////////////////////8fAAP4///////////BAGAHAP4HAAADAACw//z///////////////////////9/AID//////////38AQ4AJAPwDAAAAAAD8P/7/////////////////////f/5fAMD//////////z8AwA8AAPgDAAAAAAD+H/z/////////////////////Mf8BAID/7/z//////x8AwD8AAMAAAAAAAAT+P7z+//////////////////9/wG8AAAD8AwD//////x8AwD8IAAAAAAAAAAC+P2D///////////////////91cAAAAACACwD4/////38AwP8eAAAAAAAAgAGcH/T//////////////////wEAOAAAAACADgDw/////38AgP8/AAAAAAAA4AMAX/T//////////////////wAAfgAAAAAwAABA//////8PgP8/AAAAAAAAgAFwHv7/////////////////PwAAfwAAAAAAAABA//////8/gP//AAAAAAAAgAPwAv7/////////////////DwAAPwAAAIAAAAAA/P//////8///AwAAAAAAcAcgcv//////////////////HwAAHwAAAAAAAACA/P//////4///DwAAAAAAPA7o/////////////////////wEADwAAAAAAAAAA8f//////4///DwAAAAAAPD/+/////////////////////wUAAwAAAAAAAAAA8P//////////FwAAAAAAAB///////////////////////wUAAwAAAAAAAAAAkP//////////CAAAAAAAgMD//////////////////////wwAAAAAAAAAAAAAYP////////8xLAAAAAAAAPT//////////////////////wwAAAAAAAAAAAAAAP///////38PfAAAAAAAgP///////////////////////wQAAAAAAAAAAAAAAP3///////8HUAAAAAAAAPz/////////////////////fwQAAAAAAAAAAAAAAP////////+XAAAAAAAAAPz////3/B/+////////////PwgAAAAAAAAAAAAAAP////////9/AAAAAAAAAPj//f9j/A/+////////////HwAAAAAAAAAAAAAAAP////////8MAAAAAAAAAPj/+P8B/Mf/////////////DwQAAAAAAAAAAAAAAP///////z8AAAAAAAAAcPzH4/8B8I//////////////Bx4AAAAAAAAAAAAAAP///////x8AAAAAAAAA+H+gw/8AwA/+//////////9/AAQAAAAAAAAAAAAAAP///////x8AAAAAAAAA+D8Ajv/w4B/8//////////8/AAAAAAAAAAAAAAAAAP///////wMAAAAAAAAA+B8wuA/+/z/+/////////98fAAMAAAAAAAAAAAAAAP///////wMAAAAAAAAA+E8wEIf//x/+/////////2cOAAMAAAAAAAAAAAAAAP7//////wEAAAAAgAAA+A8AEM7//x/8/////////wMOAAMAAAAAAAAAAAAAAPz//////wAAAAAAAAAA+AcABoT//x/8/////////zcYgAEAAAAAAAAAAAAAAPz//////wAAAAAAAAAAQOB/AAA2/////////////x8Y8AEAAAAAAAAAAAAAAPj//////wAAAAAAAAAAQPh/AAAA/////////////w8c/AAAAAAAAAAAAAAAAPj/////fwAAAAAAAAAA4P8/AAAA/////////////w+EGwAAAAAAAAAAAAAAAMD/////HwAAAAAAAAAA8P9/AACA/////////////x/EAwAAAAAAAAAAAAAAAID/////BwAAAAAAAAAA+P//BweA/////////////x+AAAAAAAAAAAAAAAAAAID9////BwAAAAAAAAAA/P//D3/A/////////////x9AAAAAAAAAAAAAAAAAAAD5////BwAAAAAAAAAA/P//f////////////////x8AAAAAAAAAAAAAAAAAAAD2/x8CBgAAAAAAAAAA/P/////v/4///////////z8AAAAAAAAAAAAAAAAAAAD0/wcABgAAAAAAAAAA/v///////4///////////z8AAAAAAAAAAAAAAAAAAADu/wcADgAAAAAAAACA//////8//x/+/////////x8AAAAAAAAAAAAAAAAAAACY/wcADAAAAAAAAADA//////8//z/g/////////w8AAAAAAAAAAAAAAAAAAACQ/wcACAAAAAAAAADg//////9//j+Av////////w8AAAAAAAAAAAAAAAAAAAAQ/wMAAAAAAAAAAADg//////9//n8YgP///////yMAAAAAAAAAAAAAAAAAAABA/gMAAAAAAAAAAADw////////+P9/AP///////xEAAAAAAAAAAAAAAAAAAAAA/AMAPQAAAAAAAADw////////+P//APz/////PxAAAAAAAAAAAAAAAAAAAAAA+AMIYAAAAAAAAAD4////////+f9/AOz/B///BAAAAAAAAAAAAAAAAAAAAAAA/AccgAEAAAAAAADw////////8f9/AOD/B/5/BAAAAAAAAAAAAAAAAQAAAAAA+A8eADgAAAAAAADw////////4f8/AOD/Afw/BgAAAAAAAAAAAAAAAAAAAAAA8J8OAPwAAAAAAADw////////4/8fAOD/APw/AgAAAAAAAAAAAAAAAAAAAAAAgP8PAAAAAAAAAADw////////x/8HAOB/APh/ADAAAAAAAAAAAAAAAAAAAAAAAP4PAAAAAAAAAADw////////h/8BAOA/AMz/ADAAAAAAAAAAAAAAAAAAAAAAAID/AAAAAAAAAAD4////////j/8AAMAPAMD/ARAAAAAAAAAAAAAAAAAAAAAAAAD/AQAAAAAAAAD4////////nx8AAMAPAMD/ATAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAD4////////vwcAAIAPAMD+AdAAAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAD4////////fwACAIAPAID8AQABAAAAAAAAAAAAAAAAAAAAAADAAEgAAAAAAADg////////f0AAAAAPAID4AUADAAAAAAAAAAAAAAAAAAAAAADAAe8TAAAAAADg/////////34AAAAPAEBwAAgAAAAAAAAAAAAAAAAAAAAAAAAAE+9/AAAAAADA/////////38AAAAXAEAgAAQCAAAAAAAAAAAAAAAAAAAAAAAAz///AAAAAACA/////////z8AAAASAMAAAIADAAAAAAAAAAAAAAAAAAAAAAAAyP//AQAAAAAA/////////z8AAAAwAIAAAAAHAAAAAAAAAAAAAAAAAAAAAAAAgP//AwAAAAAA/n///////x8AAAAwAAADAAMDAAAAAAAAAAAAAAAAAAAAAAAAgP//fwAAAAAA/A/+/////x8AAAAAAAgHgAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wAAAAAAEADk/////w8AAAAAADAGwAcAAAAAAAAAAAAAAAAAAAAAAAAAgP///wEAAAAAAADA/////wcAAAAAAGAG4AEAAAAAAAAAAAAAAAAAAAAAAAAAwP///wEAAAAAAADA/////wMAAAAAAMAM+AMQAAAAAAAAAAAAAAAAAAAAAAAA4P///wMAAAAAAADA/////wAAAAAAAIAL/gMQAAAAAAAAAAAAAAAAAAAAAAAA8P///wEAAAAAAADg////fwAAAAAAAIAH/uMQAAAAAAAAAAAAAAAAAAAAAAAA8P///w8AAAAAAADg////PwAAAAAAAAAX/gNIAQAAAAAAAAAAAAAAAAAAAAAA+P//f3cAAAAAAADg////PwAAAAAAAAAO/DkIAwAAAAAAAAAAAAAAAAAAAAAA+P///3sAAAAAAADA////HwAAAAAAAAB+/DkA8AEAAAAAAAAAAAAAAAAAAAAA+P////8fAAAAAACA////DwAAAAAAAAA8gChE/g8AAAAAAAAAAAAAAAAAAAAA+P////8/AAAAAAAA////BwAAAAAAAAA4AAAA8B8AAAAAAAAAAAAAAAAAAAAA+P//////AQAAAAAA////BwAAAAAAAAAwAAgAxD8NAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA////BwAAAAAAAADAAQAAhP+AAAAAAAAAAAAAAAAAAAAA8P//////AQAAAAAA/v//BwAAAAAAAACAHwCAwH8AAAAAAAAAAAAAAAAAAAAA4P//////AQAAAAAA/v//BwAAAAAAAAAAgN8EAMcAAAAAAAAAAAAAAAAAAAAAwP//////AAAAAAAA/v//DwAAAAAAAAAAAAgBAIAFAAAAAAAAAAAAAAAAAAAAwP//////AAAAAAAA/P//DwAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAgP////9/AAAAAAAA/P//DwAAAAAAAAAAAABAAQQgAAAAAAAAAAAAAAAAAAAAgP////8/AAAAAAAA/v//HyAAAAAAAAAAAACAHwQAAAAAgAAAAAAAAAAAAAAAAP////8fAAAAAAAA/v//HzAAAAAAAAAAAADADwwAAAAAAAAAAAAAAAAAAAAAAP////8fAAAAAAAA////HzAAAAAAAAAAAADMDxwAAAAAAAAAAAAAAAAAAAAAAP7///8fAAAAAAAA////HzwAAAAAAAAAAAD/Dx4AAAAAAAAAAAAAAAAAAAAAAPj///8fAAAAAAAA////Dz8AAAAAAAAAAID/vx4AAAiAAAAAQAAAAAAAAAAAAOD///8fAAAAAAAA////Ax8AAAAAAAAAAMD//z4AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA////AR8AAAAAAAAAAMD//z8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8AAAAAAAAAAOD///8AAAAAAAAAAAAAAAAAAAAAAMD///8PAAAAAAAA/v9/AB8gAAAAAAAAAPz///8BAAEAAAAAAAAAAAAAAAAAAMD///8HAAAAAAAA/P9/gA8AAAAAAAAAgP////8BAAIAAAAAAAAAAAAAAAAAAMD///8DAAAAAAAA/P//gA8AAAAAAAAAwP////8DAAAAAAAAAAAAAAAAAAAAAMD//38AAAAAAAAA/P9/AA8AAAAAAAAAwP////8HAAAAAAAAAAAAAAAAAAAAAOD//x8AAAAAAAAA+P9/AAcAAAAAAAAA4P////8PAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAIAAAAAAAAAwP////8fAAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA+P8fAAAAAAAAAAAA4P////8fAAAAAAAAAAAAAAAAAAAAAOD//w8AAAAAAAAA+P8fAAAAAAAAAAAAwP////8/AAAAAAAAAAAAAAAAAAAAAOD//wcAAAAAAAAA8P8PAAAAAAAAAAAAgP////8/AAAAAAAAAAAAAAAAAAAAAOD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wMAAAAAAAAA4P8HAAAAAAAAAAAAgP////8fAAAAAAAAAAAAAAAAAAAAAPD//wAAAAAAAAAAwP8DAAAAAAAAAAAAAP////8fAAAAAAAAAAAAAAAAAAAAAOD//wAAAAAAAAAAwP8BAAAAAAAAAAAAAP8D/P8PAAAAAAAAAAAAAAAAAAAAAPD/fQAAAAAAAAAAwH8AAAAAAAAAAAAAAP8A2P8HAAAAAAAAAAAAAAAAAAAAAPD/OwAAAAAAAAAAgAAAAAAAAAAAAAAAAAcA6P8HAAAAAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwP8DAAACAAAAAAAAAAAAAAAAAPj/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAEAAAAAAAAAAAAAAAAAPz/BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8DAAAIAAAAAAAAAAAAAAAAAPz/AwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGgAAAA4AAAAAAAAAAAAAAAAAPg/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAAAAAAAAAAAAAAAPw/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAAALAAAAAAAAAAAAAAAAAPgPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAOAAAIADAAAAAAAAAAAAAAAAAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAMABAAAAAAAAAAAAAAAAAPgHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHgAAAAAAAAAAAAAAAAAAP4BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAPwDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP0BAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANADAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAAAAAAAAAAMAfAAAAAAB/eADGPwAAQAAAAAAAAAAAAAAAAAAAAIADAAAAAAAAAAAAAAAAAOT/AQCA/////////w8AAAAAAAAAAAAAAAAAAAAAAAAWAAAAAAAAAAAAAAAA4P///wP4//////////8HAAAAAAAAAAAAAAAAAAAAALgfAAAAAAAAAAAAAABg8P///wH/////////////DwAAAAAAAAAAAAAAAAAAAGA/AAAAAAAAAAA4fwL+/////+H/////////////XwAAAAAAAAAAAAAAAAAAAPg+AAAAAAAA9/f///////////j//////////////38AAAAAAAAAAAAAAA4AAHh+AAAAAAAA////////////f/7//////////////x8AAAAAAAAAIAAAAP9/WPp/AAAAAADw/////////////////////////////wcAAAAAAAAAEeA3AP////9/AAAAAAD8////////////////////////////fwEAAAAAAID///////////8PAAAAAID+////////////////////////////PwAAAAAAAP7//////////z8AAAAAgP//////////////////////////////fwAAAADAH////////////wMAAAAA/P///////////////////////////////xwAAAAA////////////fAABAPwA/////////////////////////////////wcAAAAe4P///////////zAAAPwBwP//////////////////////////////DwAAAAAAwP///////////wD8wB8A+P//////////////////////////////HwAAAAAG/v////////////8HAAD8////////////////////////////////HwAAAAAA+P////////////8f8P///////////////////////////////////wEAAPjr/////////////////////////////////////////////////////38AfwD/////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////////";
let landBits: Uint8Array | null = null;
function isLand(lat: number, lon: number) {
  if (!landBits) landBits = Uint8Array.from(atob(LAND_MASK_B64), (ch) => ch.charCodeAt(0));
  const row = Math.min(179, Math.max(0, Math.floor(90 - lat)));
  const col = (((Math.floor(lon + 180) % 360) + 360) % 360);
  const i = row * 360 + col;
  return ((landBits[i >> 3] >> (i & 7)) & 1) === 1;
}

function latLon(lat: number, lon: number, r = GLOBE_R) {
  const p = (lat * Math.PI) / 180;
  const l = (lon * Math.PI) / 180;
  return { x: Math.cos(p) * Math.sin(l) * r, y: -Math.sin(p) * r, z: -Math.cos(p) * Math.cos(l) * r };
}

/** Great-circle arc from a to b lifted off the surface. */
function arcPoint(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }, u: number) {
  const dot = (a.x * b.x + a.y * b.y + a.z * b.z) / (GLOBE_R * GLOBE_R);
  const om = Math.acos(Math.min(1, Math.max(-1, dot)));
  const so = Math.sin(om) || 1;
  const ka = Math.sin((1 - u) * om) / so;
  const kb = Math.sin(u * om) / so;
  const lift = 1 + Math.sin(Math.PI * u) * (0.08 + 0.28 * (om / Math.PI));
  return { x: (a.x * ka + b.x * kb) * lift, y: (a.y * ka + b.y * kb) * lift, z: (a.z * ka + b.z * kb) * lift };
}

function buildGlobe(max: number, compact: boolean): Model {
  const pts: Pt[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  // Dense even sphere sampling; land points draw the dotted world map, a sparse set of ocean
  // points keeps the sphere's silhouette readable.
  const N = compact ? 11000 : 20000;
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const a = i * golden;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const lat = (Math.asin(-y) * 180) / Math.PI;
    const lon = (Math.atan2(x, -z) * 180) / Math.PI;
    if (isLand(lat, lon)) {
      pts.push(pt(x * GLOBE_R, y * GLOBE_R, z * GLOBE_R, {
        tone: 5 + ((Math.random() * 3) | 0), alpha: 0.85 + Math.random() * 0.15, size: 1.3, tag: 0,
      }));
    } else if (i % 9 === 0) {
      pts.push(pt(x * GLOBE_R, y * GLOBE_R, z * GLOBE_R, { tone: 1, alpha: 0.2, size: 0.9, tag: 3 }));
    }
  }
  // Tilted orbit ring
  for (let i = 0; i < 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    const x = Math.cos(a) * 1.02, z = Math.sin(a) * 1.02;
    pts.push(pt(x, z * 0.35, z, { tone: 1, alpha: 0.4, size: 1, tag: 2 }));
  }
  const home = latLon(HOME.lat, HOME.lon);
  CITIES.forEach((c) => {
    const b = latLon(c.lat, c.lon);
    for (let i = 0; i <= 34; i++) {
      const p = arcPoint(home, b, i / 34);
      pts.push(pt(p.x, p.y, p.z, { tone: 6, alpha: 0.6, size: 0.8, tag: 1 }));
    }
  });
  for (let i = 0; i < 50; i++) {
    pts.push(pt(home.x + rand() * 0.03, home.y + rand() * 0.03, home.z + rand() * 0.03, { tone: 7, alpha: 1, size: 1.6, tag: 1 }));
  }
  return finalize(pts, max, false);
}

/* Scratch outputs (avoid per-frame allocation) */
const Q = { x: 0, y: 0, z: 0 };
const P = { x: 0, y: 0, s: 1, d: 0 };

function ringPoint(k: number, a: number, rad: number, ox: number, oy: number, oz: number) {
  const R = RINGS[k];
  const x = Math.cos(a) * rad + ox;
  const y = oy;
  const z = Math.sin(a) * rad + oz;
  const ct = Math.cos(R.tilt), st = Math.sin(R.tilt);
  const y1 = y * ct - z * st;
  const z1 = y * st + z * ct;
  const cr = Math.cos(R.roll), sr = Math.sin(R.roll);
  Q.x = x * cr - y1 * sr;
  Q.y = x * sr + y1 * cr;
  Q.z = z1;
}

type View = { cy: number; sy: number; cx: number; sx: number; ox: number; oy: number; R: number };

function project(x: number, y: number, z: number, v: View) {
  const x1 = x * v.cy + z * v.sy;
  const z1 = -x * v.sy + z * v.cy;
  const y2 = y * v.cx - z1 * v.sx;
  const z2 = y * v.sx + z1 * v.cx;
  const s = 2.8 / (2.8 + z2);
  P.x = v.ox + x1 * v.R * s;
  P.y = v.oy + y2 * v.R * s;
  P.s = s;
  P.d = z2;
}

function makeSprite(color: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, color);
  grd.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return c;
}

/**
 * Right-side visual stage. One particle pool morphs between scenes; a second,
 * fully-cleared canvas draws crisp vector overlays (lines, labels, pulses).
 */
/**
 * The portrait waits behind the welcome popups: particles drift as a cloud until every popup on first
 * load has closed, then swirl in and assemble the photo so the visitor actually sees it happen.
 */
const portraitGate = { open: false, listeners: new Set<(instant: boolean) => void>() };
/** `instant`: the opening intro already flew its particles onto the face, so place the portrait formed. */
function openPortraitGate(instant = false) {
  if (portraitGate.open) return;
  portraitGate.open = true;
  portraitGate.listeners.forEach((fn) => fn(instant));
}
/** True while the full-screen opening intro plays; the page's own particles hold still underneath it. */
const intro = { running: false };
/**
 * While the intro's sand pours into the face, the page's (sharp, full-density) portrait is shown only below this
 * line (viewport y), which rises with the pour — so the face forms once, sharp, instead of a soft first pass that
 * then gets redrawn.
 */
const portraitReveal = { on: false, y: 0 };

function ParticleStage({ scene }: { scene: Scene }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const baseRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<Scene>(scene);
  const reduce = useReducedMotion();

  useEffect(() => {
    sceneRef.current = scene;
  }, [scene]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const base = baseRef.current;
    const over = overlayRef.current;
    if (!wrap || !base || !over) return;
    const ctx = base.getContext("2d")!;
    const octx = over.getContext("2d")!;
    const still = Boolean(reduce);

    const compact = window.innerWidth < 1024;
    // Grid columns follow the original portrait density (~170 cols on desktop); lighter on small screens.
    const PORTRAIT_COLS = window.innerWidth < 640 ? 100 : compact ? 120 : 170;
    const N = window.innerWidth < 640 ? 5600 : compact ? 7800 : 15200;
    const FREE_MIN = 260;
    const MAX_PTS = N - FREE_MIN;

    const px = new Float32Array(N), py = new Float32Array(N);
    const vx = new Float32Array(N), vy = new Float32Array(N);
    const ptone = new Uint8Array(N), pseed = new Float32Array(N);
    const drawA = new Float32Array(N), drawS = new Float32Array(N);

    let w = 0, h = 0;
    let portrait: PortraitSamples | null = null;
    let model: Model = finalize([], MAX_PTS, true);
    let key = "";
    let energy = 1;
    let blend = 0;
    let t = 0;
    let raf = 0;
    let last = performance.now();
    const mouse = { x: -9999, y: -9999, inside: false, nx: 0, ny: 0, tx: 0, ty: 0, lastX: 0, lastY: 0, lastSpawn: 0 };
    const ripples: { x: number; y: number; t0: number; k: number }[] = [];
    const sprites = [makeSprite("rgba(56,189,248,0.9)"), makeSprite("rgba(167,139,250,0.9)")];
    const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains-mono").trim() || "monospace";

    const buildFor = (s: Scene): Model => {
      switch (s.kind) {
        case "portrait":
          // centred in the panel / mobile band; held back (empty) until the welcome popups close
          return buildPortrait(portraitGate.open ? portrait : null, w, h, MAX_PTS, false);
        case "stack":
          return buildStack(MAX_PTS);
        case "flow":
          return buildFlow(s.project, MAX_PTS);
        case "globe":
          return buildGlobe(MAX_PTS, compact);
      }
    };

    const remodel = (kick: boolean) => {
      model = buildFor(sceneRef.current);
      if (kick) {
        energy = still ? 0 : 1;
        blend = still ? 1 : 0;
      }
    };

    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const first = w === 0;
      w = Math.max(1, r.width);
      h = Math.max(1, r.height);
      for (const c of [base, over]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      octx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (first) {
        for (let i = 0; i < N; i++) {
          // Start as a drifting cloud around the edges so particles swirl in.
          const a = Math.random() * Math.PI * 2;
          const rr = Math.max(w, h) * rand(0.35, 0.75);
          px[i] = w / 2 + Math.cos(a) * rr;
          py[i] = h / 2 + Math.sin(a) * rr;
          ptone[i] = (Math.random() * 8) | 0;
          pseed[i] = Math.random();
        }
      }
      if (sceneRef.current.kind === "portrait") remodel(false);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(wrap);
    resize();

    const img = new Image();
    img.decoding = "async";
    img.src = "/profile.webp"; // 340px source is plenty for ≤170 sample columns (25 KB instead of 448 KB)
    img.onload = () => {
      portrait = samplePortrait(img, PORTRAIT_COLS);
      if (sceneRef.current.kind === "portrait" && portraitGate.open) remodel(true);
    };
    const onGate = (instant: boolean) => {
      if (sceneRef.current.kind !== "portrait") return;
      remodel(true);
      if (instant && !still && model.count) {
        // The intro's particles have just landed on the face: start formed, no swirl.
        for (let i = 0; i < model.count; i++) {
          px[i] = model.x[i];
          py[i] = model.y[i];
          vx[i] = 0;
          vy[i] = 0;
        }
        energy = 0;
        blend = 1;
      }
    };
    portraitGate.listeners.add(onGate);

    // Drag-to-rotate for the globe (desktop, where the graphics panel is exposed). After the visitor
    // lets go and stays idle for a moment, the globe eases back to its home orientation.
    const globeDrag = { active: false, x0: 0, y0: 0, yaw0: 0, pitch0: 0, yaw: 0, pitch: 0, vyaw: 0, lastX: 0, lastMoveAt: 0, releasedAt: -1e9 };
    const lastTap = { sat: -1, at: 0 };
    const canDragGlobe = () => sceneRef.current.kind === "globe" && !compact && !still;

    const onMove = (e: PointerEvent) => {
      const r = over.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (globeDrag.active) {
        // Rotation angle runs opposite to screen motion, so subtract: dragging right turns the surface right.
        globeDrag.yaw = globeDrag.yaw0 - (x - globeDrag.x0) * 0.0065;
        globeDrag.pitch = Math.max(-0.9, Math.min(0.9, globeDrag.pitch0 + (y - globeDrag.y0) * 0.005));
        // Per-frame spin speed for a gentle coast after release, capped so a fast flick can't spin the globe away.
        globeDrag.vyaw = Math.max(-0.04, Math.min(0.04, -(x - globeDrag.lastX) * 0.0065));
        globeDrag.lastMoveAt = performance.now();
        globeDrag.lastX = x;
      }
      mouse.inside = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
      mouse.x = x;
      mouse.y = y;
      mouse.tx = Math.max(-1, Math.min(1, (x / r.width - 0.5) * 2));
      mouse.ty = Math.max(-1, Math.min(1, (y / r.height - 0.5) * 2));
      const now = performance.now();
      const moved = Math.hypot(x - mouse.lastX, y - mouse.lastY);
      if (mouse.inside && !still && !globeDrag.active && moved > 26 && now - mouse.lastSpawn > 220) {
        ripples.push({ x, y, t0: now, k: 0.55 });
        if (ripples.length > 6) ripples.shift();
        mouse.lastSpawn = now;
      }
      mouse.lastX = x;
      mouse.lastY = y;
    };
    const onDown = (e: PointerEvent) => {
      const r = over.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (still || x < 0 || y < 0 || x > r.width || y > r.height) return;
      // Double-click / double-tap on a satellite destroys it (globe scene only).
      if (sceneRef.current.kind === "globe" && e.target === over) {
        const now = performance.now();
        const hit = satHit.findIndex((h) => h.ok && Math.hypot(h.x - x, h.y - y) < h.r);
        if (hit >= 0 && hit === lastTap.sat && now - lastTap.at < 400) {
          destroyQueue.push(hit);
          lastTap.sat = -1;
          e.preventDefault();
          return;
        }
        lastTap.sat = hit;
        lastTap.at = now;
      }
      if (canDragGlobe() && e.target === over) {
        e.preventDefault(); // no text selection while dragging
        Object.assign(globeDrag, {
          active: true, x0: x, y0: y, lastX: x, vyaw: 0, yaw0: globeDrag.yaw, pitch0: globeDrag.pitch,
        });
        return;
      }
      ripples.push({ x, y, t0: performance.now(), k: 1.4 });
      if (ripples.length > 6) ripples.shift();
    };
    const onUp = () => {
      if (!globeDrag.active) return;
      globeDrag.active = false;
      globeDrag.releasedAt = performance.now();
      if (globeDrag.releasedAt - globeDrag.lastMoveAt > 80) globeDrag.vyaw = 0; // pointer had stopped: no coast
    };
    const onLeave = () => {
      mouse.inside = false;
      mouse.tx = 0;
      mouse.ty = 0;
      onUp();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);

    const viewFor = (s: Scene): View => {
      const mx = mouse.nx, my = mouse.ny;
      let ry = 0, rx = 0, R = Math.min(w, h) * 0.44;
      const oy = h / 2;
      if (s.kind === "stack") {
        ry = t * 0.08 + mx * 0.5;
        rx = -1.1 + my * 0.25;
      } else if (s.kind === "flow") {
        ry = Math.sin(t * 0.35) * 0.1 + mx * 0.3;
        rx = -0.3 + my * 0.15;
        R = Math.min(w * 0.45, h * 0.5);
      } else if (s.kind === "globe") {
        ry = (HOME.lon * Math.PI) / 180 + 0.22 + Math.sin(t * 0.15) * 0.35 + mx * 0.2 + globeDrag.yaw;
        rx = ((HOME.lat * Math.PI) / 180) * 0.8 + my * 0.25 + globeDrag.pitch;
        R = Math.min(w, h) * 0.46;
      }
      return { cy: Math.cos(ry), sy: Math.sin(ry), cx: Math.cos(rx), sx: Math.sin(rx), ox: w / 2, oy, R };
    };

    /* ─── overlay drawing ─── */

    const label = (text: string, x: number, y: number, size: number, color: string, weight = 500, align: CanvasTextAlign = "center") => {
      octx.font = `${weight} ${size}px ${mono}`;
      octx.textAlign = align;
      octx.fillStyle = color;
      octx.fillText(text, x, y);
    };

    const iconPaths = new Map<string, Path2D>();
    /** Draw a 24×24 icon centred at (x, y) with the given pixel size. */
    const drawIcon = (name: string, x: number, y: number, size: number, color: string) => {
      const icon = STACK_ICONS[name];
      if (!icon) return;
      let path = iconPaths.get(name);
      if (!path) {
        path = new Path2D(icon.d);
        iconPaths.set(name, path);
      }
      octx.save();
      octx.translate(x - size / 2, y - size / 2);
      octx.scale(size / 24, size / 24);
      if (icon.stroke) {
        octx.strokeStyle = color;
        octx.lineWidth = 2;
        octx.lineCap = "round";
        octx.lineJoin = "round";
        octx.stroke(path);
      } else {
        octx.fillStyle = color;
        octx.fill(path);
      }
      octx.restore();
    };

    const drawStackOverlay = (v: View, group: number) => {
      project(0, 0, 0, v);
      const cx0 = P.x, cy0 = P.y;
      const nodes: { x: number; y: number; s: number; d: number; text: string; k: number; j: number }[] = [];
      RINGS.forEach((ring, k) => {
        ring.nodes.forEach((text, j) => {
          ringPoint(k, nodeAngle(k, j) + t * ring.speed, ring.r, 0, 0, 0);
          project(Q.x, Q.y, Q.z, v);
          nodes.push({ x: P.x, y: P.y, s: P.s, d: P.d, text, k, j });
        });
      });
      nodes.sort((a, b) => b.d - a.d);
      octx.lineWidth = 1;
      for (const n of nodes) {
        const on = group === n.k;
        const dim = group >= 0 && !on;
        octx.strokeStyle = on ? "rgba(167,139,250,0.6)" : `rgba(56,189,248,${dim ? 0.05 : 0.13})`;
        octx.beginPath();
        octx.moveTo(cx0, cy0);
        octx.lineTo(n.x, n.y);
        octx.stroke();
        // Data packet travelling along the spoke
        const u = (t * 0.45 + n.j * 0.17 + n.k * 0.31) % 1;
        octx.fillStyle = on ? "rgba(196,181,253,0.95)" : "rgba(125,211,252,0.7)";
        octx.beginPath();
        octx.arc(cx0 + (n.x - cx0) * u, cy0 + (n.y - cy0) * u, on ? 2.2 : 1.5, 0, Math.PI * 2);
        octx.fill();
      }
      for (const n of nodes) {
        const on = group === n.k;
        const depthA = Math.max(0.5, Math.min(1, 0.95 - n.d * 0.4));
        const a = (group >= 0 && !on ? 0.4 : 1) * depthA;
        // Icon badge: dark disc + thin theme ring, logo inside, name underneath.
        const br = (compact ? 15 : 20) * n.s * (on ? 1.12 : 1);
        octx.globalAlpha = blend * a;
        octx.fillStyle = "rgba(5,7,13,0.88)";
        octx.beginPath();
        octx.arc(n.x, n.y, br, 0, Math.PI * 2);
        octx.fill();
        octx.lineWidth = on ? 1.4 : 1;
        octx.strokeStyle = on ? "rgba(167,139,250,0.95)" : "rgba(125,211,252,0.8)";
        octx.stroke();
        if (on) {
          octx.strokeStyle = "rgba(167,139,250,0.35)";
          octx.beginPath();
          octx.arc(n.x, n.y, br + 5 * n.s, 0, Math.PI * 2);
          octx.stroke();
        }
        drawIcon(n.text, n.x, n.y, br * 1.2, on ? "#ede9fe" : "#f0f9ff");
        octx.globalAlpha = blend;
        label(n.text, n.x, n.y + br + 13 * n.s, Math.round((compact ? 10 : 12) * n.s), `rgba(226,232,240,${a * 0.95})`, on ? 600 : 500);
      }
      const coreOn = group === 4;
      const ci = compact ? 20 : 26;
      const iconY = cy0 + v.R * 0.26 - (compact ? 26 : 33);
      octx.globalAlpha = blend;
      drawIcon("React.js", cx0 - ci * 0.75, iconY, ci, coreOn ? "#c4b5fd" : "#7dd3fc");
      drawIcon("Next.js", cx0 + ci * 0.75, iconY, ci, coreOn ? "#c4b5fd" : "#f8fafc");
      label(CORE_LABEL, cx0, cy0 + v.R * 0.26, compact ? 11 : 13, coreOn ? "#c4b5fd" : "#f8fafc", 700);
      label("core expertise", cx0, cy0 + v.R * 0.26 + 14, compact ? 9 : 10, "rgba(148,163,184,0.9)");
    };

    /**
     * Red Belt workflow run, looping every FLOW_CYCLE seconds:
     *  trigger fires ("+1 contact") → signal to the filter → splits down the green "yes" and red "no"
     *  paths → each email node sends (mail icon flies out and fades) → signal to SMS → SMS icon flies out.
     */
    const FLOW_CYCLE = 6;
    const drawScriptedFlow = (v: View, f: FlowSpec) => {
      const byId = Object.fromEntries(f.nodes.map((n) => [n.id, n]));
      const ph = still ? 0.55 : (t % FLOW_CYCLE) / FLOW_CYCLE;
      const seg = (a: number, b: number) => (ph < a || ph > b ? -1 : (ph - a) / (b - a));
      const ease = (u: number) => 1 - Math.pow(1 - u, 3);
      const branchColor = (tag?: string) =>
        tag === "yes" ? "34,197,94" : tag === "no" ? "248,113,113" : "125,211,252";

      // Timeline windows (fractions of the cycle)
      const TRIGGER = [0, 0.16];
      const TO_FILTER = [0.12, 0.27];
      const FILTER = [0.26, 0.34];
      const TO_EMAIL = [0.33, 0.49];
      const EMAIL = [0.48, 0.66];
      const TO_SMS = [0.6, 0.75];
      const SMS = [0.74, 0.92];

      const dot = (x: number, y: number, rgb: string) => {
        octx.fillStyle = `rgba(${rgb},0.28)`;
        octx.beginPath();
        octx.arc(x, y, 7, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = `rgb(${rgb})`;
        octx.beginPath();
        octx.arc(x, y, 3, 0, Math.PI * 2);
        octx.fill();
      };

      // Edges: yes path green, no path red (filter → first node only); everything else default.
      const edgePts = f.edges.map(([a, b, tag]) => {
        const e = edgeEnds(byId[a], byId[b]);
        project(e.x1, e.y1, 0, v);
        const x1 = P.x, y1 = P.y;
        project(e.x2, e.y2, 0, v);
        const x2 = P.x, y2 = P.y;
        const rgb = branchColor(tag);
        octx.strokeStyle = tag ? `rgba(${rgb},0.85)` : "rgba(56,189,248,0.4)";
        octx.lineWidth = tag ? 1.8 : 1.2;
        octx.beginPath();
        octx.moveTo(x1, y1);
        octx.lineTo(x2, y2);
        octx.stroke();
        return { a, b, tag, x1, y1, x2, y2, rgb, mux: (e.x1 + e.x2) / 2, muy: (e.y1 + e.y2) / 2 };
      });

      // Travelling signals
      for (const e of edgePts) {
        let u = -1;
        if (e.a === "t") u = seg(TO_FILTER[0], TO_FILTER[1]);
        else if (e.a === "f") u = seg(TO_EMAIL[0], TO_EMAIL[1]);
        else u = seg(TO_SMS[0], TO_SMS[1]);
        if (u >= 0) {
          const k = ease(u);
          dot(e.x1 + (e.x2 - e.x1) * k, e.y1 + (e.y2 - e.y1) * k, e.tag ? e.rgb : "224,242,254");
        }
        if (e.tag) planeTag(v, e.mux, e.muy, e.tag, e.rgb, true);
      }

      // Nodes
      const nodeActive = (id: string) => {
        if (id === "t") return seg(TRIGGER[0], TRIGGER[1]);
        if (id === "f") return seg(FILTER[0], FILTER[1]);
        if (id.startsWith("e")) return seg(EMAIL[0], EMAIL[1]);
        return seg(SMS[0], SMS[1]);
      };
      for (const n of f.nodes) {
        const act = nodeActive(n.id);
        const glow = act >= 0 ? Math.sin(Math.PI * act) : 0;
        drawFlowNode(v, n, glow);
        const iconSize = compact ? 24 : 30;

        // Trigger fired: expanding outline + "+1 contact" chip rising off the node (both on the plane).
        if (n.id === "t" && act >= 0) {
          const grow = (6 + act * 18) / v.R;
          planeCircle(v, n.x, n.y, NODE_R + grow);
          octx.strokeStyle = `rgba(34,211,238,${(1 - act) * 0.7})`;
          octx.lineWidth = 1.5;
          octx.stroke();
          const chipUy = n.y - NODE_R - (16 + act * 18) / v.R;
          octx.globalAlpha = blend * Math.sin(Math.PI * act);
          planeRect(v, n.x, chipUy, 56 / v.R, 10 / v.R);
          octx.fillStyle = "rgba(34,197,94,0.16)";
          octx.fill();
          octx.strokeStyle = "rgba(34,197,94,0.8)";
          octx.lineWidth = 1;
          octx.stroke();
          planeText(v, "+1 contact added", n.x, chipUy, compact ? 9 : 10.5, "#86efac", 600, "center");
          octx.globalAlpha = blend;
        }

        // Sent: the channel icon flies out of the node and fades away (moving across the plane).
        const sending = n.id.startsWith("e") || n.id.startsWith("s") ? act : -1;
        if (sending >= 0 && n.icon) {
          const side = n.x < 0 ? -1 : 1;
          const k = ease(sending);
          const startUx = n.x;
          const fx = startUx + side * k * ((compact ? 50 : 80) / v.R);
          const fy = n.y - k * ((compact ? 34 : 52) / v.R);
          octx.globalAlpha = blend * (1 - sending);
          planeIcon(v, n.icon, fx, fy, iconSize * (1 + 0.35 * k), n.icon === "flow:mail" ? "#bae6fd" : "#c4b5fd");
          octx.globalAlpha = blend;
        }
      }
    };

    /**
     * Text laid on the tilted z=0 plane: the local projection of the plane's x/y axes at (ux, uy)
     * becomes the text transform, so the text skews, scales and moves exactly with the window.
     * Font size is in px at plane scale; text is shrunk to fit `maxW` (plane px) when given.
     */
    /** Run `draw` in the local coordinate frame of the tilted plane at (ux, uy): 1 unit = 1 plane px. */
    const onPlane = (v: View, ux: number, uy: number, draw: () => void) => {
      const e = 0.02;
      project(ux, uy, 0, v);
      const ox = P.x, oy = P.y;
      project(ux + e, uy, 0, v);
      const ax = (P.x - ox) / (e * v.R), ay = (P.y - oy) / (e * v.R);
      project(ux, uy + e, 0, v);
      const bx = (P.x - ox) / (e * v.R), by = (P.y - oy) / (e * v.R);
      octx.save();
      octx.transform(ax, ay, bx, by, ox, oy);
      draw();
      octx.restore();
    };

    const planeText = (
      v: View, text: string, ux: number, uy: number, size: number, color: string,
      weight = 500, align: CanvasTextAlign = "left", maxW?: number, dy = 0,
    ) => {
      onPlane(v, ux, uy, () => {
        octx.font = `${weight} ${size}px ${mono}`;
        if (maxW) {
          const wNow = octx.measureText(text).width;
          if (wNow > maxW) octx.font = `${weight} ${Math.max(7, (size * maxW) / wNow)}px ${mono}`;
        }
        octx.textAlign = align;
        octx.textBaseline = "middle";
        octx.fillStyle = color;
        octx.fillText(text, 0, dy);
      });
    };

    /** Icon drawn flat on the tilted plane, centred at (ux, uy). */
    const planeIcon = (v: View, name: string, ux: number, uy: number, size: number, color: string) => {
      onPlane(v, ux, uy, () => drawIcon(name, 0, 0, size, color));
    };

    /** Circle on the plane (unit coords), returned as a path ready to fill/stroke. */
    const planeCircle = (v: View, cx: number, cy: number, r: number) => {
      octx.beginPath();
      for (let i = 0; i <= 36; i++) {
        const a = (i / 36) * Math.PI * 2;
        project(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 0, v);
        if (i === 0) octx.moveTo(P.x, P.y);
        else octx.lineTo(P.x, P.y);
      }
      octx.closePath();
    };

    /** One round flow node: dark badge, glowing rim when active, big icon, a short label underneath. */
    const drawFlowNode = (v: View, n: FlowNode, glow: number) => {
      if (glow > 0) {
        planeCircle(v, n.x, n.y, NODE_R + (6 + glow * 6) / v.R);
        octx.fillStyle = `rgba(167,139,250,${0.12 * glow})`;
        octx.fill();
      }
      planeCircle(v, n.x, n.y, NODE_R);
      octx.fillStyle = "rgba(11,16,32,0.86)";
      octx.fill();
      octx.strokeStyle = glow > 0 ? `rgba(167,139,250,${0.5 + 0.5 * glow})` : "rgba(125,211,252,0.45)";
      octx.lineWidth = 1.2 + glow * 1.2;
      octx.stroke();
      const iconSize = (compact ? 24 : 30) * (1 + 0.08 * glow);
      if (n.icon) planeIcon(v, n.icon, n.x, n.y, iconSize, glow > 0 ? "#ede9fe" : "#7dd3fc");
      const labelGap = compact ? 11 : 13;
      planeText(v, n.label, n.x, n.labelUp ? n.y - NODE_R : n.y + NODE_R, compact ? 10 : 11.5, glow > 0 ? "#ede9fe" : "#cbd5e1", 600, "center", undefined, n.labelUp ? -labelGap : labelGap);
    };

    /** Axis-aligned rectangle on the plane (unit coords), returned as a path ready to fill/stroke. */
    const planeRect = (v: View, cx: number, cy: number, hwU: number, hhU: number) => {
      octx.beginPath();
      ([[cx - hwU, cy - hhU], [cx + hwU, cy - hhU], [cx + hwU, cy + hhU], [cx - hwU, cy + hhU]] as const).forEach(([x, y], i) => {
        project(x, y, 0, v);
        if (i === 0) octx.moveTo(P.x, P.y);
        else octx.lineTo(P.x, P.y);
      });
      octx.closePath();
    };

    /** Small branch tag ("yes", "no", "1", …) sitting on an edge's midpoint, on the plane. */
    const planeTag = (v: View, ux: number, uy: number, text: string, rgb: string, bordered: boolean) => {
      planeRect(v, ux, uy, 16 / v.R, 9 / v.R);
      octx.fillStyle = "rgba(5,7,13,0.9)";
      octx.fill();
      if (bordered) {
        octx.strokeStyle = `rgba(${rgb},0.7)`;
        octx.lineWidth = 1;
        octx.stroke();
      }
      planeText(v, text, ux, uy, compact ? 9 : 10.5, `rgb(${rgb})`, 700, "center");
    };

    const drawFlowOverlay = (v: View, index: number) => {
      const f = FLOWS[index];
      const poly = (pts: [number, number][]) => {
        octx.beginPath();
        pts.forEach(([x, y], i) => {
          project(x, y, 0, v);
          if (i === 0) octx.moveTo(P.x, P.y);
          else octx.lineTo(P.x, P.y);
        });
        octx.closePath();
      };
      // Window chrome
      poly([[-1, -0.92], [1, -0.92], [1, 0.88], [-1, 0.88]]);
      octx.fillStyle = "rgba(11,16,32,0.25)";
      octx.fill();
      ["#f87171", "#fbbf24", "#4ade80"].forEach((c, i) => {
        project(-0.94 + i * 0.045, -0.84, 0, v);
        octx.fillStyle = c;
        octx.globalAlpha = blend * 0.7;
        octx.beginPath();
        octx.arc(P.x, P.y, 3 * P.s, 0, Math.PI * 2);
        octx.fill();
        octx.globalAlpha = blend;
      });
      // Title bar text is drawn *on the window plane* so it tilts and moves with the window.
      const titleSize = compact ? 9 : 11;
      const liveSize = compact ? 9 : 10;
      octx.font = `600 ${liveSize}px ${mono}`;
      const liveW = octx.measureText("live").width;
      // Title spans from just after the traffic lights to just before the "live" tag.
      const titleMaxW = (1.66 * v.R) - liveW - 28;
      planeText(v, `${f.url} — ${f.title}`, -0.8, -0.84, titleSize, "rgba(148,163,184,0.95)", 500, "left", titleMaxW);
      planeText(v, "live", 0.95, -0.84, liveSize, "rgba(134,239,172,0.95)", 600, "right");
      project(0.95 - (liveW + 9) / v.R, -0.84, 0, v);
      octx.fillStyle = "#22c55e";
      octx.beginPath();
      octx.arc(P.x, P.y, 3 * P.s, 0, Math.PI * 2);
      octx.fill();

      if (f.script) {
        drawScriptedFlow(v, f);
        return;
      }

      const byId = Object.fromEntries(f.nodes.map((n) => [n.id, n]));
      const activeNode = Math.floor(t * 0.7) % f.nodes.length;
      f.edges.forEach(([a, b, tag], ei) => {
        const e = edgeEnds(byId[a], byId[b]);
        project(e.x1, e.y1, 0, v);
        const x1 = P.x, y1 = P.y;
        project(e.x2, e.y2, 0, v);
        const x2 = P.x, y2 = P.y;
        octx.strokeStyle = "rgba(56,189,248,0.35)";
        octx.lineWidth = 1.2;
        octx.beginPath();
        octx.moveTo(x1, y1);
        octx.lineTo(x2, y2);
        octx.stroke();
        for (let k = 0; k < 2; k++) {
          const u = (t * 0.4 + k * 0.5 + ei * 0.17) % 1;
          const x = x1 + (x2 - x1) * u, y = y1 + (y2 - y1) * u;
          octx.fillStyle = "rgba(167,139,250,0.25)";
          octx.beginPath();
          octx.arc(x, y, 6, 0, Math.PI * 2);
          octx.fill();
          octx.fillStyle = "#e0f2fe";
          octx.beginPath();
          octx.arc(x, y, 2.2, 0, Math.PI * 2);
          octx.fill();
        }
        if (tag) planeTag(v, (e.x1 + e.x2) / 2, (e.y1 + e.y2) / 2, tag, "196,181,253", false);
      });
      f.nodes.forEach((n, ni) => {
        const on = ni === activeNode;
        const glow = on ? 0.6 + 0.4 * Math.sin(t * 4) : 0;
        drawFlowNode(v, n, Math.max(0, glow));
      });
    };

    /* ─── Satellite game: double-click a satellite to destroy it; a rocket lifts off from the far side to replace it ─── */
    type V3 = { x: number; y: number; z: number };
    type Launch = { sat: number; t0: number; pad: V3; c1: V3; c2: V3; end: V3; dir: V3 };
    const pads = LAUNCH_PADS.map(([la, lo]) => latLon(la, lo));
    const launches: Launch[] = [];
    const explosions: { x: number; y: number; z: number; t0: number; color: string; seed: number }[] = [];
    const destroyQueue: number[] = []; // filled by the double-click handler, handled in the next globe frame
    const satHit = SATELLITES.map(() => ({ x: 0, y: 0, r: 0, ok: false })); // last drawn screen position, for hit-testing
    const phaseOff = SATELLITES.map(() => 0); // shifts a satellite along its orbit after a re-launch
    let lastGlobeT = -99;
    const aim = { on: false, x: 0, y: 0, t: 0, lock: -1, lastFire: 0, flash: -9, fx: 0, fy: 0 }; // hand-gesture crosshair
    const smoke: { x: number; y: number; z: number; t0: number }[] = [];
    const W3: V3 = { x: 0, y: 0, z: 0 };
    const B3: V3 = { x: 0, y: 0, z: 0 };
    /** Satellite position on its tilted orbit, in globe space. */
    const orbitXYZ = (o: (typeof SATELLITES)[number], th: number, out: V3) => {
      const x0 = Math.cos(th) * o.r, z0 = Math.sin(th) * o.r;
      const y1 = -z0 * Math.sin(o.inc), z1 = z0 * Math.cos(o.inc);
      const cn = Math.cos(o.node), sn = Math.sin(o.node);
      out.x = x0 * cn + z1 * sn;
      out.y = y1;
      out.z = -x0 * sn + z1 * cn;
    };
    const norm = (a: V3, r: number): V3 => {
      const l = Math.hypot(a.x, a.y, a.z) || 1;
      return { x: (a.x / l) * r, y: (a.y / l) * r, z: (a.z / l) * r };
    };
    /** Ascent curve: straight up off the pad, then pitching over into the orbit point. */
    const bez = (L: Launch, u: number, out: V3) => {
      const a = 1 - u;
      const k0 = a * a * a, k1 = 3 * a * a * u, k2 = 3 * a * u * u, k3 = u * u * u;
      out.x = k0 * L.pad.x + k1 * L.c1.x + k2 * L.c2.x + k3 * L.end.x;
      out.y = k0 * L.pad.y + k1 * L.c1.y + k2 * L.c2.y + k3 * L.end.y;
      out.z = k0 * L.pad.z + k1 * L.c1.z + k2 * L.c2.z + k3 * L.end.z;
    };
    /** Rocket glyph, nose towards -y (~22 px long). */
    const drawRocket = (flame: number) => {
      if (flame > 0) {
        const glow = octx.createRadialGradient(0, 8, 0, 0, 8, 10);
        glow.addColorStop(0, `rgba(251,191,36,${0.45 * flame})`);
        glow.addColorStop(1, "rgba(251,191,36,0)");
        octx.fillStyle = glow;
        octx.beginPath();
        octx.arc(0, 8, 10, 0, Math.PI * 2);
        octx.fill();
        const fl = (6 + Math.random() * 3) * flame;
        octx.fillStyle = "rgba(251,146,60,0.85)";
        octx.beginPath();
        octx.moveTo(-2.2, 6);
        octx.quadraticCurveTo(0, 6 + fl * 1.6, 2.2, 6);
        octx.fill();
        octx.fillStyle = "rgba(254,240,138,0.95)";
        octx.beginPath();
        octx.moveTo(-1.2, 6);
        octx.quadraticCurveTo(0, 6 + fl * 0.9, 1.2, 6);
        octx.fill();
      }
      octx.lineWidth = 0.7;
      octx.strokeStyle = "rgba(15,23,42,0.6)";
      octx.fillStyle = "#a78bfa"; // fins
      octx.beginPath();
      octx.moveTo(-2, 2);
      octx.lineTo(-4.6, 7);
      octx.lineTo(-2, 6);
      octx.moveTo(2, 2);
      octx.lineTo(4.6, 7);
      octx.lineTo(2, 6);
      octx.fill();
      octx.fillStyle = "#e0f2fe"; // body
      octx.fillRect(-2, -6, 4, 12);
      octx.fillStyle = "#22d3ee"; // nose cone + stripe
      octx.beginPath();
      octx.moveTo(-2, -6);
      octx.lineTo(0, -11);
      octx.lineTo(2, -6);
      octx.closePath();
      octx.fill();
      octx.fillRect(-2, 1.5, 4, 1.2);
      octx.fillStyle = "#0b1020"; // window
      octx.beginPath();
      octx.arc(0, -2.5, 1, 0, Math.PI * 2);
      octx.fill();
    };

    /**
     * Satellite glyphs in local space (x = across the orbit, y = along it; ~±14 px), each design distinct:
     * panel (classic twin wings), station (truss + four wings), weather (gold-foil bus + one-sided array + solar sail),
     * dish (comms dish), scope (space telescope with side arrays), relay (long single-axis array),
     * radar (SAR imaging satellite: long tiled radar antenna + one wing), broadband (flat-panel internet satellite + one long array).
     */
    const drawSatellite = (kind: SatKind, rgb: string, blink: boolean, phase: number) => {
      const body = "#e0f2fe";
      const panelFill = `rgba(${rgb},0.85)`;
      const line = "rgba(224,242,254,0.9)";
      octx.lineWidth = 0.8;
      octx.strokeStyle = line;
      const wing = (x: number, y: number, w: number, h: number) => {
        octx.fillStyle = panelFill;
        octx.fillRect(x, y, w, h);
        octx.strokeRect(x, y, w, h);
        // panel cell lines
        octx.beginPath();
        for (let cx = x + w / 3; cx < x + w - 0.5; cx += w / 3) {
          octx.moveTo(cx, y);
          octx.lineTo(cx, y + h);
        }
        octx.stroke();
      };
      const light = (x: number, y: number, color = "rgba(248,113,113,0.95)") => {
        if (!blink) return;
        octx.fillStyle = color;
        octx.beginPath();
        octx.arc(x, y, 1.3, 0, Math.PI * 2);
        octx.fill();
      };
      switch (kind) {
        case "panel":
          wing(-12, -2.5, 8, 5);
          wing(4, -2.5, 8, 5);
          octx.fillStyle = body;
          octx.fillRect(-3, -3, 6, 6);
          light(0, -4.5);
          break;
        case "station":
          octx.strokeStyle = line;
          octx.beginPath();
          octx.moveTo(-14, 0);
          octx.lineTo(14, 0);
          octx.stroke();
          wing(-14, -7, 6, 5);
          wing(-14, 2, 6, 5);
          wing(8, -7, 6, 5);
          wing(8, 2, 6, 5);
          octx.fillStyle = body;
          octx.fillRect(-4, -2.5, 8, 5);
          octx.fillRect(-1.5, -5, 3, 10);
          light(0, -6.5, "rgba(74,222,128,0.95)");
          break;
        case "weather": {
          // Geostationary weather satellite: gold-foil box, one long solar array on a yoke,
          // a conical solar sail on a boom opposite it, imager aperture and an S-band dish.
          octx.strokeStyle = line;
          octx.beginPath();
          octx.moveTo(4, 0);
          octx.lineTo(7.5, 0); // yoke
          octx.moveTo(-4, 0);
          octx.lineTo(-10, 0); // sail boom
          octx.stroke();
          octx.fillStyle = panelFill; // solar array: 3 panels with cell lines
          octx.fillRect(7.5, -3.2, 12, 6.4);
          octx.strokeRect(7.5, -3.2, 12, 6.4);
          octx.beginPath();
          for (let cx = 11.5; cx < 19.4; cx += 4) {
            octx.moveTo(cx, -3.2);
            octx.lineTo(cx, 3.2);
          }
          octx.moveTo(7.5, 0);
          octx.lineTo(19.5, 0);
          octx.stroke();
          octx.fillStyle = "rgba(226,232,240,0.85)"; // solar sail cone
          octx.beginPath();
          octx.moveTo(-10, 0);
          octx.lineTo(-14.5, -3.6);
          octx.lineTo(-14.5, 3.6);
          octx.closePath();
          octx.fill();
          octx.stroke();
          const foil = octx.createLinearGradient(-4, -4, 4, 4);
          foil.addColorStop(0, "#fde68a");
          foil.addColorStop(0.5, "#d4a017");
          foil.addColorStop(1, "#92610a");
          octx.fillStyle = foil; // bus
          octx.fillRect(-4, -4.5, 8, 9);
          octx.strokeRect(-4, -4.5, 8, 9);
          octx.fillStyle = "#0b1020"; // imager aperture
          octx.fillRect(-2.2, 1, 4.4, 2.4);
          octx.fillStyle = body; // S-band dish (bowl faces outward)
          octx.beginPath();
          octx.ellipse(0, -7, 2.8, 1.3, 0, 0, Math.PI);
          octx.closePath();
          octx.fill();
          octx.beginPath();
          octx.moveTo(0, -5.7);
          octx.lineTo(0, -4.5);
          octx.stroke();
          light(-2.8, -3.4, `rgba(${rgb},1)`);
          break;
        }
        case "scope": {
          // Space telescope: long silver tube with an open aperture door, aft equipment section,
          // and two tall solar arrays on arms parallel to the tube.
          const tube = octx.createLinearGradient(-3.4, 0, 3.4, 0);
          tube.addColorStop(0, "#94a3b8");
          tube.addColorStop(0.45, "#f1f5f9");
          tube.addColorStop(1, "#64748b");
          octx.strokeStyle = line;
          octx.beginPath(); // array arms
          octx.moveTo(-3.4, -1);
          octx.lineTo(-6, -1);
          octx.moveTo(3.4, -1);
          octx.lineTo(6, -1);
          octx.stroke();
          for (const sx of [-10, 6]) {
            octx.fillStyle = panelFill;
            octx.fillRect(sx, -8, 4, 14);
            octx.strokeRect(sx, -8, 4, 14);
            octx.beginPath();
            for (let cy = -8 + 14 / 4; cy < 5.9; cy += 14 / 4) {
              octx.moveTo(sx, cy);
              octx.lineTo(sx + 4, cy);
            }
            octx.stroke();
          }
          octx.fillStyle = tube; // forward tube
          octx.fillRect(-3, -12, 6, 14);
          octx.strokeRect(-3, -12, 6, 14);
          octx.fillStyle = "#94a3b8"; // aft equipment section (wider)
          octx.fillRect(-3.6, 2, 7.2, 6.5);
          octx.strokeRect(-3.6, 2, 7.2, 6.5);
          octx.fillStyle = "#0b1020"; // aperture
          octx.fillRect(-2.4, -12.6, 4.8, 1.2);
          octx.strokeStyle = body; // aperture door, hinged open
          octx.lineWidth = 1.4;
          octx.beginPath();
          octx.moveTo(-3, -12.4);
          octx.lineTo(0.8, -16);
          octx.stroke();
          octx.lineWidth = 0.8;
          octx.strokeStyle = line;
          light(0, 9.8, `rgba(${rgb},1)`);
          break;
        }
        case "dish": {
          // Comms satellite: bus + one array; the dish is a bowl opening outward with a feed on struts, slowly scanning.
          octx.fillStyle = body;
          octx.fillRect(-3, -2, 6, 6);
          wing(-10, -1, 6, 4);
          octx.save();
          octx.translate(0, -2);
          octx.rotate(Math.sin(phase * 0.8) * 0.5);
          octx.strokeStyle = line;
          octx.beginPath(); // support post
          octx.moveTo(0, 0);
          octx.lineTo(0, -2.6);
          octx.stroke();
          octx.fillStyle = panelFill;
          octx.beginPath();
          octx.ellipse(0, -6, 6.5, 3.4, 0, 0, Math.PI); // bowl: curved side towards the bus, rim outward
          octx.closePath();
          octx.fill();
          octx.stroke();
          octx.fillStyle = "rgba(15,23,42,0.35)"; // inner shading
          octx.beginPath();
          octx.ellipse(0, -6, 6.5, 1.1, 0, 0, Math.PI * 2);
          octx.fill();
          octx.beginPath(); // feed struts
          octx.moveTo(-5, -6);
          octx.lineTo(0, -11);
          octx.lineTo(5, -6);
          octx.stroke();
          octx.fillStyle = body;
          octx.fillRect(-1, -12, 2, 2); // feed horn
          octx.restore();
          light(4.5, 3);
          break;
        }
        case "radar": {
          // Radar imaging satellite: compact bus, a long dark tiled SAR antenna along the direction of travel,
          // and a single solar wing on the opposite side.
          const cells = "rgba(30,64,175,0.9)";
          octx.strokeStyle = line;
          octx.beginPath();
          octx.moveTo(3, -2);
          octx.lineTo(5, -2); // antenna struts
          octx.moveTo(3, 2);
          octx.lineTo(5, 2);
          octx.moveTo(-3, 0);
          octx.lineTo(-6, 0); // wing yoke
          octx.stroke();
          octx.fillStyle = "#334155"; // SAR antenna
          octx.fillRect(5, -13, 4, 26);
          octx.strokeStyle = "rgba(148,163,184,0.85)";
          octx.strokeRect(5, -13, 4, 26);
          octx.beginPath();
          for (let cy = -13 + 26 / 8; cy < 12.9; cy += 26 / 8) {
            octx.moveTo(5, cy);
            octx.lineTo(9, cy);
          }
          octx.moveTo(7, -13);
          octx.lineTo(7, 13);
          octx.stroke();
          octx.strokeStyle = line;
          octx.fillStyle = cells; // solar wing
          octx.fillRect(-16, -2.8, 10, 5.6);
          octx.strokeRect(-16, -2.8, 10, 5.6);
          octx.beginPath();
          for (let cx = -16 + 10 / 3; cx < -6.1; cx += 10 / 3) {
            octx.moveTo(cx, -2.8);
            octx.lineTo(cx, 2.8);
          }
          octx.stroke();
          octx.fillStyle = body; // bus
          octx.fillRect(-3, -4, 6, 8);
          octx.strokeRect(-3, -4, 6, 8);
          octx.fillStyle = `rgba(${rgb},0.9)`; // accent band
          octx.fillRect(-3, -1, 6, 1.4);
          light(0, -5.5, `rgba(${rgb},1)`);
          break;
        }
        case "broadband": {
          // Flat-panel broadband satellite: a thin rectangular chassis with phased-array tiles and one long
          // solar array unfolding from its end.
          const cells = "rgba(30,64,175,0.9)";
          octx.strokeStyle = line;
          octx.beginPath();
          octx.moveTo(0, 1);
          octx.lineTo(0, -1.5); // array mast
          octx.stroke();
          octx.fillStyle = cells; // long single array
          octx.fillRect(-3.4, -17, 6.8, 15.5);
          octx.strokeRect(-3.4, -17, 6.8, 15.5);
          octx.beginPath();
          for (let cy = -17 + 15.5 / 5; cy < -1.6; cy += 15.5 / 5) {
            octx.moveTo(-3.4, cy);
            octx.lineTo(3.4, cy);
          }
          octx.moveTo(0, -17);
          octx.lineTo(0, -1.5);
          octx.stroke();
          const chassis = octx.createLinearGradient(-5, 0, 5, 0);
          chassis.addColorStop(0, "#64748b");
          chassis.addColorStop(0.5, "#e2e8f0");
          chassis.addColorStop(1, "#475569");
          octx.fillStyle = chassis; // flat chassis
          octx.fillRect(-5, 1, 10, 7);
          octx.strokeRect(-5, 1, 10, 7);
          octx.strokeStyle = "rgba(15,23,42,0.45)"; // phased-array tiles
          octx.beginPath();
          for (const cx of [-1.7, 1.7]) {
            octx.moveTo(cx, 1);
            octx.lineTo(cx, 8);
          }
          octx.moveTo(-5, 4.5);
          octx.lineTo(5, 4.5);
          octx.stroke();
          octx.strokeStyle = line;
          light(4, 9.2, `rgba(${rgb},1)`);
          break;
        }
        case "relay":
          wing(-16, -1.8, 12, 3.6);
          wing(4, -1.8, 12, 3.6);
          octx.fillStyle = body;
          octx.beginPath();
          octx.moveTo(0, -4.5);
          octx.lineTo(4, 0);
          octx.lineTo(0, 4.5);
          octx.lineTo(-4, 0);
          octx.closePath();
          octx.fill();
          light(0, -6, "rgba(253,224,71,0.95)");
          break;
      }
    };

    /** Front-facing polyline along a list of (lat, lon) points; back-side segments are skipped. */
    const globeLine = (v: View, pts: [number, number][], rgba: (front: number) => string, width: number) => {
      let px0 = 0, py0 = 0, prevFront = false;
      octx.lineWidth = width;
      for (let i = 0; i < pts.length; i++) {
        const p = latLon(pts[i][0], pts[i][1]);
        project(p.x, p.y, p.z, v);
        const front = P.d < 0.05;
        if (i > 0 && front && prevFront) {
          octx.strokeStyle = rgba(Math.min(1, -P.d / GLOBE_R + 0.3));
          octx.beginPath();
          octx.moveTo(px0, py0);
          octx.lineTo(P.x, P.y);
          octx.stroke();
        }
        px0 = P.x;
        py0 = P.y;
        prevFront = front;
      }
    };

    const drawGlobeOverlay = (v: View, variant: "experience" | "contact") => {
      const home = latLon(HOME.lat, HOME.lon);

      // Atmosphere: soft blue rim glow around the sphere.
      project(0, 0, 0, v);
      const gx = P.x, gy = P.y, gr = GLOBE_R * v.R * P.s;
      const atmo = octx.createRadialGradient(gx, gy, gr * 0.9, gx, gy, gr * 1.22);
      atmo.addColorStop(0, "rgba(56,189,248,0)");
      atmo.addColorStop(0.35, "rgba(56,189,248,0.22)");
      atmo.addColorStop(0.6, "rgba(139,92,246,0.1)");
      atmo.addColorStop(1, "rgba(139,92,246,0)");
      octx.fillStyle = atmo;
      octx.beginPath();
      octx.arc(gx, gy, gr * 1.22, 0, Math.PI * 2);
      octx.fill();

      // Graticule: faint meridians and parallels on the front hemisphere.
      for (let lon = -180; lon < 180; lon += 30) {
        const line: [number, number][] = [];
        for (let lat = -80; lat <= 80; lat += 5) line.push([lat, lon]);
        globeLine(v, line, (f) => `rgba(125,211,252,${0.24 * f})`, 1);
      }
      for (let lat = -60; lat <= 60; lat += 30) {
        const line: [number, number][] = [];
        for (let lon = -180; lon <= 180; lon += 5) line.push([lat, lon]);
        globeLine(v, line, (f) => `rgba(167,139,250,${(lat === 0 ? 0.38 : 0.24) * f})`, lat === 0 ? 1.3 : 1);
      }

      // Scan line: a glowing parallel sweeping north → south; land under it lights up.
      if (!still) {
        const scanLat = 75 - ((t * 14) % 150);
        const ring: [number, number][] = [];
        for (let lon = -180; lon <= 180; lon += 4) ring.push([scanLat, lon]);
        globeLine(v, ring, (f) => `rgba(34,211,238,${0.22 * f})`, 1.6); // 60% lighter than before (was 0.55)
        octx.fillStyle = "rgba(186,230,253,0.9)";
        for (let lon = -180; lon < 180; lon += 2) {
          for (const dl of [-1.5, 0, 1.5]) {
            if (!isLand(scanLat + dl, lon)) continue;
            const p = latLon(scanLat + dl, lon);
            project(p.x, p.y, p.z, v);
            if (P.d > 0) continue;
            octx.globalAlpha = blend * (dl === 0 ? 0.36 : 0.18); // 60% lighter (was 0.9 / 0.45)
            octx.beginPath();
            octx.arc(P.x, P.y, 1.6 * P.s, 0, Math.PI * 2);
            octx.fill();
          }
        }
        octx.globalAlpha = blend;
      }

      // City lights: twinkling points across the map.
      CITY_LIGHTS.forEach(([lat, lon], i) => {
        const p = latLon(lat, lon);
        project(p.x, p.y, p.z, v);
        if (P.d > 0) return;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * (0.8 + (i % 5) * 0.23) + i * 1.7));
        octx.fillStyle = `rgba(253,230,138,${0.18 * tw})`;
        octx.beginPath();
        octx.arc(P.x, P.y, 5 * P.s, 0, Math.PI * 2);
        octx.fill();
        octx.fillStyle = `rgba(254,243,199,${0.9 * tw})`;
        octx.beginPath();
        octx.arc(P.x, P.y, 1.6 * P.s, 0, Math.PI * 2);
        octx.fill();
      });

      // Satellites: tilted orbits with a faint path, a short trail, panels oriented along the motion.
      const orbitPos = (o: (typeof SATELLITES)[number], th: number) => {
        // Circle in the equatorial plane → tilt by inclination (about X) → rotate by node (about Y).
        orbitXYZ(o, th, W3);
        project(W3.x, W3.y, W3.z, v);
      };
      const hidden = () => P.d > 0 && Math.hypot(P.x - gx, P.y - gy) < gr; // behind the globe disc

      // Leaving the globe and coming back clears any launch in flight.
      if (t - lastGlobeT > 0.5) {
        launches.length = 0;
        explosions.length = 0;
        smoke.length = 0;
        destroyQueue.length = 0;
      }
      lastGlobeT = t;
      for (let i = launches.length - 1; i >= 0; i--) if (t - launches[i].t0 > LAUNCH.end) launches.splice(i, 1);
      while (destroyQueue.length) {
        const si = destroyQueue.shift()!;
        if (launches.some((l) => l.sat === si)) continue;
        const o = SATELLITES[si];
        // Explosion where it was
        const at = { x: 0, y: 0, z: 0 };
        orbitXYZ(o, o.phase + phaseOff[si] + t * o.speed, at);
        explosions.push({ ...at, t0: t, color: o.color, seed: Math.random() * 100 });
        window.dispatchEvent(new CustomEvent(SAT_DESTROYED_EVENT)); // the score counter listens
        // Deploy point: a random spot on its orbit that is in front of the globe (above, across or below it).
        const fronts: number[] = [];
        for (let k = 0; k < 48; k++) {
          const th = (k / 48) * Math.PI * 2;
          orbitPos(o, th);
          if (P.d < -0.05 && !hidden()) fronts.push(th);
        }
        const thE = fronts.length ? fronts[(Math.random() * fronts.length) | 0] : o.phase + phaseOff[si] + t * o.speed;
        phaseOff[si] = thE - o.phase - (t + LAUNCH.deploy) * o.speed;
        const end = { x: 0, y: 0, z: 0 };
        orbitXYZ(o, thE, end);
        const eh = norm(end, 1);
        // Launch site: on the far side of the globe, as close to the deploy point as possible.
        let pad = pads[0], bestDot = -2;
        for (const pd of pads) {
          project(pd.x, pd.y, pd.z, v);
          if (P.d < GLOBE_R * 0.25) continue;
          const d = (pd.x * eh.x + pd.y * eh.y + pd.z * eh.z) / GLOBE_R;
          if (d > bestDot) {
            bestDot = d;
            pad = pd;
          }
        }
        const ahead = { x: 0, y: 0, z: 0 };
        orbitXYZ(o, thE + Math.sign(o.speed) * 0.05, ahead);
        const dir = norm({ x: ahead.x - end.x, y: ahead.y - end.y, z: ahead.z - end.z }, 1);
        const L: Launch = { sat: si, t0: t, pad, c1: norm(pad, GLOBE_R + (o.r - GLOBE_R) * 1.2), c2: norm(pad, 1), end, dir };
        // Arc over the horizon: raise the mid control point until the path stays clear of the surface.
        for (let lift = 1.05; lift < 2.4; lift += 0.1) {
          L.c2 = norm({ x: pad.x + end.x, y: pad.y + end.y, z: pad.z + end.z }, o.r * lift);
          let minR = Infinity;
          for (let k = 2; k <= 20; k++) {
            bez(L, k / 20, B3);
            minR = Math.min(minR, Math.hypot(B3.x, B3.y, B3.z));
          }
          if (minR > GLOBE_R * 1.06) break;
        }
        launches.push(L);
      }
      SATELLITES.forEach((o, si) => {
        // Orbit path
        octx.lineWidth = 0.8;
        let px0 = 0, py0 = 0, ok0 = false;
        for (let k = 0; k <= 72; k++) {
          orbitPos(o, (k / 72) * Math.PI * 2);
          const ok = !hidden();
          if (k > 0 && ok && ok0) {
            octx.strokeStyle = `rgba(167,139,250,${P.d > 0 ? 0.06 : 0.16})`;
            octx.beginPath();
            octx.moveTo(px0, py0);
            octx.lineTo(P.x, P.y);
            octx.stroke();
          }
          px0 = P.x;
          py0 = P.y;
          ok0 = ok;
        }
        const th = o.phase + phaseOff[si] + (still ? 0 : t * o.speed);
        // Destroyed: absent during the ascent, then pops back in at deploy.
        satHit[si].ok = false;
        const myL = launches.find((l) => l.sat === si);
        const le = myL ? t - myL.t0 : 0;
        let vis = 1;
        if (myL) {
          if (le < LAUNCH.deploy) vis = 0;
          else {
            const q = Math.min(1, (le - LAUNCH.deploy) / LAUNCH.satIn);
            vis = 1 + 2.2 * Math.pow(q - 1, 3) + 1.2 * Math.pow(q - 1, 2); // ease-out-back
          }
        }
        if (vis <= 0.01) return;
        const trailOn = !myL;
        // Trail
        for (let k = 6; k >= 1; k--) {
          if (!trailOn) break;
          orbitPos(o, th - Math.sign(o.speed) * k * 0.035);
          if (hidden()) continue;
          octx.fillStyle = `rgba(${o.color},${0.35 * (1 - k / 7)})`;
          octx.beginPath();
          octx.arc(P.x, P.y, 1.6 * P.s, 0, Math.PI * 2);
          octx.fill();
        }
        // Body
        orbitPos(o, th + Math.sign(o.speed) * 0.01);
        const ax = P.x, ay = P.y;
        orbitPos(o, th);
        if (hidden()) return;
        const sx = P.x, sy = P.y, ss = P.s * (compact ? 0.85 : 1) * (P.d > 0 ? 0.85 : 1) * SAT_SCALE * vis;
        octx.globalAlpha = blend * Math.min(1, Math.max(0, vis));
        satHit[si] = { x: sx, y: sy, r: Math.max(16, 16 * ss), ok: !myL }; // anything drawn (not behind the globe disc) can be targeted
        octx.save();
        octx.translate(sx, sy);
        octx.rotate(Math.atan2(ay - sy, ax - sx) + Math.PI / 2); // panels perpendicular to motion
        octx.scale(ss, ss);
        drawSatellite(o.kind, o.color, Math.sin(t * 3 + si * 2) > 0.55, t + si);
        octx.restore();
        octx.globalAlpha = blend;
      });

      // Rocket: lift-off from the pad, exhaust smoke, deploy the satellite, spent stage tumbles away and fades.
      // Hand aiming (gesture mode): crosshair follows the index finger, snaps onto a nearby satellite,
      // and a pinch destroys the locked one.
      const nowAim = performance.now();
      if (handAim.active && nowAim - handAim.at < 400 && !still) {
        const tx = handAim.x * w, ty = handAim.y * h;
        if (!aim.on) {
          aim.x = tx;
          aim.y = ty;
          aim.on = true;
          aim.t = nowAim;
        }
        // Frame-rate independent easing towards the filtered fingertip (~60 ms time constant).
        const k = 1 - Math.exp(-Math.min(0.1, (nowAim - aim.t) / 1000) / 0.06);
        aim.t = nowAim;
        aim.x += (tx - aim.x) * k;
        aim.y += (ty - aim.y) * k;
        // Lock-on: keep the current lock while the aim stays near; otherwise grab the nearest satellite.
        const lk = aim.lock >= 0 ? satHit[aim.lock] : null;
        if (!lk || !lk.ok || Math.hypot(lk.x - aim.x, lk.y - aim.y) > 85) {
          aim.lock = -1;
          let best = 55;
          satHit.forEach((hh, i) => {
            if (!hh.ok || hh.x < 0 || hh.y < 0 || hh.x > w || hh.y > h) return;
            const d = Math.hypot(hh.x - aim.x, hh.y - aim.y);
            if (d < best) {
              best = d;
              aim.lock = i;
            }
          });
        }
        if (handAim.fire !== aim.lastFire) {
          aim.lastFire = handAim.fire;
          if (aim.lock >= 0) {
            destroyQueue.push(aim.lock);
            aim.fx = satHit[aim.lock].x;
            aim.fy = satHit[aim.lock].y;
            aim.lock = -1;
          } else {
            aim.fx = aim.x;
            aim.fy = aim.y;
          }
          aim.flash = t;
        }
        // Free crosshair at the fingertip
        octx.strokeStyle = aim.lock >= 0 ? "rgba(251,191,36,0.45)" : "rgba(252,211,77,0.9)";
        octx.lineWidth = 1.2;
        octx.beginPath();
        octx.arc(aim.x, aim.y, 9, 0, Math.PI * 2);
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          octx.moveTo(aim.x + dx * 5, aim.y + dy * 5);
          octx.lineTo(aim.x + dx * 13, aim.y + dy * 13);
        }
        octx.stroke();
        octx.fillStyle = "#fde68a";
        octx.beginPath();
        octx.arc(aim.x, aim.y, 1.8, 0, Math.PI * 2);
        octx.fill();
        // Lock brackets around the target, tightening and slowly turning
        if (aim.lock >= 0) {
          const hh = satHit[aim.lock];
          const R = hh.r + 6 + Math.sin(t * 6) * 1.5;
          octx.save();
          octx.translate(hh.x, hh.y);
          octx.rotate(t * 0.8);
          octx.strokeStyle = "rgba(248,113,113,0.95)";
          octx.lineWidth = 2.3;
          octx.beginPath();
          for (let q = 0; q < 4; q++) {
            const a0 = q * (Math.PI / 2) - 0.35;
            octx.moveTo(Math.cos(a0) * R, Math.sin(a0) * R);
            octx.arc(0, 0, R, a0, a0 + 0.7);
          }
          octx.stroke();
          octx.restore();
          octx.strokeStyle = "rgba(248,113,113,0.35)";
          octx.lineWidth = 1;
          octx.setLineDash([2, 3]);
          octx.beginPath();
          octx.moveTo(aim.x, aim.y);
          octx.lineTo(hh.x, hh.y);
          octx.stroke();
          octx.setLineDash([]);
          label("LOCKED · pinch", hh.x + R + 4, hh.y - R + 2, 9, "rgba(254,202,202,0.95)", 600, "left");
        }
      } else {
        aim.on = false;
        aim.lock = -1;
        aim.lastFire = handAim.fire; // pinches made while not aiming never fire later
      }
      // Pinch feedback: a quick ring where the shot went
      if (t - aim.flash < 0.4) {
        const q = (t - aim.flash) / 0.4;
        octx.strokeStyle = `rgba(253,224,71,${0.9 * (1 - q)})`;
        octx.lineWidth = 1.5;
        octx.beginPath();
        octx.arc(aim.fx, aim.fy, 6 + q * 18, 0, Math.PI * 2);
        octx.stroke();
      }

      // Exhaust smoke (in globe space, so it turns with the globe)
      for (let i = smoke.length - 1; i >= 0; i--) {
        const a = t - smoke[i].t0;
        if (a > 2.4) {
          smoke.splice(i, 1);
          continue;
        }
        project(smoke[i].x, smoke[i].y, smoke[i].z, v);
        if (hidden()) continue;
        octx.fillStyle = `rgba(203,213,225,${0.4 * (1 - a / 2.4)})`;
        octx.beginPath();
        octx.arc(P.x, P.y, (1.2 + a * 4.5) * P.s, 0, Math.PI * 2);
        octx.fill();
      }
      // Explosions: flash, shock ring and tumbling debris where a satellite was destroyed.
      for (let i = explosions.length - 1; i >= 0; i--) {
        const ex = explosions[i];
        const a = t - ex.t0;
        if (a > 1.6) {
          explosions.splice(i, 1);
          continue;
        }
        project(ex.x, ex.y, ex.z, v);
        if (hidden()) continue;
        const k = P.s * (compact ? 0.85 : 1);
        if (a < 0.35) {
          const f = 1 - a / 0.35;
          const g = octx.createRadialGradient(P.x, P.y, 0, P.x, P.y, 26 * k);
          g.addColorStop(0, `rgba(255,251,235,${0.95 * f})`);
          g.addColorStop(0.35, `rgba(251,146,60,${0.7 * f})`);
          g.addColorStop(1, "rgba(251,146,60,0)");
          octx.fillStyle = g;
          octx.beginPath();
          octx.arc(P.x, P.y, 26 * k, 0, Math.PI * 2);
          octx.fill();
        }
        octx.strokeStyle = `rgba(253,186,116,${0.7 * Math.max(0, 1 - a / 0.8)})`;
        octx.lineWidth = 1.2;
        octx.beginPath();
        octx.arc(P.x, P.y, (6 + a * 46) * k, 0, Math.PI * 2);
        octx.stroke();
        const fade = Math.max(0, 1 - a / 1.6);
        for (let j = 0; j < 14; j++) {
          const ang = j * 2.399 + ex.seed;
          const sp = (18 + ((j * 37 + ex.seed * 13) % 23)) * k;
          const dx = Math.cos(ang) * sp * (1 - Math.exp(-a * 2.2)) * 1.6;
          const dy = Math.sin(ang) * sp * (1 - Math.exp(-a * 2.2)) * 1.6;
          octx.save();
          octx.translate(P.x + dx, P.y + dy);
          octx.rotate(a * (3 + (j % 4)) + j);
          octx.fillStyle = j % 3 === 0 ? `rgba(${ex.color},${fade})` : j % 3 === 1 ? `rgba(226,232,240,${fade})` : `rgba(251,191,36,${fade})`;
          const sz = (1.2 + (j % 3)) * k;
          octx.fillRect(-sz, -sz * 0.6, sz * 2, sz * 1.2);
          octx.restore();
        }
      }
      for (const L of launches) {
        const o = SATELLITES[L.sat];
        const le = t - L.t0;
        // Pad beacon while the rocket stands on it
        if (le < LAUNCH.liftoff + 0.6) {
          project(L.pad.x, L.pad.y, L.pad.z, v);
          if (!hidden()) {
            const pulse = 0.5 + 0.5 * Math.sin(le * 12);
            octx.strokeStyle = `rgba(251,191,36,${0.6 * pulse})`;
            octx.lineWidth = 1;
            octx.beginPath();
            octx.arc(P.x, P.y, (5 + pulse * 3) * P.s, 0, Math.PI * 2);
            octx.stroke();
          }
        }
        if (le >= LAUNCH.ignite) {
          const asc = Math.max(0, Math.min(1, (le - LAUNCH.liftoff) / (LAUNCH.deploy - LAUNCH.liftoff)));
          const u = asc * asc * 0.55 + asc * 0.45; // accelerating climb
          const spent = Math.max(0, le - LAUNCH.deploy);
          const alpha = spent > 0 ? Math.max(0, 1 - spent / 1.4) : Math.min(1, (le - LAUNCH.ignite) / 0.3);
          if (alpha > 0) {
            if (spent > 0) {
              const drift = spent * 0.3;
              B3.x = L.end.x + L.dir.x * drift - L.end.x * drift * 0.35;
              B3.y = L.end.y + L.dir.y * drift - L.end.y * drift * 0.35;
              B3.z = L.end.z + L.dir.z * drift - L.end.z * drift * 0.35;
            } else bez(L, u, B3);
            const bx = B3.x, by = B3.y, bz = B3.z;
            if (spent === 0 && le > LAUNCH.liftoff - 0.2 && Math.random() < 0.8) smoke.push({ x: bx, y: by, z: bz, t0: t });
            if (smoke.length > 90) smoke.shift();
            // Heading: along the curve (or the orbit, once spent)
            project(bx, by, bz, v);
            const rx = P.x, ry = P.y, rs = P.s;
            const hid = hidden();
            if (spent > 0) project(bx + L.dir.x * 0.05, by + L.dir.y * 0.05, bz + L.dir.z * 0.05, v);
            else {
              bez(L, Math.min(1, u + 0.02), W3);
              if (u >= 0.98) project(bx + L.dir.x * 0.05, by + L.dir.y * 0.05, bz + L.dir.z * 0.05, v);
              else project(W3.x, W3.y, W3.z, v);
            }
            const hx = P.x - rx, hy = P.y - ry;
            if (!hid) {
              octx.save();
              octx.globalAlpha = blend * alpha;
              octx.translate(rx, ry);
              octx.rotate(Math.atan2(hy, hx) + Math.PI / 2 + spent * 2.2);
              const sc = rs * (compact ? 0.85 : 1) * 1.75 * (1 - spent * 0.3);
              octx.scale(sc, sc);
              drawRocket(spent > 0 ? 0 : le < LAUNCH.liftoff ? 0.5 : 1);
              octx.restore();
              octx.globalAlpha = blend;
            }
          }
        }
        // Deploy flash: an expanding ring where the satellite is released
        if (le >= LAUNCH.deploy && le < LAUNCH.deploy + 1.2) {
          const q = (le - LAUNCH.deploy) / 1.2;
          orbitPos(o, o.phase + phaseOff[L.sat] + t * o.speed);
          if (!hidden()) {
            octx.strokeStyle = `rgba(${o.color},${0.8 * (1 - q)})`;
            octx.lineWidth = 1.4;
            octx.beginPath();
            octx.arc(P.x, P.y, (6 + q * 22) * P.s, 0, Math.PI * 2);
            octx.stroke();
          }
        }
      }

      octx.lineWidth = 0.6;
      CITIES.forEach((c, ci) => {
        const b = latLon(c.lat, c.lon);
        let prevX = 0, prevY = 0;
        for (let i = 0; i <= 28; i++) {
          const p = arcPoint(home, b, i / 28);
          project(p.x, p.y, p.z, v);
          if (i > 0) {
            const a = Math.max(0, Math.min(0.55, 0.36 - P.d * 0.5));
            octx.strokeStyle = `rgba(167,139,250,${a})`;
            octx.beginPath();
            octx.moveTo(prevX, prevY);
            octx.lineTo(P.x, P.y);
            octx.stroke();
          }
          prevX = P.x;
          prevY = P.y;
        }
        const u = (t * 0.28 + ci * 0.19) % 1;
        const p = arcPoint(home, b, u);
        project(p.x, p.y, p.z, v);
        if (P.d < 0.4) {
          octx.fillStyle = "rgba(186,230,253,0.95)";
          octx.beginPath();
          octx.arc(P.x, P.y, 1.3, 0, Math.PI * 2);
          octx.fill();
        }
        project(b.x, b.y, b.z, v);
        if (P.d < 0.1) {
          octx.fillStyle = "#7dd3fc";
          octx.beginPath();
          octx.arc(P.x, P.y, 2.5, 0, Math.PI * 2);
          octx.fill();
          label(c.name, P.x + 6, P.y - 6, compact ? 9 : 10, "rgba(203,213,225,0.85)", 500, "left");
        }
      });
      project(home.x, home.y, home.z, v);
      const hx = P.x, hy = P.y;
      for (let k = 0; k < 3; k++) {
        const rr = (t * 0.5 + k / 3) % 1;
        octx.strokeStyle = `rgba(34,211,238,${(1 - rr) * 0.7})`;
        octx.lineWidth = 1.4;
        octx.beginPath();
        octx.arc(hx, hy, 5 + rr * (compact ? 45 : 70), 0, Math.PI * 2);
        octx.stroke();
      }
      octx.fillStyle = "#e0f2fe";
      octx.beginPath();
      octx.arc(hx, hy, 4, 0, Math.PI * 2);
      octx.fill();
      label(HOME.name, hx + 12, hy - 10, compact ? 11 : 13, "#f8fafc", 700, "left");
      label(variant === "contact" ? "signal: available now" : "12+ yrs · 5 companies", hx + 12, hy + 6, compact ? 9 : 10.5, "rgba(125,211,252,0.95)", 500, "left");
    };

    /* ─── main loop ─── */

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      // Phones / tablets: draw the particles at ~30 fps. Motion is time-based (dt), so it keeps the same speed —
      // this halves the canvas work while scrolling, page changes and taps stay at full frame rate.
      // (Not while aiming with the hand: the crosshair needs every frame to feel responsive.)
      if (compact && !handAim.active && now - last < 28) return;
      // Phones: pause while the text panel is being swipe-scrolled — both run on the same thread, and the
      // scroll should win. The settled particles barely move, so the pause isn't noticeable.
      if (intro.running || (compact && (touchScroll.active || now < uiBusy.until))) {
        last = now;
        return;
      }
      const dt = Math.min(2.5, (now - last) / 16.67);
      last = now;
      if (w < 10 || h < 10) return;
      if (!still) t += dt / 60;

      const s = sceneRef.current;
      const calm = s.kind === "globe" ? 0.1 : 1; // the globe reacts only 10% as much to the pointer
      const k = sceneKey(s);
      if (k !== key) {
        key = k;
        remodel(true);
      }
      if (!still) energy *= Math.pow(0.986, dt);
      if (energy < 0.55) blend = Math.min(1, blend + 0.03 * dt);

      // Globe drag: a little inertia after release, then ease home once the visitor has been idle.
      if (!globeDrag.active) {
        globeDrag.yaw += globeDrag.vyaw * dt;
        globeDrag.vyaw *= Math.pow(0.85, dt);
        if (now - globeDrag.releasedAt > 2200) {
          const k = 1 - Math.pow(1 - 0.035, dt);
          globeDrag.yaw += (0 - globeDrag.yaw) * k;
          globeDrag.pitch += (0 - globeDrag.pitch) * k;
        }
      }
      const overSat = sceneRef.current.kind === "globe" && mouse.inside && satHit.some((hh) => hh.ok && Math.hypot(hh.x - mouse.x, hh.y - mouse.y) < hh.r);
      const cursor = overSat && !globeDrag.active ? "crosshair" : canDragGlobe() ? (globeDrag.active ? "grabbing" : "grab") : "";
      if (over.style.cursor !== cursor) over.style.cursor = cursor;

      mouse.nx += (mouse.tx - mouse.nx) * 0.05 * dt;
      mouse.ny += (mouse.ty - mouse.ny) * 0.05 * dt;

      const v = viewFor(s);
      const group = s.kind === "stack" ? s.group : -1;
      const globeScene = s.kind === "globe";
      const m = model;
      const springK = still ? 0.25 : 0.014 + 0.07 * (1 - energy) * (1 - energy);
      const flowAmp = still ? 0 : 0.5 * energy + 0.025;
      const nowMs = now;
      const R2 = 110 * 110;
      // Same for every particle of a kind: work these out once per frame, not 5,600 times.
      const dampTarget = Math.pow(0.84, dt);
      const dampFree = Math.pow(0.95, dt);

      for (let i = 0; i < N; i++) {
        let x = px[i], y = py[i];
        const ang =
          (Math.sin(x * 0.006 + t * 0.35 + pseed[i]) + Math.cos(y * 0.007 - t * 0.28) + Math.sin((x + y) * 0.003 + t * 0.12)) * Math.PI;
        if (i < m.count) {
          let tx: number, ty: number, sc = 1, dep = 0;
          if (m.screen) {
            tx = m.x[i];
            ty = m.y[i];
          } else {
            let mx = m.x[i], my = m.y[i], mz = m.z[i];
            const ring = m.ring[i];
            if (ring >= 0) {
              ringPoint(ring, m.ang[i] + t * RINGS[ring].speed, m.rad[i], mx, my, mz);
              mx = Q.x; my = Q.y; mz = Q.z;
            }
            project(mx, my, mz, v);
            tx = P.x; ty = P.y; sc = P.s; dep = P.d;
          }
          vx[i] += (tx - x) * springK * dt + Math.cos(ang) * flowAmp * dt;
          vy[i] += (ty - y) * springK * dt + Math.sin(ang) * flowAmp * dt;
          let depthA = m.screen ? 1 : Math.max(0.18, Math.min(1, 0.9 - dep * 0.5));
          if (globeScene && (m.tag[i] === 0 || m.tag[i] === 3)) {
            // Map dots: full strength on the near hemisphere, fading hard on the far side so the
            // front continents read clearly through the transparent globe.
            const back = Math.min(1, Math.max(0, (dep + 0.08) / 0.55));
            depthA = 1 - back * 0.85;
          }
          const tag = m.tag[i];
          const hl = group < 0 ? 1 : tag === group ? 1.3 : 0.28;
          drawA[i] = Math.min(1, m.alpha[i] * depthA * hl);
          drawS[i] = m.size[i] * sc;
        } else {
          vx[i] += Math.cos(ang) * 0.015 * dt;
          vy[i] += Math.sin(ang) * 0.015 * dt - 0.00075 * dt;
          const sp = Math.sqrt(vx[i] * vx[i] + vy[i] * vy[i]);
          if (sp > 0.45) {
            vx[i] *= 0.45 / sp;
            vy[i] *= 0.45 / sp;
          }
        }

        if (!still) {
          if (mouse.inside) {
            const dx = x - mouse.x, dy = y - mouse.y;
            const d2 = dx * dx + dy * dy;
            if (d2 < R2 && d2 > 0.01) {
              const d = Math.sqrt(d2);
              const f = 1 - d / 110;
              vx[i] += ((dx / d) * 2.6 - (dy / d) * 1.2) * f * dt * calm;
              vy[i] += ((dy / d) * 2.6 + (dx / d) * 1.2) * f * dt * calm;
            }
          }
          for (let r = 0; r < ripples.length; r++) {
            const rp = ripples[r];
            const age = Math.max(0, (nowMs - rp.t0) / 1000); // pointer events can land after the frame timestamp
            if (age > 1.1) continue;
            const dx = x - rp.x, dy = y - rp.y;
            const d = Math.sqrt(dx * dx + dy * dy) || 1;
            const band = Math.abs(d - age * 420);
            if (band < 28) {
              const f = (1 - band / 28) * (1 - age / 1.1) * 2 * rp.k * calm;
              vx[i] += (dx / d) * f * dt;
              vy[i] += (dy / d) * f * dt;
            }
          }
        }

        const damp = i < m.count ? dampTarget : dampFree;
        vx[i] *= damp;
        vy[i] *= damp;
        x += vx[i] * dt;
        y += vy[i] * dt;
        if (i >= m.count) {
          if (x < -30) x = w + 30;
          else if (x > w + 30) x = -30;
          if (y < -30) y = h + 30;
          else if (y > h + 30) y = -30;
        }
        px[i] = x;
        py[i] = y;
      }
      while (ripples.length && (nowMs - ripples[0].t0) / 1000 > 1.1) ripples.shift();

      /* base canvas: fade previous frame for smokey trails */
      const portraitScene = m.screen && m.order !== undefined;
      // Trails persist while particles swirl in; once the portrait settles the frame clears fully,
      // so stationary dots don't stack up into a brighter, flatter face than the shading intends.
      const settle = portraitScene ? Math.min(1, Math.max(0, (0.35 - energy) / 0.3)) : 0;
      ctx.globalCompositeOperation = "destination-out";
      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(0,0,0,${still ? 1 : 0.24 + 0.76 * settle})`;
      ctx.fillRect(0, 0, w, h);

      // Soft smoke: additive glow elsewhere, plain blending over the portrait (no glow stacking on the face).
      ctx.globalCompositeOperation = portraitScene ? "source-over" : "lighter";
      // Phones / tablets: about half as many smoke puffs, each a little stronger — same haze, less drawing.
      const smokeEnd = Math.min(N, m.count + (compact ? 340 : 650));
      const smokeBoost = compact ? 1.35 : 1;
      for (let i = m.count; i < smokeEnd; i++) {
        // Hero gets bigger, denser smoke puffs; other stages keep the calmer look.
        const size = portraitScene ? 20 + (i % 7) * 6 : 10 + (i % 7) * 3;
        ctx.globalAlpha = (0.035 + (i % 5) * 0.008) * (portraitScene ? 1.2 : 0.6) * smokeBoost;
        ctx.drawImage(sprites[ptone[i] < 4 ? 1 : 0], px[i] - size / 2, py[i] - size / 2, size, size);
      }

      ctx.globalCompositeOperation = "source-over";
      if (portraitScene) {
        // During the intro's pour, show only the part of the face the sand has already reached.
        const revealing = portraitReveal.on;
        if (revealing) {
          const ly = portraitReveal.y - wrap.getBoundingClientRect().top;
          ctx.save();
          ctx.beginPath();
          ctx.rect(0, ly, w, h - ly);
          ctx.clip();
        }
        // Round stipple dots, batched by (tone, alpha bucket) — darkest first, highlights on top.
        const order = m.order!;
        let cur = -1;
        for (let j = 0; j < m.count; j++) {
          const i = order[j];
          const ab = Math.min(ALPHA_BUCKETS - 1, Math.floor(m.alpha[i] * ALPHA_BUCKETS));
          const k = m.tone[i] * ALPHA_BUCKETS + ab;
          if (k !== cur) {
            if (cur >= 0) ctx.fill();
            cur = k;
            ctx.fillStyle = PALETTE[m.tone[i]];
            ctx.globalAlpha = (ab + 0.5) / ALPHA_BUCKETS;
            ctx.beginPath();
          }
          const r = drawS[i];
          if (compact) {
            // Phones / tablets: a square with the same area as the dot. At 2–3 screen pixels it looks the same,
            // and it is far cheaper to draw than thousands of round paths per frame.
            const side = r * 1.7725; // √π · r
            ctx.rect(px[i] - side / 2, py[i] - side / 2, side, side);
          } else {
            ctx.moveTo(px[i] + r, py[i]);
            ctx.arc(px[i], py[i], r, 0, Math.PI * 2);
          }
        }
        if (cur >= 0) ctx.fill();
        if (revealing) ctx.restore();
        // A click sends a wave through the portrait; a light sparkle rides along its ring.
        if (!still) {
          let lit = false;
          for (const rp of ripples) {
            if (rp.k < 1) continue; // click waves only, not the small hover ripples
            const age = (nowMs - rp.t0) / 1000;
            if (age <= 0 || age > 1.1) continue;
            const R = age * 420, life = 1 - age / 1.1;
            if (!lit) {
              ctx.globalCompositeOperation = "lighter";
              ctx.fillStyle = "#f0f9ff";
              lit = true;
            }
            for (let i = 0; i < m.count; i++) {
              const dx = px[i] - rp.x, dy = py[i] - rp.y;
              const d = Math.abs(Math.sqrt(dx * dx + dy * dy) - R);
              if (d > 22 || Math.random() > 0.42 * Math.sqrt(life) * (1 - d / 22)) continue;
              const r = 1.6 + Math.random() * 2.2;
              ctx.globalAlpha = (0.6 + Math.random() * 0.4) * Math.sqrt(life);
              ctx.fillRect(px[i] - r / 2, py[i] - r / 2, r, r);
            }
          }
          if (lit) ctx.globalCompositeOperation = "source-over";
        }
      } else {
        for (let b = 0; b < PALETTE.length; b++) {
          ctx.fillStyle = PALETTE[b];
          for (let i = 0; i < m.count; i++) {
            if (m.tone[i] !== b) continue;
            ctx.globalAlpha = drawA[i];
            const sz = drawS[i];
            ctx.fillRect(px[i] - sz / 2, py[i] - sz / 2, sz, sz);
          }
        }
      }
      ctx.globalAlpha = 1;

      /* overlay canvas: crisp vectors, fully cleared each frame */
      octx.clearRect(0, 0, w, h);
      octx.globalAlpha = blend;
      if (blend > 0.01) {
        if (s.kind === "stack") drawStackOverlay(v, group);
        else if (s.kind === "flow") drawFlowOverlay(v, s.project);
        else if (s.kind === "globe") drawGlobeOverlay(v, s.variant);
      }
      octx.globalAlpha = 1;
      for (const rp of ripples) {
        const age = Math.max(0, (nowMs - rp.t0) / 1000); // pointer events can land after the frame timestamp
        octx.strokeStyle = `rgba(125,211,252,${Math.max(0, (1 - age / 1.1) * 0.35 * rp.k * calm)})`;
        octx.lineWidth = 1;
        octx.beginPath();
        octx.arc(rp.x, rp.y, age * 420, 0, Math.PI * 2);
        octx.stroke();
      }
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      img.onload = null;
      portraitGate.listeners.delete(onGate);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, [reduce]);

  return (
    <div ref={wrapRef} data-particle-stage className="absolute inset-0">
      <canvas ref={baseRef} aria-hidden className="absolute inset-0 h-full w-full" />
      <canvas
        ref={overlayRef}
        role="img"
        aria-label={sceneAria(scene)}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}

function sceneAria(s: Scene) {
  switch (s.kind) {
    case "portrait":
      return "Particle portrait of Suman Debnath";
    case "stack":
      return "Animated constellation of Suman's tech stack orbiting React.js and Next.js";
    case "flow":
      return `Live system diagram for ${PROJECTS[s.project].name}`;
    case "globe":
      return "Network globe broadcasting from Kolkata, India";
  }
}

/* ════════════════════════════════════════════════════════════════════════════
 * Motion primitives
 * ════════════════════════════════════════════════════════════════════════════ */

const TILT_SPRING = { stiffness: 260, damping: 20, mass: 0.5 };

const stageVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, y: dir * 50, filter: "blur(8px)" }),
  center: {
    opacity: 1, y: 0, filter: "blur(0px)",
    // Drop the filter once settled: even blur(0px) keeps the whole page on an extra render layer.
    transitionEnd: { filter: "none" },
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.06, delayChildren: 0.08 },
  },
  exit: (dir: number) => ({
    opacity: 0, y: dir * -40, filter: "blur(6px)",
    transition: { duration: 0.35, ease: [0.4, 0, 1, 1] },
  }),
};

/** Phones / tablets: the same slide and fade, without blurring the whole page while it moves (costly on phones). */
const compactStageVariants: Variants = {
  enter: (dir: number) => ({ opacity: 0, y: dir * 50 }),
  center: {
    opacity: 1, y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1], staggerChildren: 0.06, delayChildren: 0.08 },
  },
  exit: (dir: number) => ({
    opacity: 0, y: dir * -40,
    transition: { duration: 0.35, ease: [0.4, 0, 1, 1] },
  }),
};

const COMPACT_QUERY = "(max-width: 1023.98px)";
function subscribeCompact(cb: () => void) {
  const mq = window.matchMedia(COMPACT_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
/** True on phones / tablets (the stacked layout). */
function useCompactUI() {
  return useSyncExternalStore(subscribeCompact, () => window.matchMedia(COMPACT_QUERY).matches, () => false);
}

const reducedStageVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

/**
 * Items inside a stage only fade in (staggered). Movement comes from the stage itself — giving the
 * items their own springy rise made them move *against* the stage when navigating back up, which
 * read as the whole panel shaking.
 */
const itemVariants: Variants = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, transition: { duration: 0.15 } },
};

/* ════════════════════════════════════════════════════════════════════════════
 * Scroll-driven stage controller
 * The page scrolls a 400vh invisible track; the UI lives in a fixed 100vh stage.
 * ════════════════════════════════════════════════════════════════════════════ */

function useStageController() {
  const { scrollY, scrollYProgress } = useScroll();
  const [state, setState] = useState({ index: 0, dir: 1 });

  const sync = useCallback(
    (y: number) => {
      const vh = window.innerHeight || 1;
      // Clamp to the real track (ignore elastic overscroll past either end).
      const raw = Math.min(STAGE_COUNT - 1, Math.max(0, y / vh));
      setState((prev) => {
        // Hysteresis: only switch once the scroll is clearly past the midpoint (0.6 of a stage),
        // so tiny back-and-forth movement near the boundary can't flip stages repeatedly.
        if (Math.abs(raw - prev.index) < 0.6) return prev;
        const index = Math.min(STAGE_COUNT - 1, Math.max(0, Math.round(raw)));
        return prev.index === index ? prev : { index, dir: index > prev.index ? 1 : -1 };
      });
    },
    [],
  );

  useMotionValueEvent(scrollY, "change", sync);

  useEffect(() => {
    // Every visit starts on page 1: don't let the browser restore the last scroll position,
    // and drop any old #section left in the URL from a previous visit.
    if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
    if (window.location.hash) window.history.replaceState(null, "", window.location.pathname + window.location.search);
    window.scrollTo({ top: 0, behavior: "instant" });
    const onHash = () => {
      const i = STAGES.findIndex((s) => `#${s.id}` === window.location.hash);
      if (i >= 0) window.scrollTo({ top: i * window.innerHeight, behavior: "smooth" });
    };
    window.addEventListener("hashchange", onHash);
    const raf = requestAnimationFrame(() => sync(window.scrollY));
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("hashchange", onHash);
    };
  }, [sync]);

  return { ...state, progress: scrollYProgress };
}

/**
 * After looping from the last page back to the first, trackpads / fast wheels keep sending "momentum" scroll
 * events for a second or two. Swallow them until they stop, so the page stays on page 1.
 */
const wrapSettle = { until: 0, hardStop: 0 };
function startWrapSettle() {
  const now = performance.now();
  wrapSettle.until = now + 400;
  wrapSettle.hardStop = now + 3000;
}
if (typeof window !== "undefined") {
  const swallow = (e: Event) => {
    const now = performance.now();
    if (now >= wrapSettle.until || now >= wrapSettle.hardStop) return;
    // Still moving: keep blocking until the momentum has been quiet for a moment.
    wrapSettle.until = Math.min(wrapSettle.hardStop, now + 250);
    e.preventDefault();
    e.stopPropagation();
  };
  window.addEventListener("wheel", swallow, { capture: true, passive: false });
  window.addEventListener("touchmove", swallow, { capture: true, passive: false });
}

function useGoToStage() {
  const reduce = useReducedMotion();
  return useCallback(
    (i: number, instant = false) => {
      const target = document.getElementById(`track-${STAGES[i].id}`);
      if (!target) return;
      window.scrollTo({ top: target.offsetTop, behavior: reduce || instant ? "instant" : "smooth" });
    },
    [reduce],
  );
}

/* ════════════════════════════════════════════════════════════════════════════
 * Page
 * ════════════════════════════════════════════════════════════════════════════ */


export default function Home({ variant = "default" }: { variant?: Variant }) {
  const { index, dir, progress } = useStageController();
  const goTo = useGoToStage();
  const reduce = useReducedMotion();
  const compactUI = useCompactUI();

  const [activeGroup, setActiveGroup] = useState(-1);
  const [activeProject, setActiveProject] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Loop: scrolling on past the end of the last page jumps straight back to the first (instant, so it doesn't
  // flash through the pages in between). Same "pause at the end, then scroll again" rule as the stage scroller.
  // The wheel event that triggers the jump is cancelled, and the momentum after it is swallowed — otherwise that
  // leftover scroll would nudge the page and scroll-snap would land on page 2.
  useEffect(() => {
    if (index !== STAGE_COUNT - 1) return;
    let lastWheel = 0;
    let pushAtEnd = 0; // downward scroll accumulated while already at the very end (one continuous gesture)
    let lockUntil = performance.now() + 700; // ignore the momentum that brought us here
    let touchY = 0;
    let touchAtEnd = false; // the swipe began with everything already read
    const panel = () => document.getElementById("stage-scroll");
    const atEnd = () => {
      const sc = panel();
      const panelDone = !sc || sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 3;
      return panelDone && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    };
    const wrap = () => {
      lockUntil = performance.now() + 1100;
      pushAtEnd = 0;
      startWrapSettle();
      goTo(0, true);
    };
    const onWheel = (e: WheelEvent) => {
      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;
      if (e.deltaY <= 0 || now < lockUntil || !atEnd()) {
        pushAtEnd = 0;
        return;
      }
      // At the end: a fresh scroll (after a short pause) loops right away; or keep pushing down a little more.
      pushAtEnd = gap > 180 ? 0 : pushAtEnd + Math.abs(e.deltaY);
      if (gap > 180 || pushAtEnd > 600) {
        e.preventDefault();
        e.stopPropagation();
        wrap();
      }
    };
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
      touchAtEnd = atEnd();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (performance.now() < lockUntil || !touchAtEnd || !atEnd()) return;
      if (touchY - e.changedTouches[0].clientY > 60) wrap();
    };
    const onKey = (e: KeyboardEvent) => {
      if (!["ArrowDown", "PageDown", " "].includes(e.key)) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(el.tagName))) return;
      if (performance.now() < lockUntil || !atEnd()) return;
      e.preventDefault();
      wrap();
    };
    window.addEventListener("wheel", onWheel, { capture: true, passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, [index, goTo]);

  // Reverse loop: scrolling up past the top of the first page jumps straight to the last page — the mirror of the
  // loop above (same pause-then-scroll rule, same instant jump, momentum swallowed).
  useEffect(() => {
    if (index !== 0) return;
    let lastWheel = 0;
    let pushAtStart = 0; // upward scroll accumulated while already at the very top (one continuous gesture)
    let lockUntil = performance.now() + 700; // ignore the momentum that brought us here
    let touchY = 0;
    let touchAtStart = false; // the swipe began at the very top
    const panel = () => document.getElementById("stage-scroll");
    const atStart = () => {
      const sc = panel();
      const panelTop = !sc || sc.scrollTop <= 3;
      return panelTop && window.scrollY <= 4;
    };
    const wrap = () => {
      lockUntil = performance.now() + 1100;
      pushAtStart = 0;
      startWrapSettle();
      goTo(STAGE_COUNT - 1, true);
    };
    const onWheel = (e: WheelEvent) => {
      if (intro.running || document.querySelector('[role="dialog"][aria-modal="true"]')) return; // intro / popup
      const now = performance.now();
      const gap = now - lastWheel;
      lastWheel = now;
      if (e.deltaY >= 0 || now < lockUntil || !atStart()) {
        pushAtStart = 0;
        return;
      }
      pushAtStart = gap > 180 ? 0 : pushAtStart + Math.abs(e.deltaY);
      if (gap > 180 || pushAtStart > 600) {
        e.preventDefault();
        e.stopPropagation();
        wrap();
      }
    };
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0].clientY;
      touchAtStart = atStart();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (intro.running || document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      if (performance.now() < lockUntil || !touchAtStart || !atStart()) return;
      if (e.changedTouches[0].clientY - touchY > 60) wrap();
    };
    const onKey = (e: KeyboardEvent) => {
      if (intro.running || !["ArrowUp", "PageUp"].includes(e.key)) return;
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT", "BUTTON"].includes(el.tagName))) return;
      if (performance.now() < lockUntil || !atStart()) return;
      e.preventDefault();
      wrap();
    };
    window.addEventListener("wheel", onWheel, { capture: true, passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKey);
    };
  }, [index, goTo]);

  // Hand-gesture navigation: invite on load, toggle anytime from the header.
  const [gesturesOn, setGesturesOn] = useState(false);
  const [targetMode, setTargetMode] = useState(false);
  const [gestureIntro, setGestureIntro] = useState(false);
  // The gestures popup is not shown on its own. The visitor's first scroll is never held back: the page moves on to
  // the next section with all its animations, and once it has arrived the popup offers "scroll" or "hand gestures".
  const [introDone, setIntroDone] = useState(false);
  const onIntroDone = useCallback((formed: boolean) => {
    if (!formed) openPortraitGate(false); // no intro ran: the particles swirl into the face now
    setIntroDone(true);
  }, []);
  // First visit: right after the intro, a short guided tour of the section buttons — each one glows and shows its
  // name in turn, top to bottom, so visitors learn they can jump between sections.
  const [navSpot, setNavSpot] = useState(-1);
  useEffect(() => {
    if (!introDone) return;
    const STEP = 1100; // a calm pace: each button glows and shows its name long enough to read
    const ids = STAGES.map((_, i) => window.setTimeout(() => setNavSpot(i), 1200 + i * STEP));
    ids.push(window.setTimeout(() => setNavSpot(-1), 1200 + STAGES.length * STEP));
    return () => ids.forEach((id) => window.clearTimeout(id));
  }, [introDone]);
  // Someone who has used hand gestures (now or on an earlier visit) never needs the tutorial popup again,
  // even after switching gestures off to carry on with the mouse or touch.
  const gesturesOnRef = useRef(gesturesOn);
  const gesturesUsed = useRef(false);
  useEffect(() => {
    gesturesOnRef.current = gesturesOn;
    if (gesturesOn) {
      gesturesUsed.current = true;
      try {
        localStorage.setItem("gestures-used", "1");
      } catch {}
    }
  }, [gesturesOn]);
  useEffect(() => {
    try {
      if (localStorage.getItem("gestures-used")) gesturesUsed.current = true;
    } catch {}
  }, []);
  const popupShown = useRef(false);
  const popupTimer = useRef(0);
  useEffect(() => {
    if (!introDone || popupShown.current || index === 0 || gesturesOn || gesturesUsed.current) return;
    popupShown.current = true;
    // After the page change has played out. Not cancelled if the visitor keeps scrolling: it still appears once.
    // Not when hand gestures are already on: the visitor has found them, no need to offer them.
    popupTimer.current = window.setTimeout(() => {
      if (!gesturesOnRef.current && !gesturesUsed.current) setGestureIntro(true);
    }, 3200);
  }, [introDone, index, gesturesOn]);
  useEffect(() => () => window.clearTimeout(popupTimer.current), []);
  // After "Let's do it": a short animated guide to navigating with the hand.
  const [guideOpen, setGuideOpen] = useState(false);
  const closeGuide = useCallback(() => setGuideOpen(false), []);
  const acceptGestures = useCallback(() => {
    setGestureIntro(false);
    setGesturesOn(true);
    setGuideOpen(true);
  }, []);
  const skipGestures = useCallback(() => setGestureIntro(false), []);
  // Brief "Moved to …" flash whenever a gesture navigates.
  const [gestureFlash, setGestureFlash] = useState<GestureConfirm | null>(null);
  useEffect(() => {
    if (!gestureFlash) return;
    const id = window.setTimeout(() => setGestureFlash(null), 1600);
    return () => window.clearTimeout(id);
  }, [gestureFlash]);
  const onFingers = useCallback(
    (n: number) => {
      const target = GESTURE_TARGETS.find((g) => g.fingers === n);
      if (target) {
        setGestureFlash({ id: Date.now(), page: n, label: target.label, stage: n - 1 });
      }
      // 1 Intro · 2 Tech stack · 3 Projects · 4 Experience · 5 Contact — one page each
      if (n >= 1 && n <= STAGE_COUNT) goTo(n - 1);
    },
    [goTo],
  );

  // Thumb gesture inside the current page: step through cards / projects, or scroll the panel.
  const scrollPanelTo = useCallback((selector: string) => {
    // Keep an element fully visible inside the left panel, scrolling only as much as needed
    // (never the page track itself). Padding clears the panel's top/bottom fades.
    const sc = document.getElementById("stage-scroll");
    const el = sc?.querySelector<HTMLElement>(selector);
    if (!sc || !el) return;
    const pad = 64;
    const box = sc.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    let delta = 0;
    if (r.top < box.top + pad) delta = r.top - (box.top + pad); // above view → scroll up
    else if (r.bottom > box.bottom - pad) {
      // below view → scroll down just enough; if the card is taller than the view, align its top
      delta = Math.min(r.bottom - (box.bottom - pad), r.top - (box.top + pad));
    }
    if (Math.abs(delta) > 2) sc.scrollBy({ top: delta, behavior: "smooth" });
  }, []);
  // Open a project.
  // Phones / tablets: first scroll its title up to the top of the text area, then open it there. While it opens
  // (and the previous one closes above it), the title is held in place, so nothing jumps afterwards.
  // Desktop: open it, then scroll only if it isn't fully visible.
  const openProject = useCallback(
    (i: number) => {
      const sc = document.getElementById("stage-scroll");
      const el = sc?.querySelector<HTMLElement>(`[data-project="${i}"]`);
      if (!compactUI || !sc || !el) {
        setActiveProject(i);
        window.setTimeout(() => scrollPanelTo(`[data-project="${i}"]`), 380); // after the accordion opens
        return;
      }
      const pad = 52; // clears the panel's soft top fade
      // Particles hold still through the scroll and the open, then morph into the new project's diagram.
      uiBusy.until = performance.now() + 1100;
      const offset = () => el.getBoundingClientRect().top - (sc.getBoundingClientRect().top + pad);
      // Near the end of the list there may not be enough room to bring the title to the top. Add just enough
      // temporary space at the bottom so the scroll can get there, and trim it back once the project is open.
      const BASE_PAD = 12; // the panel's own bottom padding (py-3)
      const extraPad = () => Math.max(0, (parseFloat(sc.style.paddingBottom) || BASE_PAD) - BASE_PAD);
      const makeRoom = (target: number) => {
        // Only ever grow the space here (shrinking it mid-scroll would shift the list); trimRoom shrinks it later.
        const max = sc.scrollHeight - sc.clientHeight - extraPad();
        const need = Math.ceil(target - max) + 2;
        if (need > extraPad()) sc.style.paddingBottom = `${BASE_PAD + need}px`;
      };
      const trimRoom = () => {
        const max = sc.scrollHeight - sc.clientHeight - extraPad();
        const need = sc.scrollTop - max;
        sc.style.paddingBottom = need > 0 ? `${BASE_PAD + Math.ceil(need)}px` : "";
      };
      const openInPlace = () => {
        setActiveProject(i);
        const t0 = performance.now();
        const hold = () => {
          // Keep the title at the top while the previous project (above, off screen) closes and this one opens.
          // Pushed up (the project above closing): correct at once. Still a little low: ease the rest of the way.
          const d = offset();
          if (d < -0.5) sc.scrollTop += d;
          else if (d > 0.5) sc.scrollTop += Math.max(0.5, d * 0.3);
          if (performance.now() - t0 < 450) requestAnimationFrame(hold);
          else trimRoom();
        };
        requestAnimationFrame(hold);
      };
      const d = offset();
      if (Math.abs(d) > 2) {
        makeRoom(sc.scrollTop + d);
        sc.scrollBy({ top: d, behavior: "smooth" });
        // Open once the scroll has actually finished (title in place, or the scroll stopped), at most ~0.8 s.
        const t0 = performance.now();
        let lastTop = sc.scrollTop;
        let still = 0;
        const wait = () => {
          still = Math.abs(sc.scrollTop - lastTop) < 0.5 ? still + 1 : 0;
          lastTop = sc.scrollTop;
          if (Math.abs(offset()) < 2 || still >= 3 || performance.now() - t0 > 800) openInPlace();
          else requestAnimationFrame(wait);
        };
        requestAnimationFrame(wait);
      } else openInPlace();
    },
    [compactUI, scrollPanelTo],
  );
  const onStep = useCallback(
    (dir: 1 | -1) => {
      const sc = document.getElementById("stage-scroll");
      if (index === 1) {
        // Tech stack: select the next / previous card (also lights its orbit on the right).
        const at = STACK_CARD_ORDER.indexOf(activeGroup);
        const next = at < 0 ? (dir > 0 ? 0 : STACK_CARD_ORDER.length - 1) : Math.min(STACK_CARD_ORDER.length - 1, Math.max(0, at + dir));
        const group = STACK_CARD_ORDER[next];
        setActiveGroup(group);
        if (next === 0) sc?.scrollTo({ top: 0, behavior: "smooth" }); // first card: show the page heading too
        else window.setTimeout(() => scrollPanelTo(`[data-group="${group}"]`), 30);
      } else if (index === 2) {
        // Projects: open the next / previous accordion item and bring it into view.
        const next = Math.min(PROJECTS.length - 1, Math.max(0, activeProject + dir));
        openProject(next);
      } else if (sc) {
        // Experience, Intro, Contact: scroll the panel a comfortable chunk.
        sc.scrollBy({ top: dir * sc.clientHeight * 0.55, behavior: "smooth" });
      }
    },
    [index, activeGroup, activeProject, scrollPanelTo, openProject],
  );

  const scene: Scene =
    index === 0
      ? { kind: "portrait" }
      : index === 1
        ? { kind: "stack", group: activeGroup }
        : index === 2
          ? { kind: "flow", project: activeProject }
          : index === 3
            ? { kind: "globe", variant: "experience" }
            : { kind: "globe", variant: "contact" };

  // Phones / tablets: graphics band on top except on the globe pages; the game opens full screen instead.
  const mobileBand = scene.kind !== "globe";
  const [mobileGame, setMobileGame] = useState(false);
  const noGesture = useCallback(() => {}, []);

  // Globe screens: a one-time animated tip per mode (hand gestures vs mouse). It closes on ✕, after a while,
  // or once the visitor destroys a satellite.
  const hintMode: "gesture" | "mouse" = gesturesOn ? "gesture" : "mouse";
  // Game guides open only from the "Let's play!" button or the "?" icon — never automatically.
  const [hintSeen, setHintSeen] = useState({ gesture: true, mouse: true });
  const showGameHint = (scene.kind === "globe" || mobileGame) && !hintSeen[hintMode] && !gestureIntro && !guideOpen;
  const dismissHint = useCallback(() => setHintSeen((h) => ({ ...h, [hintMode]: true })), [hintMode]);
  const replayHint = useCallback(() => setHintSeen((h) => ({ ...h, [hintMode]: false })), [hintMode]);
  const [startGame, setStartGame] = useState(0);
  const [stopGame, setStopGame] = useState(0);
  // Escape leaves game mode (unless a dialog is open — Escape closes that instead).
  useEffect(() => {
    if (!gesturesOn || !targetMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      setStopGame((n) => n + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [gesturesOn, targetMode]);
  const playNow = useCallback(() => {
    setStartGame((n) => n + 1);
    setHintSeen((h) => ({ ...h, gesture: true }));
  }, []);
  useEffect(() => {
    if (!showGameHint) return;
    const id = hintMode === "mouse" ? window.setTimeout(dismissHint, 14000) : 0;
    window.addEventListener(SAT_DESTROYED_EVENT, dismissHint);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener(SAT_DESTROYED_EVENT, dismissHint);
    };
  }, [showGameHint, dismissHint, hintMode]);


  return (
    <VariantContext.Provider value={VARIANTS[variant]}>
      {/* Invisible scroll track: one 100vh snap band per stage */}
      <div aria-hidden className="relative">
        {STAGES.map((s) => (
          <div key={s.id} id={`track-${s.id}`} className="h-svh snap-start [scroll-snap-stop:always]" />
        ))}
      </div>

      {/* Locked 100vh stage */}
      <div className="fixed inset-0 overflow-hidden">
        <AmbientBackdrop progress={progress} stage={index} />

        {/* Desktop: 7/12 content · 5/12 graphics. Phones / tablets: graphics in a clear band on top, content below;
            the globe pages show no graphics there (the game has its own full-screen page). */}
        <div className="absolute inset-0 lg:grid lg:grid-cols-12 lg:grid-rows-1">
          {/* Right: dynamic graphical stage */}
          <motion.div
            className={`${mobileBand ? "absolute inset-x-0 top-0 h-[38svh]" : "hidden"} lg:relative lg:inset-auto lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:block lg:h-auto`}
          >
            <NebulaSmoke vivid={index === 0} />
            <ParticleStage scene={scene} />
            <div aria-hidden className="pointer-events-none absolute inset-y-[12%] left-0 hidden w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent lg:block" />
            <SceneCaption scene={scene} gestures={gesturesOn} targetMode={gesturesOn && targetMode} onPlay={replayHint} />
            <AnimatePresence>{showGameHint && hintMode === "mouse" && <GameHint key="mouse" onClose={dismissHint} />}</AnimatePresence>
          </motion.div>
          {/* Phones: soft fade where the graphics band meets the content */}
          {mobileBand && (
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-[calc(38svh-3rem)] h-12 bg-gradient-to-b from-transparent to-bg lg:hidden" />
          )}

          {/* Left: data & cards */}
          <main
            className={`pointer-events-none absolute inset-x-0 bottom-0 ${mobileBand ? "top-[38svh]" : "top-0"} [perspective:1400px] lg:relative lg:top-0 lg:col-span-7 lg:col-start-1 lg:row-start-1`}
          >
            <div className="h-full w-full">
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.section
                  key={STAGES[index].id}
                  id={STAGES[index].id}
                  aria-label={STAGES[index].title}
                  custom={dir}
                  variants={reduce ? reducedStageVariants : compactUI ? compactStageVariants : stageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  className={`pointer-events-auto absolute inset-0 flex items-center ${
                    // Hero: start just under the stage counter and use the full height down to the scroll pill.
                    index === 0 ? "lg:items-start lg:pt-[max(3.25rem,calc((100vh-44rem)/2))]" : ""
                  }`}
                >
                  <div className="w-full px-4 sm:px-8 lg:pr-8 lg:pl-10 xl:pr-12 xl:pl-14 2xl:pl-[max(3.5rem,calc(50vw-44rem))]">
                    <StageScroller
                      resetKey={STAGES[index].id}
                      onNext={() => index < STAGE_COUNT - 1 && goTo(index + 1)}
                      onPrev={() => index > 0 && goTo(index - 1)}
                      onMoreChange={setHasMore}
                      tall={index === 0}
                      band={mobileBand}
                    >
                      <div
                        className={`mx-auto w-full max-w-xl lg:mx-0 lg:max-w-none ${
                          // Phones: leave room on the right for the section icons wherever they sit over the text
                          // (pages without the graphics band, or when the gesture window pushes them down).
                          !mobileBand && !gesturesOn ? "max-sm:pr-10" : ""
                        } ${
                          // Hand gestures on, pages without the graphics band (phones / tablets): only the page heading
                          // makes room for the gesture window in the top-right corner — smaller text, kept clear of it.
                          // The heading is at least as tall as the window, so the text under it always starts below the window
                          // (wide phones fit the heading in fewer lines). Everything below the heading stays full width.
                          gesturesOn && !mobileBand
                            ? "max-lg:[&>div>h2:first-of-type]:pr-[8.25rem] max-lg:[&>div>h2:first-of-type]:text-[1.625rem] max-lg:[&>div>h2:first-of-type]:leading-[1.15] max-lg:[&>div>h2:first-of-type]:min-h-[6rem] sm:max-lg:[&>div>h2:first-of-type]:min-h-[7.5rem] sm:max-lg:[&>div>h2:first-of-type]:pr-[9.5rem] sm:max-lg:[&>div>h2:first-of-type]:text-[2rem]"
                            : ""
                        }`}
                      >
                        {index === 0 && <HeroStage onNavigate={goTo} />}
                        {index === 1 && <StackStage activeGroup={activeGroup} onGroup={setActiveGroup} />}
                        {index === 2 && (
                          <ProjectsStage
                            activeProject={activeProject}
                            onProject={openProject}
                          />
                        )}
                        {index === 3 && <ExperienceStage />}
                        {index === 4 && <ContactStage />}
                      </div>
                    </StageScroller>
                  </div>
                </motion.section>
              </AnimatePresence>
            </div>
            <ScrollHint visible={index === 0 && !hasMore} />
          </main>
        </div>

        <ProgressDots
          active={index}
          progress={progress}
          onNavigate={goTo}
          pulse={gestureFlash}
          spotlight={navSpot}
          gestures={gesturesOn}
        />
        {/* Top-right toolbar: (phones, last page) game button + hand gestures */}
        <div className="absolute top-3 right-3 z-40 flex items-start gap-2 sm:top-4 sm:right-5">
          <AnimatePresence>
            {index === STAGE_COUNT - 1 && (
              <motion.button
                key="mobile-play"
                type="button"
                onClick={() => setMobileGame(true)}
                aria-label="Play the satellite game"
                title="Play the satellite game"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  boxShadow: ["0 0 8px rgba(251,146,60,0.4)", "0 0 22px rgba(251,146,60,0.85)", "0 0 8px rgba(251,146,60,0.4)"],
                }}
                exit={{ opacity: 0, scale: 0.6 }}
                transition={{ boxShadow: { duration: 2, repeat: Infinity }, default: { duration: 0.25 } }}
                className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-bg lg:hidden"
              >
                <Gamepad2 className="h-5 w-5" aria-hidden />
              </motion.button>
            )}
          </AnimatePresence>
          <HandGestures
          enabled={gesturesOn}
          onEnabledChange={setGesturesOn}
          // Full-screen game on phones: the hand is for aiming, not for changing pages (the front camera also
          // sees the finger tapping the screen, which would otherwise jump to page 1 behind the game).
          onFingers={mobileGame ? noGesture : onFingers}
          onStep={mobileGame ? noGesture : onStep}
          confirm={gestureFlash}
          aimMode={scene.kind === "globe" || mobileGame}
          onTargetModeChange={setTargetMode}
          startGame={startGame}
          stopGame={stopGame}
        />
        </div>
        <StageCounter active={index} />
      </div>
      <MobileGame
        open={mobileGame}
        onClose={() => {
          setMobileGame(false);
          // Leaving the game screen (Back or Esc) also leaves hand-gesture game mode.
          if (gesturesOn && targetMode) setStopGame((n) => n + 1);
        }}
        gestures={gesturesOn}
        playing={gesturesOn && targetMode}
        onHowTo={replayHint}
      />
      <GestureIntroModal open={gestureIntro} onAccept={acceptGestures} onSkip={skipGestures} />
      <OpeningIntro onDone={onIntroDone} />
      <SiteSummary />
      <GestureGuideModal open={guideOpen} onClose={closeGuide} />
      <GestureGameModal open={showGameHint && hintMode === "gesture"} onClose={dismissHint} onPlay={playNow} />
    </VariantContext.Provider>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
 * Hand-gesture navigation (webcam → MediaPipe Hand Landmarker → finger count → stage)
 * Everything runs on-device; video frames never leave the browser.
 * ════════════════════════════════════════════════════════════════════════════ */

/** Thumb-gesture stepping order on the Tech stack page: Core expertise, then the four stack cards. */
const STACK_CARD_ORDER = [4, 0, 1, 2, 3];

/** What each finger count does. */
const GESTURE_TARGETS = [
  { fingers: 1, label: "Intro" },
  { fingers: 2, label: "Tech stack" },
  { fingers: 3, label: "Projects" },
  { fingers: 4, label: "Experience" },
  { fingers: 5, label: "Contact" },
] as const;

const MEDIAPIPE_VERSION = "1.2.2"; // keep in sync with package.json
const HAND_MODEL_URL =
  "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task";
const GESTURE_HOLD_MS = 450; // a count must be held this long before it navigates
const GESTURE_DETECT_INTERVAL_MS = 66; // ~15 detections per second
const THUMB_HOLD_MS = 350; // thumb up/down must be held this long before the first step
const THUMB_REPEAT_MS = 950; // …then it repeats at this pace while held
// Gesture tokens: 1–5 finger counts, plus the two thumb gestures.
const TOKEN_THUMB_UP = 101; // back / scroll up
const TOKEN_THUMB_DOWN = 102; // next / scroll down
const TOKEN_AIM = 103; // target mode: index finger aims at satellites, pinch fires
const TOKEN_FIST = 104; // game mode only: hold a fist to exit
const FIST_HOLD_MS = 500;

/**
 * Hand aiming, shared between the gesture tracker (writer) and the globe renderer (reader) without
 * React re-renders. x / y are 0–1 across the globe panel; `fire` counts pinches.
 */
const handAim = { active: false, x: 0.5, y: 0.5, fire: 0, at: 0 };
/** Phones: true while the visitor is swipe-scrolling the text panel (the particles pause so scrolling stays smooth). */
const touchScroll = { active: false };
/** Phones: the particles hold still until this time (e.g. while a project scrolls into view and opens). */
const uiBusy = { until: 0 };
const AIM_DETECT_INTERVAL_MS = 33; // ~30 detections per second while aiming

/** One Euro filter: smooths jitter when the hand is still, stays responsive when it moves fast. */
function makeOneEuro(minCutoff = 1.4, beta = 0.9, dCutoff = 1) {
  let x = NaN, dx = 0, last = 0;
  const alpha = (cutoff: number, dt: number) => 1 / (1 + 1 / (2 * Math.PI * cutoff * dt));
  return {
    reset() { x = NaN; },
    next(v: number, now: number) {
      if (Number.isNaN(x)) { x = v; last = now; dx = 0; return v; }
      const dt = Math.max(1e-3, (now - last) / 1000);
      last = now;
      const ad = alpha(dCutoff, dt);
      dx = ad * ((v - x) / dt) + (1 - ad) * dx;
      const a = alpha(minCutoff + beta * Math.abs(dx), dt);
      x = a * v + (1 - a) * x;
      return x;
    },
  };
}
const AIM_BOX = { x0: 0.17, x1: 0.83, y0: 0.13, y1: 0.77 }; // part of the camera frame mapped onto the panel

type Landmark = { x: number; y: number; z: number };
type HandLandmarkerLike = { detectForVideo(v: HTMLVideoElement, ts: number): { landmarks: Landmark[][] }; close(): void };

let handLandmarkerPromise: Promise<HandLandmarkerLike> | null = null;
/** Load the model once per page (lazily — only when gestures are turned on). */
function loadHandLandmarker() {
  handLandmarkerPromise ??= (async () => {
    const { FilesetResolver, HandLandmarker } = await import("@mediapipe/tasks-vision");
    const fileset = await FilesetResolver.forVisionTasks(
      `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${MEDIAPIPE_VERSION}/wasm`,
    );
    const make = (delegate: "GPU" | "CPU") =>
      HandLandmarker.createFromOptions(fileset, {
        baseOptions: { modelAssetPath: HAND_MODEL_URL, delegate },
        runningMode: "VIDEO",
        numHands: 1,
      });
    try {
      return (await make("GPU")) as unknown as HandLandmarkerLike;
    } catch {
      return (await make("CPU")) as unknown as HandLandmarkerLike;
    }
  })().catch((err) => {
    handLandmarkerPromise = null; // allow a retry later
    throw err;
  });
  return handLandmarkerPromise;
}

/**
 * Which fingers are raised (thumb, index, middle, ring, pinky) from the 21 hand landmarks.
 * Landmarks are normalised to the frame's width/height, so x is rescaled by the frame aspect to get
 * true distances (otherwise sideways distances — like an extended thumb — come out ~25% short).
 * Rotation-tolerant: everything is measured from the wrist / palm centre.
 */
function fingersUp(raw: Landmark[], aspect: number): boolean[] {
  const lm = raw.map((l) => ({ x: l.x * aspect, y: l.y, z: l.z }));
  const d = (a: Landmark, b: Landmark) => Math.hypot(a.x - b.x, a.y - b.y);
  const wrist = lm[0];
  const size = d(lm[0], lm[9]) || 1e-3; // wrist → middle knuckle
  // Index, middle, ring, pinky: tip clearly farther from the wrist than the middle joint.
  const four = ([[8, 6], [12, 10], [16, 14], [20, 18]] as const).map(([tip, pip]) => d(lm[tip], wrist) > d(lm[pip], wrist) * 1.1);
  // Thumb: tip well away from the palm centre and from the index knuckle, and beyond its own joint.
  const palm = [0, 5, 9, 13, 17].reduce((acc, i) => ({ x: acc.x + lm[i].x / 5, y: acc.y + lm[i].y / 5, z: 0 }), { x: 0, y: 0, z: 0 });
  const thumb = d(lm[4], palm) > size * 0.7 && d(lm[4], lm[5]) > size * 0.42 && d(lm[4], palm) > d(lm[3], palm);
  return [thumb, ...four];
}

/** Thumb-only pose pointing clearly up or down: "up" / "down", otherwise null. */
function thumbDirection(raw: Landmark[], up: boolean[], aspect: number): "up" | "down" | null {
  if (!up[0] || up[1] || up[2] || up[3] || up[4]) return null;
  const size = Math.hypot((raw[0].x - raw[9].x) * aspect, raw[0].y - raw[9].y) || 1e-3;
  const dx = (raw[4].x - raw[2].x) * aspect;
  const dy = raw[4].y - raw[2].y; // screen y grows downward
  if (Math.abs(dy) < Math.abs(dx) * 1.2 || Math.abs(dy) < size * 0.35) return null; // sideways / unclear
  return dy < 0 ? "up" : "down";
}

const HAND_LINKS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [17, 18], [18, 19], [19, 20], [0, 17],
];

type GestureStatus = "off" | "loading" | "on" | "denied" | "error";
/** A gesture-triggered navigation, used for the confirmation cues (gesture window + progress dot). */
type GestureConfirm = { id: number; page: number; label: string; stage: number };

/**
 * Header toggle + live camera preview. When enabled it asks for the camera, runs hand tracking
 * and calls `onFingers(n)` once a finger count has been held steady.
 */
function HandGestures({
  enabled,
  onEnabledChange,
  onFingers,
  onStep,
  confirm,
  aimMode = false,
  onTargetModeChange,
  startGame = 0,
  stopGame = 0,
}: {
  /** Bump to switch game mode off (Escape key). */
  stopGame?: number;
  /** Bump to switch game mode on right away (the "Let's play" button in the game guide). */
  startGame?: number;
  /** Target mode switched on / off (fist hold on the globe screens). */
  onTargetModeChange?: (on: boolean) => void;
  /** Globe screens: one finger aims at satellites and a pinch destroys the locked one. */
  aimMode?: boolean;
  enabled: boolean;
  onEnabledChange: (on: boolean) => void;
  onFingers: (n: number) => void;
  /** Thumb gesture inside the current page: +1 = next / scroll down, -1 = back / scroll up. */
  onStep: (dir: 1 | -1) => void;
  /** Gesture navigation just happened: flash the window and show "Moved to …". */
  confirm?: GestureConfirm | null;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<GestureStatus>("off");
  const [targetMode, setTargetMode] = useState(false);
  const forceGameRef = useRef(false);
  const forceExitRef = useRef(false);
  useEffect(() => {
    if (startGame) forceGameRef.current = true;
  }, [startGame]);
  useEffect(() => {
    if (stopGame) forceExitRef.current = true;
  }, [stopGame]);
  const onTargetRef = useRef(onTargetModeChange);
  useEffect(() => {
    onTargetRef.current = onTargetModeChange;
  }, [onTargetModeChange]);
  useEffect(() => {
    onTargetRef.current?.(targetMode);
  }, [targetMode]);
  const [live, setLive] = useState({ fingers: 0, hold: 0, fired: 0, seen: false, up: [false, false, false, false, false] });
  const onFingersRef = useRef(onFingers);
  const onStepRef = useRef(onStep);
  const aimModeRef = useRef(aimMode);
  useEffect(() => {
    onFingersRef.current = onFingers;
    onStepRef.current = onStep;
    aimModeRef.current = aimMode;
  }, [onFingers, onStep, aimMode]);

  useEffect(() => {
    if (!enabled) return;
    const video = videoRef.current;
    if (!video) return;
    let cancelled = false;
    let stream: MediaStream | null = null;
    let timer = 0;
    // Steady-hold state machine
    let candidate = 0;
    let since = 0;
    let fired = 0;
    let emptySince = 0;
    let lastStep = 0;
    let pinched = false;
    let targetOn = false; // target mode: page gestures paused, index aims, pinch fires
    let lastLiveKey = "";
    const fx = makeOneEuro();
    const fy = makeOneEuro();
    let fistArmed = true; // a fist toggles once; it must be released before it can toggle again

    const start = async () => {
      setStatus("loading");
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 320 }, height: { ideal: 240 } },
          audio: false,
        });
        if (cancelled) return;
        video.srcObject = stream;
        await video.play();
        const landmarker = await loadHandLandmarker();
        if (cancelled) return;
        setStatus("on");

        const tick = () => {
          if (cancelled) return;
          const now = performance.now();
          if (forceGameRef.current && aimModeRef.current) {
            forceGameRef.current = false; // "Let's play" pressed in the guide: game mode on right away
            targetOn = true;
            fistArmed = false;
            setTargetMode(true);
          }
          if (forceExitRef.current) {
            forceExitRef.current = false; // Escape pressed: leave game mode
            targetOn = false;
            handAim.active = false;
            setTargetMode(false);
          }
          // token: 1–5 = finger count, TOKEN_THUMB_* = thumb gesture, -1 = unclear pose, 0 = no hand
          let n = 0;
          let up = [false, false, false, false, false];
          let hand: Landmark[] | undefined;
          if (video.readyState >= 2) {
            hand = landmarker.detectForVideo(video, now).landmarks[0];
            if (hand) {
              const aspect = (video.videoWidth || 4) / (video.videoHeight || 3);
              up = fingersUp(hand, aspect);
              const thumb = thumbDirection(hand, up, aspect);
              const count = up.filter(Boolean).length;
              n = thumb ? (thumb === "down" ? TOKEN_THUMB_DOWN : TOKEN_THUMB_UP) : up[0] && count === 1 ? -1 : count;
              if (!aimModeRef.current && targetOn) {
                targetOn = false; // left the globe screens
                setTargetMode(false);
              }
              // Fist (globe screens only): held, it switches target mode on / off.
              // A held fist only EXITS game mode; starting is done with the "Let's play" button.
              if (targetOn && aimModeRef.current && count === 0 && !thumb) n = TOKEN_FIST;
              // Target mode: index out (or pinching) with the other three fingers folded aims; anything else is ignored.
              const size = Math.hypot((hand[0].x - hand[9].x) * aspect, hand[0].y - hand[9].y) || 1e-3;
              const gap = Math.hypot((hand[4].x - hand[8].x) * aspect, hand[4].y - hand[8].y) / size;
              const folded = !up[2] && !up[3] && !up[4];
              // The index must reach out past its knuckle (a fist curls it back and must not count as a pinch).
              const reach = Math.hypot((hand[8].x - hand[0].x) * aspect, hand[8].y - hand[0].y) > Math.hypot((hand[5].x - hand[0].x) * aspect, hand[5].y - hand[0].y) * 1.05;
              if (targetOn && n !== TOKEN_FIST && folded && !thumb && reach && (up[1] || gap < 0.45)) {
                n = TOKEN_AIM;
                // Pinch with hysteresis; each new pinch fires once.
                if (!pinched && gap < 0.3) {
                  pinched = true;
                  handAim.fire++;
                } else if (pinched && gap > 0.5) pinched = false;
                // Aim with the index tip (mirrored, like a mirror), filtered. Hold the point only while a pinch is
                // actually closing / closed, so a thumb resting near the index never freezes the crosshair.
                if (!pinched && gap > 0.38) {
                  const rx = (1 - hand[8].x - AIM_BOX.x0) / (AIM_BOX.x1 - AIM_BOX.x0);
                  const ry = (hand[8].y - AIM_BOX.y0) / (AIM_BOX.y1 - AIM_BOX.y0);
                  handAim.x = Math.min(1, Math.max(0, fx.next(rx, now)));
                  handAim.y = Math.min(1, Math.max(0, fy.next(ry, now)));
                }
                handAim.active = true;
                handAim.at = now;
              } else {
                // Keep the last aim alive briefly (the globe keeps showing it for a moment) — one misread frame
                // must not reset the crosshair.
                if (now - handAim.at > 300) {
                  handAim.active = false;
                  fx.reset();
                  fy.reset();
                }
                pinched = false;
                if (targetOn && n !== TOKEN_FIST) n = -1; // page gestures are paused in target mode
              }
            }
          }
          if (!hand && now - handAim.at > 300) handAim.active = false;
          if (!targetOn) handAim.active = false;
          drawHand(hand);

          if (n !== TOKEN_FIST) fistArmed = true;
          if (n <= 0) {
            if (!emptySince) emptySince = now;
            if (now - emptySince > 300) fired = 0; // hand gone: allow the same gesture to fire again
            candidate = 0;
          } else {
            emptySince = 0;
            if (n !== candidate) {
              candidate = n;
              since = now;
              lastStep = 0; // a fresh gesture steps as soon as it's held; the repeat delay is only for a continued hold
            }
            if (n === TOKEN_AIM) {
              // Aiming is handled by the globe; it never navigates.
              fired = 0;
            } else if (n === TOKEN_FIST) {
              if (fistArmed && now - since >= FIST_HOLD_MS) {
                fistArmed = false;
                targetOn = false;
                handAim.active = false;
                setTargetMode(false);
                fired = 0;
              }
            } else if (n >= 100) {
              // Thumb up/down: step within the page, repeating while held.
              if (now - since >= THUMB_HOLD_MS && now - lastStep >= THUMB_REPEAT_MS) {
                lastStep = now;
                fired = n;
                onStepRef.current(n === TOKEN_THUMB_DOWN ? 1 : -1);
              }
            } else if (n !== fired && now - since >= GESTURE_HOLD_MS) {
              fired = n;
              onFingersRef.current(n);
            }
          }
          const holdMs = candidate === TOKEN_FIST ? FIST_HOLD_MS : candidate >= 100 ? THUMB_HOLD_MS : GESTURE_HOLD_MS;
          const hold = candidate === TOKEN_AIM ? 1 : candidate === TOKEN_FIST ? (fistArmed ? Math.min(1, (now - since) / holdMs) : 1) : candidate && candidate !== fired ? Math.min(1, (now - since) / holdMs) : candidate ? 1 : 0;
          // Re-render the window only when what it shows changes (tracking runs up to 30×/s while aiming).
          const liveKey = `${candidate}|${Math.round(hold * 20)}|${fired}|${!!hand}|${up.join("")}`;
          if (liveKey !== lastLiveKey) {
            lastLiveKey = liveKey;
            setLive({ fingers: candidate, hold, fired, seen: !!hand, up });
          }
          timer = window.setTimeout(tick, targetOn ? AIM_DETECT_INTERVAL_MS : GESTURE_DETECT_INTERVAL_MS);
        };
        tick();
      } catch (err) {
        if (cancelled) return;
        const name = (err as { name?: string })?.name;
        setStatus(name === "NotAllowedError" || name === "SecurityError" ? "denied" : "error");
        onEnabledChange(false);
      }
    };

    const drawHand = (hand?: Landmark[]) => {
      const c = overlayRef.current;
      if (!c) return;
      const g = c.getContext("2d")!;
      g.clearRect(0, 0, c.width, c.height);
      if (!hand) return;
      // Fit the hand into the panel (centred, scaled up) so it reads as a clean graphic.
      let minX = 1, minY = 1, maxX = 0, maxY = 0;
      for (const l of hand) {
        minX = Math.min(minX, l.x); maxX = Math.max(maxX, l.x);
        minY = Math.min(minY, l.y); maxY = Math.max(maxY, l.y);
      }
      // Landmarks are normalised to the 4:3 video frame (same aspect as this canvas), so scale x and y equally.
      const sc = Math.min(0.72 / Math.max(maxX - minX, 1e-3), 0.78 / Math.max(maxY - minY, 1e-3));
      const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
      const P = (l: Landmark) => [c.width / 2 + (l.x - cx) * c.width * sc, c.height / 2 + (l.y - cy) * c.height * sc] as const;
      const grad = g.createLinearGradient(0, 0, c.width, c.height);
      grad.addColorStop(0, "#22d3ee");
      grad.addColorStop(1, "#a78bfa");
      g.lineCap = "round";
      g.lineJoin = "round";
      g.shadowColor = "rgba(34,211,238,0.8)";
      g.shadowBlur = 10;
      g.strokeStyle = grad;
      g.lineWidth = 3;
      g.beginPath();
      for (const [a, b] of HAND_LINKS) {
        const [ax, ay] = P(hand[a]);
        const [bx, by] = P(hand[b]);
        g.moveTo(ax, ay);
        g.lineTo(bx, by);
      }
      g.stroke();
      g.shadowBlur = 0;
      g.fillStyle = "#e0f2fe";
      hand.forEach((l, i) => {
        const [x, y] = P(l);
        g.beginPath();
        g.arc(x, y, [4, 8, 12, 16, 20].includes(i) ? 4.5 : 2.4, 0, Math.PI * 2);
        g.fill();
      });
      g.fillStyle = "#c4b5fd";
      for (const tip of [4, 8, 12, 16, 20]) {
        const [x, y] = P(hand[tip]);
        g.beginPath();
        g.arc(x, y, 2.2, 0, Math.PI * 2);
        g.fill();
      }
    };

    start();
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      handAim.active = false;
      setTargetMode(false);
      stream?.getTracks().forEach((tr) => tr.stop());
      video.srcObject = null;
      setStatus((st) => (st === "denied" || st === "error" ? st : "off"));
      setLive({ fingers: 0, hold: 0, fired: 0, seen: false, up: [false, false, false, false, false] });
    };
  }, [enabled, onEnabledChange]);

  const active = enabled && status === "on";
  const target = GESTURE_TARGETS.find((g) => g.fingers === live.fingers);
  const aiming = live.fingers === TOKEN_AIM;
  const fist = live.fingers === TOKEN_FIST;
  const thumbToken = live.fingers >= 100 && !aiming && !fist ? live.fingers : 0;
  const phoneStatus =
    status === "loading" ? "Loading…"
      : status === "denied" ? "Camera blocked"
        : status === "error" ? "Tap to retry"
          : confirm ? `Moved to ${confirm.label}`
            : fist ? (live.hold < 1 ? "Hold to exit…" : "Game mode off")
              : aiming ? "Pinch to destroy"
                : targetMode ? "Game mode on"
                  : !live.seen ? "Show your hand"
                    : thumbToken === TOKEN_THUMB_DOWN ? "Next ↓"
                      : thumbToken === TOKEN_THUMB_UP ? "Back ↑"
                        : target ? (live.fired === live.fingers ? `On ${target.label}` : `Hold → ${target.label}`)
                          : "Show 1–5 fingers";
  const toggleLabel =
    status === "loading" ? "Starting camera…"
      : active ? "Hand gestures on"
        : status === "denied" ? "Camera blocked — allow it in your browser's site settings, then try again"
          : status === "error" ? "Couldn't start hand tracking — click to retry"
            : "Hand gestures off";

  return (
    <>
      {/* One panel (top-right): the toggle row is its header, and the live preview unfolds below it. */}
      <div
        className={`glass relative overflow-hidden rounded-[20px] transition-[border-color,box-shadow] duration-300 sm:w-36 ${
          // Phones: a smaller window with a near-solid backdrop, so the graphics behind it don't show through.
          enabled ? "w-32 max-sm:bg-bg/90 sm:w-36" : ""
        } ${
          confirm
            ? "border-primary/70 shadow-[0_0_28px_-4px_rgb(34_211_238/0.7)]"
            : targetMode
              ? "border-amber-300/60 shadow-[0_0_24px_-4px_rgb(252_211_77/0.5)]"
              : active
              ? "border-primary/50 shadow-[0_0_24px_-4px_rgb(34_211_238/0.55)]"
              : "hover:border-primary/30"
        }`}
      >
      <button
        type="button"
        onClick={() => onEnabledChange(!enabled)}
        aria-pressed={enabled}
        aria-label={toggleLabel}
        title={toggleLabel}
        className={`group flex h-10 w-full cursor-pointer items-center gap-1.5 pr-2.5 pl-2 font-mono text-[11px] tracking-wide transition-colors duration-300 sm:gap-2 sm:pr-3 sm:pl-2.5 ${
          active ? "text-fg" : "text-muted hover:text-fg-soft"
        }`}
      >
        <span className="relative flex h-6 w-5 shrink-0 items-center justify-center sm:w-6">
          {status === "loading" ? (
            <LoaderCircle className="h-4 w-4 animate-spin text-primary" aria-hidden />
          ) : status === "denied" || status === "error" ? (
            <VideoOff className="h-4 w-4 text-red-400" aria-hidden />
          ) : (
            <Hand className={`h-4 w-4 ${active ? "text-primary" : ""}`} aria-hidden />
          )}
          {active && <span className="absolute -top-0.5 -right-0.5 h-2 w-2 animate-pulse rounded-full bg-success" />}
        </span>
        {/* Phones: small label while the window is open (the closed pill is just the icon and switch). */}
        <span
          className={`${enabled ? "inline" : "hidden"} min-w-0 flex-1 text-left text-[9px] tracking-normal sm:inline sm:text-[11px] sm:tracking-wide`}
        >
          Gestures
        </span>
        <span
          aria-hidden
          className={`relative h-4 w-7 shrink-0 rounded-full border transition-colors duration-300 ${
            active ? "border-primary/60 bg-primary/25" : "border-line-strong bg-white/[0.04]"
          }`}
        >
          <span
            className={`absolute top-0.5 h-2.5 w-2.5 rounded-full transition-all duration-300 ${
              active ? "left-3.5 bg-primary" : "left-0.5 bg-muted"
            }`}
          />
        </span>
      </button>

      {/* Live preview: hand skeleton, finger count and hold-to-go ring */}
      <AnimatePresence initial={false}>
        {enabled && (
          <motion.div
            key="cam"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-line"
          >
            <div
              className="relative aspect-[4/3] w-full"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 50% 60%, rgba(34,211,238,0.08), transparent 70%), linear-gradient(rgba(125,211,252,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,0.06) 1px, transparent 1px)",
                backgroundSize: "100% 100%, 16px 16px, 16px 16px",
              }}
            >
              {/* The camera feed is only used for tracking — it is never shown. */}
              <video ref={videoRef} muted playsInline aria-hidden className="pointer-events-none absolute top-0 left-0 h-px w-px opacity-0" />
              <canvas ref={overlayRef} width={320} height={240} className="absolute inset-0 h-full w-full -scale-x-100" />
              {status === "on" && !live.seen && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-primary/50">
                  <FingersIcon count={5} className="h-8 w-8 sm:h-9 sm:w-9" />
                  {/* Phones: this message moves to the status row under the preview. */}
                  <span className="hidden font-mono text-[10px] text-muted sm:inline">Show your hand</span>
                </div>
              )}
              {status === "loading" && (
                <div className="absolute inset-0 hidden items-center justify-center gap-2 font-mono text-[10px] text-fg-soft sm:flex">
                  <LoaderCircle className="h-3.5 w-3.5 animate-spin text-primary" aria-hidden />
                  Loading…
                </div>
              )}
            </div>
            <div className="flex items-center gap-1.5 px-2 py-1 sm:py-1.5" aria-live="polite">
              <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
                {confirm && (
                  <motion.span
                    key={confirm.id}
                    aria-hidden
                    className="absolute inset-0 rounded-full border-2 border-primary"
                    initial={{ scale: 1, opacity: 0.9 }}
                    animate={{ scale: 1.9, opacity: 0 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                )}
                <svg viewBox="0 0 36 36" className="absolute inset-0 -rotate-90" aria-hidden>
                  <circle cx="18" cy="18" r="15" fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="3" />
                  <circle
                    cx="18" cy="18" r="15" fill="none" stroke="url(#gestureRing)" strokeWidth="3" strokeLinecap="round"
                    strokeDasharray={`${live.hold * 94.2} 94.2`}
                  />
                  <defs>
                    <linearGradient id="gestureRing" x1="0" x2="1">
                      <stop offset="0" stopColor="#22d3ee" />
                      <stop offset="1" stopColor="#a78bfa" />
                    </linearGradient>
                  </defs>
                </svg>
                {aiming || fist || (targetMode && !thumbToken) ? (
                  <Crosshair className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                ) : thumbToken === TOKEN_THUMB_UP ? (
                  <ThumbsUp className="h-3.5 w-3.5 text-fg" aria-hidden />
                ) : thumbToken === TOKEN_THUMB_DOWN ? (
                  <ThumbsDown className="h-3.5 w-3.5 text-fg" aria-hidden />
                ) : (
                  <span className="font-mono text-sm font-bold text-fg">{live.fingers || "–"}</span>
                )}
              </span>
              {/* Phones: one short line of status. */}
              <span className="min-w-0 flex-1 truncate text-[10px] leading-tight text-fg-soft sm:hidden">{phoneStatus}</span>
              <span className="hidden min-w-0 flex-1 font-mono text-[10px] leading-tight whitespace-nowrap sm:block">
                {confirm ? (
                  <>
                    <span className="block text-primary">Moved to</span>
                    <span className="block truncate text-fg">
                      {String(confirm.page).padStart(2, "0")} · {confirm.label}
                    </span>
                  </>
                ) : fist ? (
                  <>
                    <span className="block truncate text-amber-200">{live.hold < 1 ? "Exit game" : "Game mode off"}</span>
                    <span className="block truncate text-muted">{live.hold < 1 ? "Hold the fist…" : "Open your hand"}</span>
                  </>
                ) : aiming ? (
                  <>
                    <span className="block truncate text-amber-200">Aiming</span>
                    <span className="block truncate text-muted">Pinch to destroy</span>
                  </>
                ) : targetMode ? (
                  <>
                    <span className="block truncate text-amber-200">Game mode</span>
                    <span className="block truncate text-muted">Point · fist to exit</span>
                  </>
                ) : (
                  <>
                    <span className="block truncate text-fg">
                      {thumbToken === TOKEN_THUMB_DOWN ? "Next ↓" : thumbToken === TOKEN_THUMB_UP ? "Back ↑" : target ? target.label : "Show 1–5 fingers"}
                    </span>
                    <span className="block truncate text-muted">
                      {thumbToken
                        ? live.fired === live.fingers ? "Hold to repeat" : "Hold steady…"
                        : target ? (live.fired === live.fingers ? "You're here" : "Hold steady…") : aimMode ? "or play the game" : "or thumb ↑ / ↓"}
                    </span>
                  </>
                )}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </div>
    </>
  );
}

/**
 * Hand silhouette with `count` fingers raised (1 = index, 2 = index + middle, 3 = + ring, 4 = + pinky,
 * 5 = open palm with thumb). Raised fingers fan out at natural angles (a "V" for two); folded fingers
 * show as knuckles; the thumb appears only when it is out.
 */
const FINGER_SPREAD: Record<number, number[]> = {
  1: [-4, 0, 0, 0],
  2: [-12, 7, 0, 0],
  3: [-13, -1, 11, 0],
  4: [-14, -4, 6, 16],
  5: [-14, -4, 6, 16],
};
function FingersIcon({ count, className = "" }: { count: number; className?: string }) {
  const base = [
    { x: 12.2, y: 16.2, len: 10.8, w: 3.3 }, // index
    { x: 15.6, y: 15.6, len: 12.2, w: 3.3 }, // middle
    { x: 18.9, y: 16.1, len: 11.2, w: 3.1 }, // ring
    { x: 21.8, y: 17.4, len: 8.8, w: 2.8 }, // pinky
  ];
  const spread = FINGER_SPREAD[Math.min(5, Math.max(1, count))];
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden>
      {/* wrist + palm */}
      <rect x="12.6" y="25" width="7.8" height="5" rx="2.2" />
      <rect x="10.4" y="15" width="13" height="12.4" rx="5.2" />
      {base.map((f, i) => {
        const up = i < count;
        const len = up ? f.len : 2.2; // folded → knuckle only
        return (
          <rect
            key={i}
            x={-f.w / 2}
            y={-len}
            width={f.w}
            height={len + 2.5}
            rx={f.w / 2}
            transform={`translate(${f.x} ${f.y}) rotate(${up ? spread[i] : 0})`}
          />
        );
      })}
      {count >= 5 && <rect x={-1.7} y={-8.6} width={3.4} height={10.4} rx={1.7} transform="translate(11.4 22.6) rotate(-50)" />}
    </svg>
  );
}

/** Ticks 0,1,2,… every `ms` while `on` (for looping infographic animations). */
function useLoopStep(count: number, ms: number, on: boolean) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = window.setInterval(() => setStep((s) => (s + 1) % count), ms);
    return () => window.clearInterval(id);
  }, [count, ms, on]);
  return on ? step : 0;
}

/** Hand pinching: index bends down to meet the thumb. */
function PinchIcon({ closed, className = "" }: { closed: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden>
      <rect x="12.6" y="25" width="7.8" height="5" rx="2.2" />
      <rect x="10.4" y="15" width="13" height="12.4" rx="5.2" />
      {/* folded middle, ring, pinky */}
      <rect x="14" y="13.2" width="3.3" height="4.6" rx="1.65" />
      <rect x="17.3" y="13.8" width="3.1" height="4.4" rx="1.55" />
      <rect x="20.4" y="15.2" width="2.8" height="4" rx="1.4" />
      {/* thumb */}
      <motion.rect
        x={-1.7}
        y={-9}
        width={3.4}
        height={10.6}
        rx={1.7}
        initial={false}
        animate={{ rotate: closed ? -28 : -55 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ x: 11.6, y: 22.4, originX: "50%", originY: "90%" }}
      />
      {/* index */}
      <motion.rect
        x={-1.65}
        y={-11}
        width={3.3}
        height={13.5}
        rx={1.65}
        initial={false}
        animate={{ rotate: closed ? -38 : -8 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        style={{ x: 12.4, y: 16.4, originX: "50%", originY: "85%" }}
      />
    </svg>
  );
}

/** Small satellite glyph for the game hints. */
function SatGlyph({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 20" className={className} aria-hidden>
      <rect x="1" y="5" width="13" height="10" rx="1" fill="rgba(56,189,248,0.85)" stroke="#e0f2fe" strokeWidth="0.8" />
      <rect x="26" y="5" width="13" height="10" rx="1" fill="rgba(56,189,248,0.85)" stroke="#e0f2fe" strokeWidth="0.8" />
      <path d="M5.3 5v10M9.6 5v10M30.3 5v10M34.6 5v10" stroke="#e0f2fe" strokeWidth="0.6" />
      <path d="M14 10h12" stroke="#e0f2fe" strokeWidth="0.8" />
      <rect x="16" y="6" width="8" height="8" rx="1" fill="#e0f2fe" />
    </svg>
  );
}

/** Explosion burst used in the hint animations. */
function Burst({ show }: { show: boolean }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.span key="burst" className="pointer-events-none absolute inset-0" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.span
            className="absolute top-1/2 left-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,251,235,0.95),rgba(251,146,60,0.6)_45%,transparent_70%)]"
            initial={{ scale: 0.2, opacity: 1 }}
            animate={{ scale: 1.6, opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * Math.PI * 2;
            return (
              <motion.span
                key={i}
                className={`absolute top-1/2 left-1/2 h-1.5 w-1.5 rounded-sm ${i % 2 ? "bg-amber-300" : "bg-sky-200"}`}
                initial={{ x: 0, y: 0, opacity: 1 }}
                animate={{ x: Math.cos(a) * 26, y: Math.sin(a) * 26, opacity: 0, rotate: 180 }}
                transition={{ duration: 0.75, ease: "easeOut" }}
              />
            );
          })}
        </motion.span>
      )}
    </AnimatePresence>
  );
}

/* ─── Storyboard infographics: "You do this" → "The website does this", one step at a time ─── */

type StoryStep = { title: string; you: ReactNode; screen: ReactNode; ms: number };

/** Auto-playing step player with progress, dots, Back / Next, and pause on hover. */
function Storyboard({ steps, accent = "primary", compact = false }: { steps: StoryStep[]; accent?: "primary" | "amber"; compact?: boolean }) {
  const reduce = !!useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const auto = !reduce && !paused;
  useEffect(() => {
    if (!auto) return;
    const id = window.setTimeout(() => setI((x) => (x + 1) % steps.length), steps[i].ms);
    return () => window.clearTimeout(id);
  }, [i, auto, steps]);
  const step = steps[i];
  const ac = accent === "amber" ? { text: "text-amber-300", bg: "bg-amber-300", soft: "bg-amber-300/15", border: "border-amber-300/50" } : { text: "text-primary", bg: "bg-primary", soft: "bg-primary/15", border: "border-primary/50" };
  const go = (d: number) => setI((x) => (x + d + steps.length) % steps.length);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {/* step title */}
      <div className="flex items-center gap-2.5">
        <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-sm font-bold text-bg ${ac.bg}`}>{i + 1}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={i}
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2 }}
            className={`font-mono font-semibold text-fg ${compact ? "text-[14px]" : "text-[17px]"}`}
            aria-live="polite"
          >
            {step.title}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* scene: you → website */}
      <div className={`mt-3 grid grid-cols-[1fr_auto_1.35fr] items-center gap-2 ${compact ? "h-[132px]" : "h-[172px]"}`}>
        <div className="flex h-full flex-col">
          <span className="mb-1 text-center font-mono text-[10px] tracking-[0.18em] text-muted uppercase">You</span>
          <div className={`relative flex flex-1 items-center justify-center overflow-hidden rounded-2xl border ${ac.border} ${ac.soft}`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={i} className="flex h-full w-full items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {step.you}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <motion.span
          className={`mt-4 ${ac.text}`}
          animate={reduce ? undefined : { x: [0, 4, 0] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
          aria-hidden
        >
          <ArrowRight className="h-5 w-5" />
        </motion.span>
        <div className="flex h-full flex-col">
          <span className="mb-1 text-center font-mono text-[10px] tracking-[0.18em] text-muted uppercase">Website</span>
          <div className="relative flex-1 overflow-hidden rounded-2xl border border-line bg-bg/70">
            {/* screen bezel + camera dot */}
            <span className="absolute top-1.5 left-1/2 z-10 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-success shadow-[0_0_6px_rgb(34_197_94/0.9)]" aria-hidden />
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                {step.screen}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* controls */}
      <div className="mt-3 flex items-center gap-2">
        <button type="button" onClick={() => go(-1)} aria-label="Previous step" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line text-fg-soft transition-colors hover:border-white/30 hover:text-fg">
          <ArrowRight className="h-3.5 w-3.5 rotate-180" aria-hidden />
        </button>
        <div className="flex flex-1 items-center gap-1.5">
          {steps.map((s, k) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Step ${k + 1}: ${s.title}`}
              aria-current={k === i}
              className="relative h-1.5 flex-1 cursor-pointer overflow-hidden rounded-full bg-white/10"
            >
              {k < i && <span className={`absolute inset-0 ${ac.bg}`} />}
              {k === i && (
                <motion.span
                  key={`${i}-${auto}`}
                  className={`absolute inset-y-0 left-0 ${ac.bg}`}
                  initial={{ width: auto ? "0%" : "100%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: auto ? s.ms / 1000 : 0, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
        <button type="button" onClick={() => go(1)} aria-label="Next step" className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-line text-fg-soft transition-colors hover:border-white/30 hover:text-fg">
          <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/** A big hand pose with a gentle "hold" ring. */
function HandPose({ pose, hold = false, label, tone = "text-primary" }: { pose: "open" | "fist" | "point" | "pinch" | "down" | "up" | number; hold?: boolean; label?: string; tone?: string }) {
  const reduce = !!useReducedMotion();
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    if (pose !== "pinch" || reduce) return;
    const id = window.setInterval(() => setClosed((c) => !c), 900);
    return () => window.clearInterval(id);
  }, [pose, reduce]);
  const icon =
    pose === "down" ? <ThumbsDown className="h-14 w-14" /> :
    pose === "up" ? <ThumbsUp className="h-14 w-14" /> :
    pose === "pinch" ? <PinchIcon closed={closed || !!reduce} className="h-16 w-16" /> :
    <FingersIcon count={pose === "open" ? 5 : pose === "fist" ? 0 : pose === "point" ? 1 : pose} className="h-16 w-16" />;
  return (
    <div className={`relative flex flex-col items-center ${tone}`}>
      <motion.span
        animate={reduce ? undefined : pose === "down" ? { y: [0, 6, 0] } : pose === "up" ? { y: [0, -6, 0] } : pose === "open" ? { rotate: [0, -8, 8, 0] } : { scale: [1, 1.04, 1] }}
        transition={{ duration: pose === "open" ? 1.4 : 1, repeat: Infinity, ease: "easeInOut" }}
        className="relative flex items-center justify-center"
      >
        {icon}
        {hold && (
          <svg viewBox="0 0 100 100" className="pointer-events-none absolute -inset-3 -rotate-90" aria-hidden>
            <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="3" />
            <motion.circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              initial={{ pathLength: reduce ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1, ease: "linear", repeat: reduce ? 0 : Infinity, repeatDelay: 0.6 }}
            />
          </svg>
        )}
      </motion.span>
      {label && <span className="mt-1.5 rounded-full bg-bg/70 px-2 py-0.5 font-mono text-[11px] font-semibold text-fg">{label}</span>}
    </div>
  );
}

/** Mini globe with an orbiting satellite, used by the game storyboards. */
/** Small illustrated globe: shaded sphere, curved meridians and parallels, faint continents; slowly turning. */
function MiniGlobeArt({ className = "" }: { className?: string }) {
  const reduce = !!useReducedMotion();
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      <defs>
        <radialGradient id="mgSphere" cx="35%" cy="32%" r="75%">
          <stop offset="0" stopColor="rgb(56 189 248)" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="rgb(30 64 175)" stopOpacity="0.45" />
          <stop offset="1" stopColor="rgb(5 7 13)" stopOpacity="0.9" />
        </radialGradient>
        <clipPath id="mgClip">
          <circle cx="50" cy="50" r="47" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="47" fill="url(#mgSphere)" />
      <g clipPath="url(#mgClip)">
        {/* continents drift sideways to suggest rotation */}
        <motion.g
          fill="rgb(125 211 252)"
          fillOpacity="0.28"
          animate={reduce ? undefined : { x: [0, -40] }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        >
          {[0, 40].map((dx) => (
            <g key={dx} transform={`translate(${dx} 0)`}>
              <path d="M14 30 q8 -8 18 -4 q6 4 2 12 q-6 6 -2 14 q-4 6 -10 2 q-4 -8 -10 -10 q-4 -8 2 -14z" />
              <path d="M44 24 q10 -4 16 2 q-2 6 -8 6 q-6 0 -8 -8z" />
              <path d="M40 46 q8 -2 12 6 q2 10 -6 18 q-6 -4 -6 -12 q-2 -6 0 -12z" />
              <path d="M62 56 q6 -2 8 4 q-2 6 -8 4z" />
            </g>
          ))}
        </motion.g>
        {/* parallels: curved, wider at the equator */}
        <g fill="none" stroke="rgb(186 230 253)" strokeOpacity="0.35" strokeWidth="0.7">
          <path d="M3 50 Q50 58 97 50" strokeOpacity="0.5" />
          <path d="M10 30 Q50 37 90 30" />
          <path d="M10 70 Q50 77 90 70" />
          <path d="M24 15 Q50 20 76 15" />
          <path d="M24 85 Q50 90 76 85" />
        </g>
        {/* meridians: ellipses of different widths, top to bottom */}
        <g fill="none" stroke="rgb(186 230 253)" strokeOpacity="0.35" strokeWidth="0.7">
          <ellipse cx="50" cy="50" rx="14" ry="47" />
          <ellipse cx="50" cy="50" rx="31" ry="47" />
          <ellipse cx="50" cy="50" rx="43" ry="47" />
          <line x1="50" y1="3" x2="50" y2="97" />
        </g>
        {/* night-side shading */}
        <circle cx="64" cy="62" r="48" fill="rgb(5 7 13)" fillOpacity="0.25" />
      </g>
      <circle cx="50" cy="50" r="47" fill="none" stroke="rgb(125 211 252)" strokeOpacity="0.45" strokeWidth="0.8" />
      {/* atmosphere glint */}
      <path d="M18 30 A36 36 0 0 1 40 10" fill="none" stroke="white" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function MiniGlobe({ children, badge }: { children?: ReactNode; badge?: ReactNode }) {
  return (
    <div className="absolute inset-0">
      <MiniGlobeArt className="absolute top-1/2 left-[42%] h-[78%] aspect-square -translate-x-1/2 -translate-y-1/2" />
      {badge && <div className="absolute top-1.5 right-1.5 z-10">{badge}</div>}
      {children}
    </div>
  );
}


/** True once `ms` has passed since mount (each storyboard step remounts, so this restarts per step). */
function useAfter(ms: number) {
  const reduce = !!useReducedMotion();
  const [done, setDone] = useState(reduce);
  useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(() => setDone(true), ms);
    return () => window.clearTimeout(id);
  }, [ms, reduce]);
  return done;
}

const HOLD_MS = 1000; // how long the guide "holds" a gesture before the page reacts

/** A tiny browser window showing this site. */
function MiniBrowser({ children }: { children: ReactNode }) {
  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="flex h-5 shrink-0 items-center gap-1 border-b border-line bg-white/[0.04] px-2">
        <span className="h-1.5 w-1.5 rounded-full bg-red-400/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-amber-300/70" />
        <span className="h-1.5 w-1.5 rounded-full bg-success/70" />
        <span className="ml-1.5 truncate font-mono text-[8.5px] text-muted">suman-debnath · portfolio</span>
      </div>
      <div className="relative flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/** One page of the mini site: its number, big name and a few content blocks. */
function MiniPage({ n }: { n: number }) {
  return (
    <div className="absolute inset-0 px-2.5 pt-2 pr-6">
      <p className="font-mono text-[9px] tracking-widest text-primary">PAGE {n}</p>
      <p className="font-mono text-[15px] leading-tight font-bold text-fg">{GESTURE_TARGETS[n - 1].label}</p>
      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {[0, 1, 2, 3].map((k) => (
          <span key={k} className="h-5 rounded-md border border-line bg-white/[0.05]" />
        ))}
      </div>
    </div>
  );
}

function MiniDots({ active }: { active: number }) {
  return (
    <div className="absolute top-1/2 right-2 flex -translate-y-1/2 flex-col gap-1.5">
      {GESTURE_TARGETS.map((g) => (
        <span
          key={g.fingers}
          className={`h-2 w-2 rounded-full transition-all duration-300 ${g.fingers === active ? "scale-150 bg-primary shadow-[0_0_8px_rgb(34_211_238/0.9)]" : "bg-white/20"}`}
        />
      ))}
    </div>
  );
}

/** Hand holding a finger count: ring fills ("Hold still…"), then "✓ Done". */
function HoldFingers({ count }: { count: number }) {
  const done = useAfter(HOLD_MS);
  const reduce = !!useReducedMotion();
  return (
    <div className="flex flex-col items-center text-primary">
      <span className="relative flex items-center justify-center">
        <FingersIcon count={count} className="h-16 w-16" />
        <svg viewBox="0 0 100 100" className="pointer-events-none absolute -inset-3 -rotate-90" aria-hidden>
          <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="3" />
          <motion.circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: reduce ? 1 : 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: HOLD_MS / 1000, ease: "linear" }}
          />
        </svg>
        <span className="absolute -top-3 -right-4 flex h-7 w-7 items-center justify-center rounded-full border border-primary/60 bg-bg font-mono text-sm font-bold">
          {count}
        </span>
      </span>
      <span className={`mt-2.5 rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${done ? "bg-success/20 text-success" : "bg-bg/70 text-fg"}`}>
        {done ? "✓ Done" : "Hold still…"}
      </span>
    </div>
  );
}

/** Page switch on the mini site: starts on `from`, slides to `to` once the hold completes. */
function PageSwitchScreen({ from, to }: { from: number; to: number }) {
  const done = useAfter(HOLD_MS);
  const page = done ? to : from;
  return (
    <MiniBrowser>
      <AnimatePresence initial={false}>
        <motion.div
          key={page}
          className="absolute inset-0"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <MiniPage n={page} />
        </motion.div>
      </AnimatePresence>
      <MiniDots active={page} />
      <AnimatePresence>
        {done && (
          <motion.span
            key="opened"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-1.5 left-1/2 -translate-x-1/2 rounded-full border border-success/40 bg-success/15 px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-success"
          >
            ✓ Opened {GESTURE_TARGETS[to - 1].label}
          </motion.span>
        )}
      </AnimatePresence>
    </MiniBrowser>
  );
}

/** A long page that scrolls down (dir 1) or up (dir -1) after the thumb is held, with a moving scrollbar. */
function ScrollScreen({ dir }: { dir: 1 | -1 }) {
  const done = useAfter(500);
  const top = 0, bottom = -56;
  const y = done ? (dir > 0 ? bottom : top) : dir > 0 ? top : bottom;
  return (
    <MiniBrowser>
      <motion.div className="absolute inset-x-0 top-0 px-2.5 pt-2 pr-6" initial={false} animate={{ y }} transition={{ duration: 1.1, ease: "easeInOut" }}>
        <p className="font-mono text-[9px] tracking-widest text-primary">PAGE 3</p>
        <p className="font-mono text-[15px] leading-tight font-bold text-fg">Projects</p>
        <div className="mt-2 grid gap-1.5">
          {["Red Belt", "Chirply", "Training", "Legal Will", "More…"].map((t) => (
            <span key={t} className="flex h-5 items-center rounded-md border border-line bg-white/[0.05] px-1.5 font-mono text-[8.5px] text-fg-soft">
              {t}
            </span>
          ))}
        </div>
      </motion.div>
      {/* scrollbar */}
      <span className="absolute top-2 right-2 bottom-2 w-1.5 rounded-full bg-white/10" />
      <motion.span
        className="absolute right-2 h-8 w-1.5 rounded-full bg-secondary"
        initial={false}
        animate={{ top: (done ? dir > 0 : dir < 0) ? "calc(100% - 2.5rem)" : "0.5rem" }}
        transition={{ duration: 1.1, ease: "easeInOut" }}
      />
      <motion.span
        className="absolute bottom-1.5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-secondary/40 bg-secondary/15 px-2 py-0.5 font-mono text-[10px] whitespace-nowrap text-secondary"
        initial={{ opacity: 0 }}
        animate={{ opacity: done ? 1 : 0 }}
      >
        <ChevronDown className={`h-3 w-3 ${dir < 0 ? "rotate-180" : ""}`} aria-hidden />
        {dir > 0 ? "Scrolling down" : "Scrolling up"}
      </motion.span>
    </MiniBrowser>
  );
}

const NAV_STEPS: StoryStep[] = [
  {
    title: "Raise your hand in front of the camera",
    ms: 2400,
    you: <HandPose pose="open" label="Hi!" />,
    screen: (
      <MiniBrowser>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
          <motion.span initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.7, type: "spring" }} className="rounded-full border border-success/50 bg-success/15 px-2.5 py-1 font-mono text-[11px] text-success">
            ✓ Hand found
          </motion.span>
          <span className="font-mono text-[10px] text-muted">The camera can see you</span>
        </div>
      </MiniBrowser>
    ),
  },
  {
    title: "Show 2 fingers → go to page 2",
    ms: 3300,
    you: <HoldFingers count={2} />,
    screen: <PageSwitchScreen from={1} to={2} />,
  },
  {
    title: "Show 5 fingers → go to page 5",
    ms: 3300,
    you: <HoldFingers count={5} />,
    screen: <PageSwitchScreen from={2} to={5} />,
  },
  {
    title: "Thumb down → page scrolls down",
    ms: 3000,
    you: <HandPose pose="down" label="Thumb down" tone="text-secondary" />,
    screen: <ScrollScreen dir={1} />,
  },
  {
    title: "Thumb up → page scrolls up",
    ms: 3000,
    you: <HandPose pose="up" label="Thumb up" tone="text-secondary" />,
    screen: <ScrollScreen dir={-1} />,
  },
];

/** Always-visible cheat sheet: which finger count opens which page. */
function FingerCheatSheet() {
  return (
    <div className="mt-4 rounded-2xl border border-line bg-white/[0.03] p-2.5">
      <p className="mb-2 text-center font-mono text-[10px] tracking-[0.18em] text-muted uppercase">Fingers → page</p>
      <ul className="grid grid-cols-5 gap-1.5">
        {GESTURE_TARGETS.map((g) => (
          <li key={g.fingers} className="flex flex-col items-center gap-1 rounded-lg bg-white/[0.03] py-1.5 text-primary">
            <FingersIcon count={g.fingers} className="h-6 w-6" />
            <span className="font-mono text-[10.5px] font-bold text-fg">{g.fingers}</span>
            <span className="text-center font-mono text-[9.5px] leading-tight text-fg-soft">{g.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}


/** Second step after "Let's do it": an animated, step-by-step guide to moving around with your hand. */
function GestureGuideModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="gesture-guide"
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/60 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gesture-guide-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass relative w-full max-w-lg overflow-hidden rounded-3xl p-5 sm:p-7"
          >
            <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-secondary/20 blur-3xl" />
            <div className="relative">
              <p className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">How it works</p>
              <h2 id="gesture-guide-title" className="mt-1 mb-4 font-mono text-xl font-bold tracking-tight sm:text-2xl">
                Move around with your hand
              </h2>
              <Storyboard steps={NAV_STEPS} />
              <FingerCheatSheet />
              <div className="mt-5 flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-center font-mono text-[11px] text-muted sm:text-left">Turn it off anytime, top-right.</p>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-11 shrink-0 whitespace-nowrap cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 font-mono text-sm font-semibold text-bg shadow-[0_0_30px_-8px_rgb(167_139_250/0.8)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  Got it, let&apos;s go
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Big, detailed satellite illustration for the game pop-up. */
function BigSatellite({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 80" className={className} aria-hidden>
      <defs>
        <linearGradient id="bsFoil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="0.5" stopColor="#d4a017" />
          <stop offset="1" stopColor="#92610a" />
        </linearGradient>
        <linearGradient id="bsPanel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1e40af" />
          <stop offset="1" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
      {/* wings */}
      {[4, 104].map((x) => (
        <g key={x}>
          <rect x={x} y="24" width="52" height="32" rx="2" fill="url(#bsPanel)" stroke="#bae6fd" strokeWidth="1" />
          {[1, 2, 3].map((k) => (
            <line key={k} x1={x + k * 13} y1="24" x2={x + k * 13} y2="56" stroke="#93c5fd" strokeOpacity="0.6" strokeWidth="0.8" />
          ))}
          <line x1={x} y1="40" x2={x + 52} y2="40" stroke="#93c5fd" strokeOpacity="0.6" strokeWidth="0.8" />
        </g>
      ))}
      <line x1="56" y1="40" x2="104" y2="40" stroke="#e0f2fe" strokeWidth="2" />
      {/* body */}
      <rect x="64" y="22" width="32" height="36" rx="4" fill="url(#bsFoil)" stroke="#fef3c7" strokeWidth="1" />
      <rect x="70" y="44" width="20" height="8" rx="2" fill="#0b1020" />
      {/* dish */}
      <line x1="80" y1="22" x2="80" y2="14" stroke="#e0f2fe" strokeWidth="1.5" />
      <path d="M68 14 Q80 24 92 14 Z" fill="#e0f2fe" stroke="#cbd5e1" strokeWidth="0.8" />
      <circle cx="80" cy="6" r="1.8" fill="#e0f2fe" />
      <line x1="72" y1="13" x2="80" y2="6" stroke="#cbd5e1" strokeWidth="0.7" />
      <line x1="88" y1="13" x2="80" y2="6" stroke="#cbd5e1" strokeWidth="0.7" />
      {/* blinking light */}
      <circle cx="90" cy="27" r="2" fill="#f87171">
        <animate attributeName="opacity" values="1;0.2;1" dur="1.2s" repeatCount="indefinite" />
      </circle>
    </svg>
  );
}

/** Runs through phases 0..n-1 with the given durations, looping (static last phase when reduced motion). */
function useTimeline(durations: number[], on: boolean) {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    if (!on) return;
    const id = window.setTimeout(() => setPhase((p) => (p + 1) % durations.length), durations[phase]);
    return () => window.clearTimeout(id);
  }, [phase, on, durations]);
  return phase;
}

const GAME_PHASES = [0, 3000, 1100, 900, 1600]; // indexed by demo phase p (1–4)
const DEMO_PHASES = GAME_PHASES.slice(1);
const FIST_LOAD_MS = 1300; // default capsule "turning on" time in the demo
/** Game-mode capsule on the demo laptop. While `loading`, it reads GAME OFF and a border runs around it;
 *  when the load completes (or when not loading) it reads GAME ON with a soft glow. */
function GameModeCapsule({ loading, ms = FIST_LOAD_MS }: { loading: boolean; ms?: number }) {
  const reduce = !!useReducedMotion();
  const loaded = useAfter(loading ? ms : 0);
  const on = !loading || loaded || reduce;
  return (
    <span className="relative inline-flex h-5 w-[78px] items-center justify-center">
      <motion.span
        className={`absolute inset-0 rounded-full border transition-colors duration-300 ${
          on ? "border-amber-300/70 bg-amber-300/20" : "border-white/15 bg-white/[0.04]"
        }`}
        animate={
          on && !reduce
            ? { boxShadow: ["0 0 6px rgba(252,211,77,0.35)", "0 0 16px rgba(252,211,77,0.75)", "0 0 6px rgba(252,211,77,0.35)"] }
            : { boxShadow: "0 0 0 rgba(0,0,0,0)" }
        }
        transition={{ duration: 1.6, repeat: on && !reduce ? Infinity : 0 }}
      />
      {loading && !on && (
        <svg className="pointer-events-none absolute inset-0" width="78" height="20" viewBox="0 0 78 20" aria-hidden>
          <motion.rect
            x="1"
            y="1"
            width="76"
            height="18"
            rx="9"
            fill="none"
            stroke="#fcd34d"
            strokeWidth="1.6"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: ms / 1000, ease: "linear" }}
          />
        </svg>
      )}
      <span className={`relative font-mono text-[9.5px] font-bold tracking-wide ${on ? "text-amber-100" : "text-muted"}`}>
        {on ? "GAME ON" : "GAME OFF"}
      </span>
    </span>
  );
}

const GAME_STEPS = [
  { title: "Point your finger", sub: "A target follows your finger" },
  { title: "Wait for LOCKED", sub: "The target snaps on" },
  { title: "Pinch", sub: "Thumb + finger together" },
  { title: "Boom!", sub: "Satellite destroyed" },
];

/** Gesture-mode game pop-up: a big satellite asks to be destroyed, then a laptop + hand demo shows how. */
function GestureGameModal({
  open,
  onClose,
  onPlay,
}: {
  open: boolean;
  /** "Got it, play later": just close. */
  onClose: () => void;
  /** "Let's play": close and switch game mode on. */
  onPlay: () => void;
}) {
  const reduce = !!useReducedMotion();
  const phase = useTimeline(DEMO_PHASES, open && !reduce);
  const p = reduce ? 2 : phase + 1; // 1 point · 2 locked · 3 pinch · 4 boom
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Crosshair: starts low-left, glides to the satellite while pointing, sits there once locked.
  const destroyed = p === 4;

  // Live demo motion: the hand drifts around, the camera "cone" follows it, and the crosshair on the laptop
  // mirrors the hand — then glides onto the satellite and locks. Driven by rAF + refs (no re-renders).
  const sceneRef = useRef<HTMLDivElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const satRef = useRef<HTMLSpanElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const crossRef = useRef<HTMLSpanElement>(null);
  const coneRef = useRef<SVGPolygonElement>(null);
  const edgeA = useRef<SVGLineElement>(null);
  const edgeB = useRef<SVGLineElement>(null);
  const phaseStart = useRef(0);
  useEffect(() => {
    phaseStart.current = performance.now();
  }, [p]);
  useEffect(() => {
    if (!open) return;
    let raf = 0;
    const AIM = { x: 10, y: -16 }; // hand offset when aiming at the satellite
    const ease = (k: number) => (k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2);
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const scene = sceneRef.current, screen = screenRef.current, sat = satRef.current;
      if (!scene || !screen || !sat) return;
      const W = scene.clientWidth, H = scene.clientHeight;
      const tau = (now - phaseStart.current) / 1000;
      const wander = (t: number) => ({ x: 18 * Math.sin((2 * Math.PI * t) / 1.9), y: 11 * Math.sin((2 * Math.PI * t) / 0.95) });

      // Hand offset
      let hx = 0, hy = 0, k = 0;
      const wanderFor = GAME_PHASES[1] / 1000 - 1;
      if (reduce) {
        if (p >= 1) ({ x: hx, y: hy } = AIM);
      } else if (p === 0) {
        hy = Math.sin(tau * 3) * 1.5;
      } else if (p === 1) {
        if (tau < wanderFor) ({ x: hx, y: hy } = wander(tau));
        else {
          k = ease(Math.min(1, (tau - wanderFor) / 0.9));
          const w = wander(wanderFor);
          hx = w.x + (AIM.x - w.x) * k;
          hy = w.y + (AIM.y - w.y) * k;
        }
      } else if (p === 4) {
        const b = ease(Math.min(1, tau / 1.2));
        hx = AIM.x * (1 - b);
        hy = AIM.y * (1 - b);
      } else {
        hx = AIM.x;
        hy = AIM.y;
      }
      if (handRef.current) handRef.current.style.transform = `translate(${hx}px, ${hy}px)`;

      // Crosshair on the laptop screen: mirrors the hand while wandering, then glides to the satellite.
      const sr = screen.getBoundingClientRect(), tr = sat.getBoundingClientRect();
      const tx = tr.left - sr.left + tr.width / 2, ty = tr.top - sr.top + tr.height / 2;
      const bx = sr.width * 0.34 + hx * 2.2, by = sr.height * 0.6 + hy * 2.6;
      let cx = bx, cy = by;
      if (reduce || p >= 2) {
        cx = tx;
        cy = ty;
      } else if (p === 1 && tau >= wanderFor) {
        const w = wander(wanderFor);
        const sx = sr.width * 0.34 + w.x * 2.2, sy = sr.height * 0.6 + w.y * 2.6;
        cx = sx + (tx - sx) * k;
        cy = sy + (ty - sy) * k;
      }
      if (crossRef.current) {
        crossRef.current.style.left = `${cx}px`;
        crossRef.current.style.top = `${cy}px`;
      }

      // Camera cone: from the webcam to both edges of the hand circle.
      const camX = W * 0.44, camY = 2;
      const R = 56;
      const hcx = W - R + hx, hcy = H - R + hy;
      const dx = hcx - camX, dy = hcy - camY, len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const p1 = [hcx + nx * R, hcy + ny * R], p2 = [hcx - nx * R, hcy - ny * R];
      coneRef.current?.setAttribute("points", `${camX},${camY} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`);
      for (const [ref, pt] of [[edgeA, p1], [edgeB, p2]] as const) {
        ref.current?.setAttribute("x1", String(camX));
        ref.current?.setAttribute("y1", String(camY));
        ref.current?.setAttribute("x2", String(pt[0]));
        ref.current?.setAttribute("y2", String(pt[1]));
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [open, p, reduce]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="game-modal"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-bg/60 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="game-modal-title"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-amber-300/30 bg-[rgb(12_12_22/0.92)] p-5 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.9)] backdrop-blur-xl sm:p-7"
          >
            <div aria-hidden className="pointer-events-none absolute -top-24 -left-16 h-56 w-56 rounded-full bg-amber-300/15 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -right-16 -bottom-24 h-56 w-56 rounded-full bg-sky-400/15 blur-3xl" />

            {/* Hero: the satellite speaks */}
            <div className="relative flex items-center gap-4">
              <motion.div
                className="w-36 shrink-0 sm:w-44"
                animate={reduce ? undefined : { y: [0, -6, 0], rotate: [-2, 2, -2] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <BigSatellite className="w-full drop-shadow-[0_0_18px_rgba(56,189,248,0.35)]" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.8, x: -10 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ delay: 0.35, type: "spring", stiffness: 300, damping: 18 }}
                className="relative rounded-2xl rounded-bl-sm border border-amber-300/40 bg-amber-300/10 px-4 py-3"
              >
                <p id="game-modal-title" className="font-mono text-lg leading-tight font-bold text-fg sm:text-xl">
                  Hey! Want to destroy me?
                </p>
                <p className="mt-1 text-sm text-amber-100/80">Use your hand in front of the webcam — here&apos;s how.</p>
              </motion.div>
            </div>

            <div className="relative mt-5 grid gap-4 sm:grid-cols-[1.25fr_1fr]">
              {/* Laptop + hand scene */}
              <div ref={sceneRef} className="relative h-[210px]">
                {/* laptop */}
                <div className="absolute top-0 left-0 h-[170px] w-[88%] rounded-t-xl border-[5px] border-b-0 border-slate-700 bg-bg">
                  {/* webcam */}
                  <span className="absolute -top-[4px] left-1/2 z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-success shadow-[0_0_6px_rgb(34_197_94/1)]" />
                  <div ref={screenRef} className="absolute inset-0 overflow-hidden rounded-t-md">
                    <MiniGlobe>
                      <span className="absolute top-2 left-2 z-10">
                        <GameModeCapsule loading={false} />
                      </span>
                      {/* satellite */}
                      <span ref={satRef} className="absolute top-[22%] right-[12%] h-7 w-14">
                        <motion.span className="absolute inset-0" animate={{ opacity: destroyed ? 0 : 1, scale: destroyed ? 0.5 : 1 }} transition={{ duration: 0.15 }}>
                          <SatGlyph className="w-14" />
                        </motion.span>
                        <Burst show={destroyed && !reduce} />
                      </span>
                      {/* crosshair (positioned every frame) */}
                      {p >= 1 && !destroyed && (
                        <span ref={crossRef} className="absolute z-10 h-7 w-7 -translate-x-1/2 -translate-y-1/2" style={{ left: "34%", top: "60%" }}>
                          <span className="absolute inset-0 rounded-full border-2 border-amber-300 shadow-[0_0_10px_rgb(252_211_77/0.6)]" />
                          <span className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-200" />
                        </span>
                      )}
                      {/* lock */}
                      {(p === 2 || p === 3) && (
                        <>
                          <motion.span
                            className="absolute top-[calc(22%-7px)] right-[calc(12%-7px)] h-[42px] w-[70px] rounded-lg border-2 border-red-400"
                            initial={{ opacity: 0, scale: 1.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.25 }}
                          />
                          <motion.span
                            className="absolute top-[calc(22%+38px)] right-[calc(12%-4px)] font-mono text-[10px] font-bold text-red-300"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            LOCKED
                          </motion.span>
                        </>
                      )}
                      {destroyed && (
                        <motion.span
                          className="absolute top-2 right-2 z-10 rounded-full border border-red-400/50 bg-red-500/15 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-red-200"
                          initial={{ opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.3, type: "spring" }}
                        >
                          +1 destroyed
                        </motion.span>
                      )}
                    </MiniGlobe>
                  </div>
                </div>
                {/* laptop base */}
                <div className="absolute top-[170px] left-[-3%] h-3 w-[94%] rounded-b-xl bg-gradient-to-b from-slate-600 to-slate-800" />
                {/* camera sight lines to the hand */}
                <svg className="pointer-events-none absolute inset-0 z-[1] h-full w-full overflow-visible" aria-hidden>
                  <defs>
                    <linearGradient id="camCone" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="rgb(34 197 94)" stopOpacity="0.28" />
                      <stop offset="1" stopColor="rgb(34 197 94)" stopOpacity="0.06" />
                    </linearGradient>
                  </defs>
                  <polygon ref={coneRef} points="0,0 0,0 0,0" fill="url(#camCone)" />
                  <line ref={edgeA} stroke="rgb(74 222 128 / 0.55)" strokeWidth="1.2" strokeDasharray="4 4" />
                  <line ref={edgeB} stroke="rgb(74 222 128 / 0.55)" strokeWidth="1.2" strokeDasharray="4 4" />
                </svg>
                {/* the visitor's hand, in front of the laptop */}
                <div
                  ref={handRef}
                  className="absolute right-0 bottom-0 z-[2] flex h-28 w-28 items-center justify-center rounded-full border border-success/50 bg-[rgb(40_26_6/0.8)] text-amber-300 shadow-[0_0_30px_-6px_rgb(34_197_94/0.45)] will-change-transform"
                >
                  {p >= 3 ? (
                    <PinchIcon closed className="h-16 w-16" />
                  ) : (
                    <FingersIcon count={1} className="h-16 w-16" />
                  )}
                  <span className="absolute -bottom-2 rounded-full bg-bg px-2 py-0.5 font-mono text-[10.5px] font-semibold text-amber-100">You</span>
                </div>
              </div>

              {/* Steps */}
              <ol className="grid content-center gap-1.5">
                {GAME_STEPS.map((st, i) => {
                  const on = p - 1 === i;
                  return (
                    <li
                      key={st.title}
                      className={`flex items-center gap-3 rounded-xl border px-3 py-1.5 transition-all duration-300 ${
                        on ? "translate-x-1 border-amber-300/60 bg-amber-300/10" : "border-transparent"
                      }`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-bold ${
                          on ? "bg-amber-300 text-bg" : i < p - 1 ? "bg-amber-300/30 text-amber-100" : "bg-white/10 text-muted"
                        }`}
                      >
                        {i < p - 1 ? "✓" : i + 1}
                      </span>
                      <span>
                        <span className={`block font-mono text-[13px] font-semibold ${on ? "text-amber-100" : "text-fg"}`}>{st.title}</span>
                        <span className="block text-[11.5px] text-muted">{st.sub}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="relative mt-5 flex flex-col-reverse items-stretch gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-center font-mono text-[11px] text-muted sm:text-left">Exit anytime: hold a fist or press Esc</p>
              <div className="flex flex-col-reverse gap-2 sm:flex-row">
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-line px-5 font-mono text-sm whitespace-nowrap text-fg-soft transition-colors duration-200 hover:border-white/30 hover:text-fg"
                >
                  Got it, play later
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onPlay}
                  className="inline-flex min-h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-6 font-mono text-sm font-semibold whitespace-nowrap text-bg shadow-[0_0_30px_-8px_rgb(252_211_77/0.8)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Gamepad2 className="h-4 w-4" aria-hidden />
                  Let&apos;s play
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Mouse version of the game tip: a cursor glides to a satellite, double-clicks, and it explodes. */
function MouseGameDemo() {
  const reduce = !!useReducedMotion();
  const step = useLoopStep(4, 1100, !reduce);
  return (
    <>
      <p className="font-mono text-[15px] font-semibold text-fg">Double-click a satellite to destroy it</p>
      <div className="relative mt-3 flex h-24 items-center justify-center overflow-hidden rounded-xl border border-line bg-[radial-gradient(circle_at_50%_120%,rgba(56,189,248,0.18),transparent_60%)]">
        <span className="relative h-8 w-16">
          <motion.span
            className="absolute inset-0"
            initial={false}
            animate={{ opacity: step === 3 ? 0 : 1, scale: step === 3 ? 0.6 : 1 }}
            transition={{ duration: 0.2 }}
          >
            <SatGlyph className="w-16" />
          </motion.span>
          <Burst show={step === 3 && !reduce} />
          {(step === 1 || step === 2) && (
            <motion.span
              key={`rip-${step}`}
              className="absolute top-1/2 left-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-amber-300"
              initial={{ scale: 0.4, opacity: 1 }}
              animate={{ scale: 1.8, opacity: 0 }}
              transition={{ duration: 0.5 }}
            />
          )}
        </span>
        <motion.span
          className="absolute"
          initial={false}
          animate={step === 0 && !reduce ? { x: [-70, 4], y: [34, 6] } : { x: 4, y: 6 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <MousePointer2 className="h-5 w-5 fill-white text-bg" aria-hidden />
        </motion.span>
        <span className="absolute top-2 left-3 font-mono text-[10.5px] text-amber-200/90">
          {step === 0 ? "aim…" : step === 3 ? "boom!" : "click ×2"}
        </span>
      </div>
      <p className="mt-2.5 text-center font-mono text-[11px] text-fg-soft">A rocket launches a new one from behind the globe</p>
    </>
  );
}

/**
 * Globe-screen game hint (right panel): a short storyboard. Gesture mode: fist → point → pinch → rocket → fist.
 * Mouse: hover → double-click → rocket.
 */
function GameHint({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      role="dialog"
      aria-label="How to play with the mouse"
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.97 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-auto absolute bottom-16 left-1/2 z-20 hidden w-[min(380px,90%)] -translate-x-1/2 overflow-hidden rounded-2xl border border-amber-300/30 bg-[rgb(14_12_20/0.88)] p-4 shadow-[0_20px_60px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl lg:block"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close tip"
        className="absolute top-2.5 right-2.5 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-fg"
      >
        <X className="h-3.5 w-3.5" aria-hidden />
      </button>
      <p className="mb-3 flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-amber-300 uppercase">
        <Crosshair className="h-3.5 w-3.5" aria-hidden />
        Mini-game · with your mouse
      </p>
      <MouseGameDemo />
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 cursor-pointer rounded-full border border-line py-2 font-mono text-[12px] whitespace-nowrap text-fg-soft transition-colors hover:border-white/30 hover:text-fg"
        >
          Got it, play later
        </button>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 py-2 font-mono text-[12px] font-semibold whitespace-nowrap text-bg"
        >
          <Gamepad2 className="h-3.5 w-3.5" aria-hidden />
          Let&apos;s play
        </button>
      </div>
    </motion.div>
  );
}

const GAME_SCENE: Scene = { kind: "globe", variant: "contact" };

/** Phones / tablets: the satellite game on its own full-screen page (double-tap a satellite to destroy it). */
function MobileGame({
  open,
  onClose,
  gestures = false,
  playing = false,
  onHowTo,
}: {
  open: boolean;
  onClose: () => void;
  /** Hand gestures are on: offer the hand-gesture guide (its "Let's play" starts game mode). */
  gestures?: boolean;
  /** Game mode is on (hand aiming). */
  playing?: boolean;
  onHowTo?: () => void;
}) {
  const [destroyed, setDestroyed] = useState(0);
  useEffect(() => {
    if (!open) return;
    const onHit = () => setDestroyed((n) => n + 1);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener(SAT_DESTROYED_EVENT, onHit);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener(SAT_DESTROYED_EVENT, onHit);
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-game"
          role="dialog"
          aria-modal="true"
          aria-label="Satellite mini-game"
          className="fixed inset-0 z-[60] overflow-hidden bg-bg lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          style={{ touchAction: "manipulation" }}
        >
          <NebulaSmoke vivid={false} />
          <div className="absolute inset-0">
            <ParticleStage scene={GAME_SCENE} />
          </div>

          {/* Top bar */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-3 p-4">
            <button
              type="button"
              onClick={onClose}
              className="glass flex h-10 cursor-pointer items-center gap-1.5 rounded-full pr-4 pl-3 font-mono text-xs text-fg"
            >
              <ArrowRight className="h-4 w-4 rotate-180" aria-hidden />
              Back
            </button>
            <span className="flex items-center gap-2 rounded-full border border-red-400/30 bg-[rgb(24_8_10/0.6)] px-3 py-2 font-mono text-xs text-red-100">
              <span className="h-1.5 w-1.5 rounded-full bg-red-400 shadow-[0_0_8px_rgb(248_113_113/0.9)]" />
              Destroyed <span className="font-bold tabular-nums">{String(destroyed).padStart(2, "0")}</span>
            </span>
          </div>

          {/* How to play */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            {gestures && playing ? (
              <div className="flex max-w-sm items-center gap-3 rounded-2xl border border-amber-300/50 bg-[rgb(40_26_6/0.92)] px-4 py-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-bg">
                  <Crosshair className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-mono text-sm font-bold text-amber-100">Game mode on</span>
                  <span className="block text-xs text-amber-200/80">Point your finger to aim, pinch to destroy. Fist or Esc to exit.</span>
                </span>
              </div>
            ) : gestures ? (
              <div className="pointer-events-auto flex w-full max-w-sm flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={onHowTo}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-300 to-orange-400 px-5 py-3 font-mono text-sm font-semibold text-bg shadow-[0_0_30px_-8px_rgb(251_146_60/0.9)]"
                >
                  <Hand className="h-4 w-4" aria-hidden />
                  How to play with your hand
                </button>
                <span className="rounded-full bg-bg/85 px-3 py-1 text-xs text-fg-soft">or just double-tap a satellite to destroy it</span>
              </div>
            ) : (
              <div className="flex max-w-sm items-center gap-3 rounded-2xl border border-amber-300/40 bg-[rgb(20_14_6/0.9)] px-4 py-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-bg">
                  <Gamepad2 className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block font-mono text-sm font-bold whitespace-nowrap text-amber-100">Double-tap a satellite</span>
                  <span className="block text-xs leading-snug text-amber-200/80">
                    Tap twice quickly on any satellite circling the globe to destroy it. Boom! A rocket then launches a new one. How many can you take down?
                  </span>
                </span>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** First-visit invitation to try hand-gesture navigation. */
/*
 * Opening intro — one continuous particle shot on every page load (Canvas 2D, no libraries):
 *   warp      stars stream past the camera (hyperspace), steered by the pointer
 *   name      the streaks brake and fly in from the depth into SUMAN / DEBNATH, swaying in 3-D; a light beam sweeps across
 *   collapse  the name is sucked into a spinning, brightening singularity…
 *   big bang  …a flash, a camera shake and two shockwaves blow it outward
 *   word      the debris locks into PORTFOLIO while a subtitle decodes underneath
 *   face      the grains drift like blown sand toward the photo as the page fades in and, still in flight, pour into
 *             it from the bottom up in one sweep, then hand over to the page's portrait
 * Fast particles draw as motion streaks; a tiny copy of each frame stretched behind it gives a cheap bloom.
 * (Name and PORTFOLIO write on left → right and glitter once settled.)
 */
// Seconds. The name and PORTFOLIO each stay up ~1.5 s after they finish writing on, so they can be read.
// fly → hand: like blown sand, the particles drift as a loose cloud toward the photo and, without stopping, pour
// into it like a mould — one continuous sweep from the chest to the hair.
// The name holds ~2.25 s once formed (easy to read); PORTFOLIO is read at a glance, so it holds ~1.4 s.
const INTRO_T = { name: 0.95, sweep: 4.3, collapse: 5.15, bang: 5.55, word: 5.65, caption: 7.5, fly: 9.0, reveal: 9.2, hand: 11.3, end: 11.75 };
// Text build: the particles stay scattered where they are (the warp stars glide to a stop; the big-bang debris
// coasts outward and slows), then fly straight into the letters, bottom rows first.
const TEXT_POUR_AT = 0.75; // the bottom rows set off this long after the text phase starts
const TEXT_BUILD = 0.8; // bottom of the letters → top
const INTRO_TRAVEL = 1.2; // the sand cloud drifts from the centre of the screen toward the photo…
const INTRO_POUR = 0.75; // …and starts pouring into the bottom of the photo this far into the flight (no landing)
const INTRO_BUILD = 1.15; // the fill line sweeps from the bottom of the photo to the top
const INTRO_CAPTION = "SENIOR FRONTEND ENGINEER · REACT · NEXT.JS";

type IntroText = { text: string; size: number; weight: number; spacing: number; y: number };

/** Sample N random points (with a colour position 0..1 across the text) from text drawn on a hidden canvas. */
function sampleText(lines: IntroText[], W: number, H: number, n: number, family: string) {
  const c = document.createElement("canvas");
  c.width = Math.ceil(W);
  c.height = Math.ceil(H);
  const g = c.getContext("2d", { willReadFrequently: true })!;
  g.fillStyle = "#fff";
  g.textAlign = "center";
  g.textBaseline = "middle";
  for (const l of lines) {
    g.font = `${l.weight} ${l.size}px ${family}`;
    (g as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${l.spacing}px`;
    // letterSpacing adds trailing space after the last letter; nudge right by half of it to stay centred.
    g.fillText(l.text, W / 2 + l.spacing / 2, l.y);
  }
  const data = g.getImageData(0, 0, c.width, c.height).data;
  const ink = (x: number, y: number) => data[(Math.round(y) * c.width + Math.round(x)) * 4 + 3] > 140;
  // Even coverage: pick a grid spacing that gives about one grid point per particle, so every part of every
  // letter gets its share (random picks left thin patches that looked like breaks in the text).
  let filled = 0;
  for (let i = 3; i < data.length; i += 4 * 2) if (data[i] > 140) filled++;
  const step = Math.max(1.2, Math.sqrt((filled * 2) / Math.max(1, n)));
  const xs: number[] = [], ys: number[] = [];
  let minX = W, maxX = 0;
  for (let y = step / 2; y < c.height; y += step)
    for (let x = step / 2; x < c.width; x += step)
      if (ink(x, y)) {
        xs.push(x);
        ys.push(y);
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
  const tx = new Float32Array(n), ty = new Float32Array(n), tc = new Float32Array(n);
  const k = xs.length;
  // Centre on the ink itself: letter-spacing adds space after the last letter, and browsers differ in how they
  // measure it, so "textAlign: center" alone can leave a word slightly off to one side.
  const shift = k ? W / 2 - (minX + maxX) / 2 : 0;
  for (let i = 0; i < n; i++) {
    // Spread the particles evenly over the grid points (wrapping round if there are more particles than points).
    const j = k ? Math.floor(((i % Math.max(1, k)) + (i >= k ? 0.5 : 0)) * (k >= n ? k / n : 1)) % k : 0;
    tx[i] = k ? xs[j] + shift + rand(-step * 0.45, step * 0.45) : W / 2;
    ty[i] = k ? ys[j] + rand(-step * 0.45, step * 0.45) : H / 2;
    tc[i] = k ? (xs[j] - minX) / Math.max(1, maxX - minX) : 0.5;
  }
  return { tx, ty, tc };
}

function OpeningIntro({ onDone }: { onDone: (formed: boolean) => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const fxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLCanvasElement>(null);
  const captionRef = useRef<HTMLParagraphElement>(null);
  const loaderRef = useRef<HTMLParagraphElement>(null);
  const nebulaRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(onDone);
  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    const root = rootRef.current, bg = bgRef.current, fx = fxRef.current;
    const cv = canvasRef.current, glow = glowRef.current, cap = captionRef.current, loader = loaderRef.current;
    const nebula = nebulaRef.current;
    if (!root || !bg || !fx || !cv || !glow || !cap || !loader || !nebula) return;
    // The layout's safety net hides this layer if the site took too long to start; then skip the intro.
    const w = window as unknown as { __introStarted?: boolean; __introSkipped?: boolean; __introFailsafe?: number };
    w.__introStarted = true;
    window.clearTimeout(w.__introFailsafe);
    if (w.__introSkipped) {
      root.style.display = "none";
      doneRef.current(false);
      return;
    }
    intro.running = true;
    // A page opened in a background tab can report a 0×0 window at first: start once it has a size.
    let stopRun = () => {};
    let waitRaf = 0;
    const whenSized = () => {
      if (window.innerWidth > 10 && window.innerHeight > 10) stopRun = run(root, bg, fx, cv, glow, cap, loader, nebula);
      else waitRaf = requestAnimationFrame(whenSized);
    };
    whenSized();
    return () => {
      cancelAnimationFrame(waitRaf);
      stopRun();
      intro.running = false;
    };

    function run(
      root: HTMLDivElement, bg: HTMLDivElement, fx: HTMLDivElement, cv: HTMLCanvasElement, glow: HTMLCanvasElement,
      cap: HTMLParagraphElement, loader: HTMLParagraphElement, nebula: HTMLDivElement,
    ) {
      // Slow-drifting colour clouds behind everything (transform-only animations, no blur).
      const drift = Array.from(nebula.children, (el, k) =>
        (el as HTMLElement).animate(
          [{ transform: "translate(-6%, -4%) scale(1)" }, { transform: `translate(${k ? -2 : 6}%, ${k ? 6 : 3}%) scale(1.15)` }],
          { duration: 7000 + k * 2500, direction: "alternate", iterations: Infinity, easing: "ease-in-out" },
        ),
      );
      let finished = false, raf = 0;
      root.querySelector("[data-intro-wait]")?.remove(); // the "page is loading" pulse shown before JavaScript ran
      const W = window.innerWidth, H = window.innerHeight;
      const phone = W < 640, compact = W < 1024;
      // Weaker phones (≤4 cores or ≤4 GB) get a lighter swarm: same animation, a little less dense.
      const nav = navigator as Navigator & { deviceMemory?: number };
      const weak = (navigator.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory ?? 8) <= 4;
      const N = phone ? (weak ? 1600 : 2200) : compact ? (weak ? 2400 : 3200) : 5600;
      const dpr = Math.min(window.devicePixelRatio || 1, phone ? 1.25 : 1.5);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      const ctx = cv.getContext("2d")!;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Bloom: each frame is copied into a tiny canvas that CSS stretches back to full size — a soft glow for free.
      const GS = phone ? 5 : 6;
      glow.width = Math.ceil(W / GS);
      glow.height = Math.ceil(H / GS);
      const gctx = glow.getContext("2d")!;
      gctx.imageSmoothingEnabled = true;

      const F = Math.max(W, H) * 0.9; // camera focal length (px)
      const cx = W / 2, cy = H / 2;
      const px = new Float32Array(N), py = new Float32Array(N), pz = new Float32Array(N);
      const vx = new Float32Array(N), vy = new Float32Array(N), vz = new Float32Array(N);
      const sx = new Float32Array(N), sy = new Float32Array(N); // last frame's screen position (for streaks)
      const delay = new Float32Array(N), seed = new Float32Array(N);
      const fR = new Float32Array(N), fA = new Float32Array(N), fY = new Float32Array(N); // place in the sand cloud
      let tx: Float32Array = new Float32Array(N), ty: Float32Array = new Float32Array(N);
      const tone = new Uint8Array(N), size = new Float32Array(N);
      const dot = phone ? 1.5 : 1.8;
      for (let i = 0; i < N; i++) {
        // Warp tunnel: stars spread around the view axis at every depth.
        const a = Math.random() * Math.PI * 2, r = Math.max(W, H) * rand(0.08, 0.85);
        px[i] = cx + Math.cos(a) * r;
        py[i] = cy + Math.sin(a) * r;
        pz[i] = rand(0.2, 5) * F;
        sx[i] = NaN;
        delay[i] = Math.random();
        seed[i] = Math.random() * 10;
        tone[i] = 2 + ((Math.random() * 6) | 0); // violet … pale sky
        size[i] = dot;
      }

      // Draw order grouped by colour, so each colour is one path.
      const order = new Uint32Array(N);
      let starts: number[] = [];
      const bucket = () => {
        const count = new Array(PALETTE.length + 1).fill(0);
        for (let i = 0; i < N; i++) count[tone[i] + 1]++;
        for (let b = 1; b <= PALETTE.length; b++) count[b] += count[b - 1];
        starts = count.slice();
        const pos = count.slice();
        for (let i = 0; i < N; i++) order[pos[tone[i]]++] = i;
      };
      bucket();

      const family = getComputedStyle(document.documentElement).getPropertyValue("--font-plex-sans").trim() || "sans-serif";
      const nameSize = Math.min(W * (phone ? 0.25 : 0.2), H * 0.24);
      const wordSize = Math.min(W * (phone ? 0.11 : 0.085), H * 0.15);
      let name: ReturnType<typeof sampleText> | null = null;
      let word: ReturnType<typeof sampleText> | null = null;
      const fontsReady = Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 700))]);
      void fontsReady.then(() => {
        if (finished) return;
        // Each line is sampled on its own so the smaller, thinner DEBNATH gets more than its share of particles
        // by area — sampled together, its strokes were too sparse and the letters looked broken.
        const nTop = Math.round(N * 0.66);
        const top = sampleText(
          [{ text: "SUMAN", size: nameSize, weight: 700, spacing: nameSize * 0.04, y: H * 0.5 - nameSize * 0.3 }],
          W, H, nTop, family,
        );
        const bottom = sampleText(
          [{ text: "DEBNATH", size: nameSize * 0.5, weight: 600, spacing: nameSize * 0.11, y: H * 0.5 + nameSize * 0.58 }],
          W, H, N - nTop, family,
        );
        const cat = (a: Float32Array, b: Float32Array) => {
          const o = new Float32Array(N);
          o.set(a);
          o.set(b, a.length);
          return o;
        };
        name = { tx: cat(top.tx, bottom.tx), ty: cat(top.ty, bottom.ty), tc: cat(top.tc, bottom.tc) };
        word = sampleText(
          [{ text: "PORTFOLIO", size: wordSize, weight: 500, spacing: wordSize * (phone ? 0.18 : 0.32), y: H * 0.5 }],
          W, H, N, family,
        );
      });
      cap.style.top = `${H * 0.5 + wordSize * 0.95}px`;

      // The face: the same samples the page uses, mapped into the photo spot on page 1.
      let face: { x: Float32Array; y: Float32Array; tone: Uint8Array; a: Float32Array; s: Float32Array } | null = null;
      let faceBox = { x: 0, y: 0, w: 0, h: 0 };
      const img = new Image();
      img.decoding = "async";
      img.src = "/profile.webp";
      img.onload = () => {
        if (finished) return;
        const cols = W < 640 ? 100 : compact ? 120 : 170; // keep in sync with ParticleStage's PORTRAIT_COLS
        const samples = samplePortrait(img, cols);
        const r = document.querySelector<HTMLElement>("[data-particle-stage]")?.getBoundingClientRect();
        if (!r || r.width < 10 || r.height < 10) return;
        const m = buildPortrait(samples, r.width, r.height, 1e6, false);
        if (!m.count) return;
        faceBox = { x: r.left, y: r.top, w: r.width, h: r.height };
        face = { x: new Float32Array(N), y: new Float32Array(N), tone: new Uint8Array(N), a: new Float32Array(N), s: new Float32Array(N) };
        for (let i = 0; i < N; i++) {
          const j = Math.floor(Math.random() * m.count);
          face.x[i] = r.left + m.x[j];
          face.y[i] = r.top + m.y[j];
          face.tone[i] = m.tone[j];
          face.a[i] = m.alpha[j];
          face.s[i] = m.size[j];
        }
      };

      const mouse = { x: -1e4, y: -1e4, nx: 0, ny: 0, tx: 0, ty: 0 };
      const onPointer = (e: PointerEvent) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
        mouse.tx = (e.clientX / W - 0.5) * 2;
        mouse.ty = (e.clientY / H - 0.5) * 2;
      };
      // The page underneath must not scroll or change pages while the intro plays.
      // Browser shortcuts (⌘R, ⌘⇧R, ⌘L…) always pass through.
      const SCROLL_KEYS = ["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "PageDown", "PageUp", "Home", "End", " "];
      const block = (e: Event) => {
        if (e.type === "keydown") {
          const k = e as KeyboardEvent;
          if (k.metaKey || k.ctrlKey || k.altKey || !SCROLL_KEYS.includes(k.key)) return;
        }
        e.stopPropagation();
        if (e.cancelable && e.type !== "touchstart") e.preventDefault();
      };
      const blocked = ["wheel", "touchstart", "touchmove", "touchend", "keydown"] as const;
      for (const t of blocked) window.addEventListener(t, block, { capture: true, passive: false });
      window.addEventListener("pointermove", onPointer);
      window.addEventListener("pointerdown", onPointer);

      const setTargets = (src: { tx: Float32Array; ty: Float32Array; tc: Float32Array }) => {
        tx = src.tx;
        ty = src.ty;
        let y0 = H, y1 = 0;
        for (let i = 0; i < N; i++) {
          tone[i] = 1 + Math.min(5, Math.floor(src.tc[i] * 6)); // violet → sky across the word
          size[i] = dot;
          y0 = Math.min(y0, ty[i]);
          y1 = Math.max(y1, ty[i]);
        }
        for (let i = 0; i < N; i++) {
          const up = (y1 - ty[i]) / Math.max(1, y1 - y0); // 0 at the bottom of the text → 1 at the top
          delay[i] = TEXT_POUR_AT + up * TEXT_BUILD + Math.random() * 0.03;
        }
        bucket();
        targets = true;
      };

      // Give the page its input back (taps, swipes, wheel, keys) — as soon as the intro ends, not only on unmount.
      let released = false;
      const release = () => {
        if (released) return;
        released = true;
        for (const t of blocked) window.removeEventListener(t, block, { capture: true });
        window.removeEventListener("pointermove", onPointer);
        window.removeEventListener("pointerdown", onPointer);
      };
      const finish = (formed: boolean) => {
        if (finished) return;
        finished = true;
        release();
        cancelAnimationFrame(raf);
        intro.running = false;
        portraitReveal.on = false;
        root.style.display = "none";
        doneRef.current(formed);
      };
      const SCRAMBLE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=/<>";
      let targets = false;
      let phase = 0; // 0 warp, 1 name, 2 collapse, 3 bang, 4 word, 5 face, 6 hand-off
      let phaseAt = 0, bangAt = -1, flyAt = 0, handAt = 0;
      let alphaFace = false;
      const t0 = performance.now();
      let last = t0;

      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(2.5, (now - last) / 16.67);
        last = now;
        const T = (now - t0) / 1000;

        // ---- timeline ----
        if (phase === 0 && T >= INTRO_T.name && name) {
          phase = 1;
          phaseAt = T;
          setTargets(name);
          // Carry the warp's speed into the name phase so the stars glide to a stop rather than halt.
          const warpV = -F * 0.012 * 2.45 * 0.35;
          for (let i = 0; i < N; i++) vz[i] = warpV;
        }
        if (phase === 1 && T >= INTRO_T.collapse) {
          phase = 2;
          phaseAt = T;
          targets = false;
        }
        if (phase === 2 && T >= INTRO_T.bang) {
          phase = 3;
          bangAt = T;
          // Light up the colour clouds. Phones: a cheap opacity flash (a brightness filter on these huge layers is slow).
          if (compact)
            nebula.animate([{ opacity: 1 }, { opacity: 0.55 }, { opacity: 1 }], { duration: 900, easing: "ease-out" });
          else
            nebula.animate([{ opacity: 1, filter: "brightness(2.2)" }, { opacity: 1, filter: "brightness(1)" }], { duration: 900, easing: "ease-out" });
          const boost = phone ? 0.65 : 1;
          for (let i = 0; i < N; i++) {
            const a = Math.random() * Math.PI * 2, sp = (4 + Math.pow(Math.random(), 2) * 34) * boost;
            vx[i] = Math.cos(a) * sp;
            vy[i] = Math.sin(a) * sp;
            vz[i] = rand(-60, 40);
          }
        }
        if (phase === 3 && T >= INTRO_T.word && word) {
          phase = 4;
          phaseAt = T;
          setTargets(word);
        }
        if (phase === 4 && T >= INTRO_T.fly) {
          if (!face) {
            if (T >= INTRO_T.fly + 2) finish(false); // photo never loaded: let the page take over
          } else {
            phase = 5;
            phaseAt = flyAt = T;
            tx = face.x;
            ty = face.y;
            for (let i = 0; i < N; i++) {
              tone[i] = face.tone[i];
              size[i] = face.s[i] * 1.7725; // same area as the page's round dots
              fR[i] = Math.sqrt(Math.random());
              fA[i] = Math.random() * Math.PI * 2;
              fY[i] = rand(-1, 1) * Math.random();
              // The fill line rises steadily: a grain leaves the cloud just as the line reaches its row.
              const ny = (face.y[i] - faceBox.y) / faceBox.h;
              delay[i] = INTRO_POUR + (1 - ny) * INTRO_BUILD + Math.random() * 0.03;
            }
            bucket();
            alphaFace = true;
            targets = true;
          }
        }
        if (phase === 5 || phase === 6) {
          // As the sand starts pouring, hand the face to the page's own sharp portrait, revealed from the bottom
          // up just behind the landing grains.
          const fp = T - flyAt;
          if (fp >= INTRO_POUR && !portraitGate.open) {
            portraitReveal.on = true;
            portraitReveal.y = faceBox.y + faceBox.h;
            intro.running = false;
            openPortraitGate(true);
          }
          if (portraitReveal.on) {
            const up = Math.min(1, Math.max(0, (fp - INTRO_POUR - 0.3) / INTRO_BUILD));
            portraitReveal.y = up >= 1 ? -1e4 : faceBox.y + faceBox.h * (1.02 - up * 1.04);
          }
        }
        if (phase === 5) {
          const k = (T - flyAt - (INTRO_T.reveal - INTRO_T.fly)) / 0.85;
          const o = Math.max(0, Math.min(1, 1 - k));
          bg.style.opacity = String(o);
          glow.style.opacity = String(0.9 * o);
          if (T - flyAt >= INTRO_T.hand - INTRO_T.fly) {
            phase = 6;
            handAt = T;
            intro.running = false;
            openPortraitGate(true); // the page's portrait appears formed exactly under these dots
          }
        }
        if (phase === 6) {
          const k = (T - handAt) / (INTRO_T.end - INTRO_T.hand);
          fx.style.opacity = String(Math.max(0, 1 - k));
          if (k >= 1) {
            finish(true);
            return;
          }
        }

        // ---- camera ----
        mouse.nx += (mouse.tx - mouse.nx) * 0.05 * dt;
        mouse.ny += (mouse.ty - mouse.ny) * 0.05 * dt;
        const vpx = cx - mouse.nx * W * 0.04, vpy = cy - mouse.ny * H * 0.04; // vanishing point follows the pointer
        const yaw = phase === 1 || phase === 4 ? Math.sin(T * 0.9) * 0.16 + mouse.nx * 0.25 : 0;
        const cosY = Math.cos(yaw), sinY = Math.sin(yaw);
        const pitch = phase === 1 || phase === 4 ? mouse.ny * -0.2 : 0;
        // Shake for a moment after the big bang.
        if (bangAt >= 0 && T - bangAt < 0.4) {
          const s = (1 - (T - bangAt) / 0.4) * (phone ? 5 : 9);
          fx.style.transform = `translate(${rand(-s, s)}px, ${rand(-s, s)}px)`;
        } else if (fx.style.transform) fx.style.transform = "";

        // ---- physics ----
        const pt = T - phaseAt;
        if (phase === 0) {
          // Warp: accelerate toward the camera; stars that pass it loop back to the far end.
          const speed = F * 0.012 * (0.25 + Math.min(1, T / 0.7) * 2.2);
          for (let i = 0; i < N; i++) {
            pz[i] -= speed * dt;
            if (pz[i] < -F * 0.8) {
              pz[i] += 5 * F;
              sx[i] = NaN;
            }
          }
        } else {
          const K = phase >= 5 ? 0.05 : 0.024;
          const damp = Math.pow(targets ? 0.85 : phase === 2 ? 0.9 : 0.94, dt);
          const cloudDrag = Math.pow(0.93, dt) / damp; // undoes most of `damp` for grains still in the sand cloud
          const looseDrag = Math.pow(0.95, dt) / damp; // scattered particles waiting to form the text coast on
          for (let i = 0; i < N; i++) {
            if (targets && pt > delay[i]) {
              // Spring toward the (gently swaying, 3-D) target.
              const dx = tx[i] - cx, dy = ty[i] - cy;
              const wx = cx + dx * cosY;
              const wz = dx * sinY + dy * pitch;
              vx[i] += (wx - px[i]) * K * dt;
              vy[i] += (ty[i] - py[i]) * K * dt;
              vz[i] += (wz - pz[i]) * K * dt;
              {
                // Particles curl into place instead of flying straight (a swirl that fades as they arrive).
                const ex = tx[i] - px[i], ey = ty[i] - py[i], ed = Math.hypot(ex, ey) + 1;
                // A gentle curve on the way in (each particle bends its own way), gone by the time it arrives.
                const text = phase < 5;
                const fade = Math.max(0, 1 - (pt - delay[i]) / 0.8);
                const near = Math.min(1, ed / 30);
                const sw = Math.min(0.5, ed * 0.005) * fade * near * (text && seed[i] > 5 ? -1 : 1);
                vx[i] += (-ey / ed) * sw * dt;
                vy[i] += (ex / ed) * sw * dt;
              }
              if (phase !== 5) {
                vx[i] += Math.sin(T * 2.1 + seed[i]) * 0.04 * dt;
                vy[i] += Math.cos(T * 1.7 + seed[i] * 1.3) * 0.04 * dt;
              }
            } else if (targets && (phase === 1 || phase === 4)) {
              // Waiting its turn: stay scattered. Coast and slow down gently (the warp stars glide to a stop, the
              // big-bang debris drifts outward), with a faint drift, while settling onto the screen plane.
              const x = px[i], y = py[i];
              vx[i] += Math.sin(y * 0.009 + T * 1.1 + seed[i]) * 0.05 * dt;
              vy[i] += Math.cos(x * 0.008 - T * 0.9 + seed[i]) * 0.05 * dt;
              vz[i] += -pz[i] * 0.004 * dt;
              vx[i] *= looseDrag;
              vy[i] *= looseDrag;
              vz[i] *= looseDrag;
            } else if (phase >= 5) {
              // Sand cloud. Grains have no fixed shape: each has a loose place in a churning cloud, pushed around
              // by flowing noise, and the back of the cloud lags behind so it streams like blown sand.
              const fcx = faceBox.x + faceBox.w / 2;
              // The cloud heads for the middle of the photo and keeps drifting up it, never settling at the bottom.
              const climb = Math.min(1, Math.max(0, (pt - INTRO_POUR) / INTRO_BUILD));
              const mid = faceBox.y + faceBox.h * (0.62 - 0.3 * climb);
              // Drift along a lazy arc from the centre of the screen to over the photo, then keep churning there.
              // Grains at the back lag far behind, so the cloud stretches into a long, wispy stream.
              const lag = Math.pow(seed[i] / 10, 1.6) * 0.75;
              const u = Math.min(1, Math.max(0, (pt - lag) / (INTRO_TRAVEL - 0.25)));
              const e = u * u * (3 - 2 * u);
              const mx = (cx + fcx) / 2, my = Math.min(cy, mid) - H * 0.18;
              const ccx = (1 - e) * (1 - e) * cx + 2 * (1 - e) * e * mx + e * e * fcx + Math.sin(pt * 1.3) * faceBox.w * 0.03 * e;
              const ccy = (1 - e) * (1 - e) * cy + 2 * (1 - e) * e * my + e * e * mid;
              const rx = faceBox.w * (0.3 + 0.06 * e);
              const ry = faceBox.h * (0.18 - 0.04 * e);
              const a = fA[i] + pt * 1.6 * (1.4 - fR[i] * 0.6); // the cloud slowly turns, inner grains faster
              const wx = ccx + Math.cos(a) * fR[i] * rx;
              const wy = ccy + fY[i] * ry + Math.sin(a * 2 + seed[i]) * ry * 0.3;
              const wz = Math.sin(a) * fR[i] * rx * 0.8;
              const kk = 0.008 + 0.03 * Math.min(1, pt / 0.6);
              vx[i] += (wx - px[i]) * kk * dt;
              vy[i] += (wy - py[i]) * kk * dt;
              vz[i] += (wz - pz[i]) * kk * dt;
              // Turbulence: a smooth flow field that changes over time, so the sand billows.
              const x = px[i], y = py[i];
              vx[i] += (Math.sin(y * 0.013 + pt * 2.1 + seed[i]) + Math.sin((x + y) * 0.006 - pt * 1.4)) * 0.34 * dt;
              vy[i] += (Math.cos(x * 0.012 - pt * 1.7 + seed[i] * 0.7) + Math.cos((x - y) * 0.007 + pt * 1.2)) * 0.28 * dt;
              // Loose grains keep their momentum (less drag than settled ones), so the cloud billows.
              vx[i] *= cloudDrag;
              vy[i] *= cloudDrag;
              vz[i] *= cloudDrag;
            } else if (phase === 2) {
              // Collapse: spiral into a singularity at the centre.
              const dx = cx - px[i], dy = cy - py[i], d = Math.hypot(dx, dy) + 1;
              const pull = 0.035 + 0.05 * Math.min(1, pt / 0.35);
              vx[i] += (dx * pull - (dy / d) * 2.4) * dt;
              vy[i] += (dy * pull + (dx / d) * 2.4) * dt;
              vz[i] += -pz[i] * 0.06 * dt;
            }
            // The pointer can push the letters about only once they have formed (not the cloud while it pours).
            if ((phase === 1 || phase === 4) && pt > TEXT_POUR_AT + TEXT_BUILD + 0.5) {
              const ddx = px[i] - mouse.x, ddy = py[i] - mouse.y, d2 = ddx * ddx + ddy * ddy;
              if (d2 < 8100 && d2 > 0.01) {
                const d = Math.sqrt(d2), f = (1 - d / 90) * 2.6;
                vx[i] += (ddx / d) * f * dt;
                vy[i] += (ddy / d) * f * dt;
              }
            }
            vx[i] *= damp;
            vy[i] *= damp;
            vz[i] *= damp;
            px[i] += vx[i] * dt;
            py[i] += vy[i] * dt;
            pz[i] += vz[i] * dt;
          }
        }

        // ---- draw ----
        ctx.globalCompositeOperation = "destination-out";
        ctx.globalAlpha = 1;
        ctx.fillStyle = `rgba(0,0,0,${phase === 0 ? 0.5 : phase >= 5 ? 0.55 : 0.36})`;
        ctx.fillRect(0, 0, W, H);
        ctx.globalCompositeOperation = "source-over";
        const fadeIn = Math.min(1, T / 0.5);
        const lw = phone ? 1.2 : 1.5;
        for (let b = 0; b < PALETTE.length; b++) {
          const s0 = starts[b], s1 = starts[b + 1];
          if (s0 === s1) continue;
          ctx.beginPath();
          const lines = new Path2D();
          let anyLine = false;
          for (let j = s0; j < s1; j++) {
            const i = order[j];
            const den = F + pz[i];
            if (den < F * 0.08) {
              sx[i] = NaN;
              continue;
            }
            const sc = F / den;
            const X = vpx + (px[i] - vpx) * sc, Y = vpy + (py[i] - vpy) * sc;
            const ox = sx[i], oy = sy[i];
            sx[i] = X;
            sy[i] = Y;
            if (X < -50 || X > W + 50 || Y < -50 || Y > H + 50) continue;
            const r = Math.min(4, size[i] * (phase === 0 ? Math.min(2.2, sc) : Math.min(1.6, sc)));
            // Streaks for the warp, the collapse and the big bang; sand clouds (text and face) draw as grains.
            if (ox === ox && (phase === 0 || phase === 2 || phase === 3) && Math.abs(X - ox) + Math.abs(Y - oy) > 2.5) {
              // Fast particle: a motion streak from where it was last frame.
              lines.moveTo(ox, oy);
              lines.lineTo(X, Y);
              anyLine = true;
            } else ctx.rect(X - r / 2, Y - r / 2, r, r);
          }
          ctx.fillStyle = PALETTE[b];
          ctx.globalAlpha = (alphaFace ? 0.85 : 0.95) * fadeIn;
          ctx.fill();
          if (anyLine) {
            ctx.strokeStyle = PALETTE[b];
            ctx.lineWidth = lw;
            ctx.globalAlpha = 0.8 * fadeIn;
            ctx.stroke(lines);
          }
        }

        // A beam of light sweeps across the name.
        if (phase === 1 && T >= INTRO_T.sweep) {
          const u = (T - INTRO_T.sweep) / (INTRO_T.collapse - INTRO_T.sweep - 0.05);
          const bx = -W * 0.2 + u * W * 1.4;
          const grd = ctx.createLinearGradient(bx - 140, 0, bx + 140, 0);
          grd.addColorStop(0, "rgba(255,255,255,0)");
          grd.addColorStop(0.5, "rgba(235,248,255,0.9)");
          grd.addColorStop(1, "rgba(255,255,255,0)");
          ctx.globalCompositeOperation = "source-atop";
          ctx.globalAlpha = 1;
          ctx.fillStyle = grd;
          ctx.fillRect(bx - 140, 0, 280, H);
        }
        // The singularity glows brighter as it swallows the name.
        if (phase === 2) {
          const k = Math.min(1, pt / (INTRO_T.bang - INTRO_T.collapse));
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 30 + 50 * k);
          g.addColorStop(0, `rgba(240,249,255,${0.9 * k})`);
          g.addColorStop(0.35, `rgba(125,211,252,${0.5 * k})`);
          g.addColorStop(1, "rgba(125,211,252,0)");
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 1;
          ctx.fillStyle = g;
          ctx.fillRect(cx - 90, cy - 90, 180, 180);
        }
        // Big bang: white flash + two shockwave rings.
        if (bangAt >= 0 && T - bangAt < 1) {
          const age = T - bangAt;
          ctx.globalCompositeOperation = "lighter";
          ctx.globalAlpha = 1;
          if (age < 0.35) {
            const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * 0.6);
            g.addColorStop(0, `rgba(255,255,255,${0.85 * (1 - age / 0.35)})`);
            g.addColorStop(0.3, `rgba(125,211,252,${0.35 * (1 - age / 0.35)})`);
            g.addColorStop(1, "rgba(125,211,252,0)");
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, W, H);
          }
          const R = Math.hypot(W, H);
          for (const [lag, col] of [[0, "186,230,253"], [0.12, "167,139,250"]] as const) {
            const a = age - lag;
            if (a <= 0) continue;
            ctx.strokeStyle = `rgba(${col},${0.7 * Math.max(0, 1 - a / 0.9)})`;
            ctx.lineWidth = 2.5 * (1 - a);
            ctx.beginPath();
            ctx.arc(cx, cy, Math.pow(a, 0.7) * R * 0.75, 0, Math.PI * 2);
            ctx.stroke();
          }
        }

        // Sparkle: a few settled dots flare white each frame, so the letters glitter.
        if ((phase === 1 || phase === 4) && pt > 0.6) {
          ctx.globalCompositeOperation = "lighter";
          ctx.fillStyle = "#f0f9ff";
          const n = Math.round(N * 0.012);
          for (let k = 0; k < n; k++) {
            const i = (Math.random() * N) | 0;
            const X = sx[i], Y = sy[i];
            if (X !== X) continue;
            const r = 1.5 + Math.random() * 2.5;
            ctx.globalAlpha = 0.4 + Math.random() * 0.6;
            ctx.fillRect(X - r / 2, Y - r / 2, r, r);
          }
        }
        // Loading counter.
        // Loading counter.
        loader.textContent = `LOADING PORTFOLIO  ${String(Math.min(100, Math.floor((T / INTRO_T.fly) * 100))).padStart(3, "0")}%`;

        // Bloom pass.
        gctx.clearRect(0, 0, glow.width, glow.height);
        gctx.drawImage(cv, 0, 0, glow.width, glow.height);

        // Subtitle decodes under PORTFOLIO.
        if (phase >= 4 && T >= INTRO_T.caption) {
          const p = Math.min(1, (T - INTRO_T.caption) / 0.9);
          const shown = Math.floor(p * INTRO_CAPTION.length);
          let out = "";
          for (let c = 0; c < INTRO_CAPTION.length; c++) {
            const ch = INTRO_CAPTION[c];
            out += c < shown || ch === " " || ch === "·" ? ch : SCRAMBLE[(Math.random() * SCRAMBLE.length) | 0];
          }
          cap.textContent = out;
          cap.style.opacity = phase >= 5 ? String(Math.max(0, 1 - (T - flyAt) / 0.3)) : "1";
        }
      };
      raf = requestAnimationFrame(frame);

      return () => {
        cancelAnimationFrame(raf);
        img.onload = null;
        finished = true;
        intro.running = false;
        portraitReveal.on = false;
        release();
        drift.forEach((a) => a.cancel());
      };
    }
  }, []);

  return (
    <div
      ref={rootRef}
      id="opening-intro"
      role="presentation"
      className="fixed inset-0 z-[80]"
    >
      <div ref={bgRef} className="absolute inset-0 overflow-hidden bg-[#03050a]">
        <div ref={nebulaRef} className="absolute inset-0">
          <div className="absolute -top-[20%] -left-[15%] h-[80vmax] w-[80vmax] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.2),transparent)]" />
          <div className="absolute -right-[20%] -bottom-[25%] h-[85vmax] w-[85vmax] rounded-full bg-[radial-gradient(closest-side,rgba(14,165,233,0.16),transparent)]" />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.6))]" />
      </div>
      <div ref={fxRef} className="absolute inset-0">
        <canvas ref={glowRef} aria-hidden className="absolute inset-0 h-full w-full opacity-90" />
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        <p
          ref={captionRef}
          aria-hidden
          className="absolute inset-x-0 px-4 text-center font-mono text-[10px] tracking-[0.3em] text-sky-200/80 opacity-0 sm:text-xs"
        />
        <p
          ref={loaderRef}
          aria-hidden
          className="absolute bottom-6 left-4 font-mono text-[10px] tracking-[0.25em] whitespace-pre text-white/45 sm:bottom-8 sm:left-6"
        >
          {"LOADING PORTFOLIO  000%"}
        </p>
        {/* Shown from the very first paint, before JavaScript runs, so a slow load never looks like a blank screen. */}
        <div data-intro-wait aria-hidden className="absolute inset-0 grid place-items-center">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300/70" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-sky-300" />
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * The page shows one section at a time, so only the first section is in the HTML on load. This plain-text summary of
 * every section (the same words the visitor sees as they scroll) keeps the whole portfolio readable for search engines
 * and screen readers. Visually hidden.
 */
function SiteSummary() {
  const v = useVariant();
  return (
    <div className="sr-only">
      <p>
        {PROFILE.name} — {v.title}, {v.specialty}. {PROFILE.totalYears} years in web development. Based in{" "}
        {PROFILE.location}. {PROFILE.relocation}.
      </p>
      <p>{v.bio}</p>
      <h2>Highlights</h2>
      <ul>
        {v.stats.map((s) => (
          <li key={s.label}>
            {s.value} {s.label}
          </li>
        ))}
      </ul>
      <h2>Tech stack</h2>
      {STACK.map((g) => (
        <section key={g.title}>
          <h3>{g.title}</h3>
          <ul>
            {g.groups.map((sub) => (
              <li key={sub.label}>
                {sub.label}: {sub.items.join(", ")}
              </li>
            ))}
          </ul>
        </section>
      ))}
      <h2>Projects</h2>
      {PROJECTS.map((p) => (
        <section key={p.name}>
          <h3>{p.name}</h3>
          <p>{p.summary}</p>
          {p.url && <a href={p.url.href}>{p.url.label}</a>}
          <p>{p.tags.join(", ")}</p>
        </section>
      ))}
      <h2>Experience</h2>
      {EXPERIENCE.map((r) => (
        <section key={r.role + r.company}>
          <h3>
            {r.role} — {r.company} ({r.period})
          </h3>
          <ul>
            {r.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </section>
      ))}
      <h2>Contact</h2>
      <p>
        Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> · Phone {CONTACT.phone} ·{" "}
        <a href={CONTACT.linkedin}>LinkedIn</a> · <a href={CONTACT.github}>GitHub</a>
      </p>
    </div>
  );
}

function GestureIntroModal({ open, onAccept, onSkip }: { open: boolean; onAccept: () => void; onSkip: () => void }) {
  const acceptRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => acceptRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onSkip();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(id);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onSkip]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="gesture-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-bg/60 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gesture-modal-title"
            aria-describedby="gesture-modal-desc"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="glass relative w-full max-w-md overflow-hidden rounded-3xl p-6 sm:p-8"
          >
            <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" />
            <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-secondary/20 blur-3xl" />

            <div className="relative">
              <div className="mb-5 flex items-center gap-3">
                {/* Static hand with a soft glow pulse — no waving, since waving isn't a gesture here. */}
                <motion.span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/40 bg-primary/10 text-primary"
                  animate={
                    reduce
                      ? undefined
                      : {
                          boxShadow: [
                            "0 0 18px -8px rgba(34,211,238,0.5)",
                            "0 0 34px -4px rgba(34,211,238,0.85)",
                            "0 0 18px -8px rgba(34,211,238,0.5)",
                          ],
                        }
                  }
                  transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Hand className="h-6 w-6" aria-hidden />
                </motion.span>
                <span className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">Hand gesture mode</span>
              </div>

              <h2 id="gesture-modal-title" className="font-mono text-2xl font-bold tracking-tight sm:text-3xl">
                Jump pages with <span className="glow-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">your fingers.</span>
              </h2>
              <p id="gesture-modal-desc" className="mt-3 text-[15px] leading-relaxed text-fg-soft">
                Tap <span className="text-fg">Let&apos;s do it</span>, allow camera access when your browser asks, then hold up 1–5
                fingers to jump to a section — and point your thumb down or up to move through what&apos;s on it.
              </p>

              <ul className="mt-5 grid grid-cols-5 gap-1.5" aria-label="Finger shortcuts">
                {GESTURE_TARGETS.map((g) => (
                  <li
                    key={g.fingers}
                    className="flex flex-col items-center gap-1 rounded-xl border border-line bg-white/[0.03] px-1 pt-2 pb-1.5 text-center"
                  >
                    <FingersIcon count={g.fingers} className="h-8 w-8 text-primary" />
                    <span className="sr-only">{g.fingers} {g.fingers === 1 ? "finger" : "fingers"}:</span>
                    <span className="block font-mono text-[9.5px] leading-tight text-fg-soft">{g.label}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-1.5 grid grid-cols-2 gap-1.5" aria-label="Thumb gestures, on any page">
                <li className="flex items-center gap-2 rounded-xl border border-line bg-white/[0.03] px-2.5 py-2">
                  <ThumbsDown className="h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <span className="font-mono text-[10px] leading-tight text-fg-soft">
                    <span className="block text-fg">Thumb down</span>
                    Next card · scroll down
                  </span>
                </li>
                <li className="flex items-center gap-2 rounded-xl border border-line bg-white/[0.03] px-2.5 py-2">
                  <ThumbsUp className="h-5 w-5 shrink-0 text-secondary" aria-hidden />
                  <span className="font-mono text-[10px] leading-tight text-fg-soft">
                    <span className="block text-fg">Thumb up</span>
                    Previous · scroll up
                  </span>
                </li>
              </ul>
              <div className="mt-1.5 flex items-center gap-2 rounded-xl border border-amber-300/25 bg-amber-300/[0.04] px-2.5 py-2">
                <Crosshair className="h-5 w-5 shrink-0 text-amber-300" aria-hidden />
                <span className="font-mono text-[10px] leading-tight text-fg-soft">
                  <span className="block text-fg">On the globe: tap Let&apos;s play to start the game</span>
                  Point to aim, pinch to destroy · fist or Esc to exit
                </span>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={onSkip}
                  className="min-h-11 flex-1 cursor-pointer rounded-full border border-line px-4 font-mono text-sm whitespace-nowrap text-fg-soft transition-colors duration-200 hover:border-line-strong hover:text-fg"
                >
                  Skip, I&apos;ll scroll
                </button>
                <button
                  ref={acceptRef}
                  type="button"
                  onClick={onAccept}
                  className="group inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-4 font-mono text-sm font-semibold whitespace-nowrap text-bg shadow-[0_0_30px_-6px_rgb(167_139_250/0.8)] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <Hand className="h-4 w-4" aria-hidden />
                  Let&apos;s do it
                </button>
              </div>
              <p className="mt-4 text-center font-mono text-[10.5px] leading-relaxed text-muted">
                Your browser will ask for camera access. Everything runs on your device; video never leaves it.
                You can switch gestures on or off anytime from the top-right.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
 * Ambient layers
 * ════════════════════════════════════════════════════════════════════════════ */

/**
 * Internal scroll for tall left-side stages. While there is more content, wheel/touch
 * scroll the panel itself (scroll chaining is contained). Once the reader reaches the
 * end, a *new* gesture in the same direction hands off to the next/previous stage —
 * so momentum from reading never skips a stage or leaves content cut off.
 */
function StageScroller({
  children,
  resetKey,
  onNext,
  onPrev,
  onMoreChange,
  tall = false,
  band = false,
}: {
  children: ReactNode;
  /** Phones: content sits below the graphics band, so the panel gets the remaining height. */
  band?: boolean;
  /** Hero: top-aligned, so the panel may use the full height down to the scroll pill. */
  tall?: boolean;
  /** Changing this scrolls the panel back to the top. */
  resetKey: string;
  onNext: () => void;
  onPrev: () => void;
  onMoreChange: (more: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(false);
  const [more, setMore] = useState(false);
  const [dragging, setDragging] = useState(false);
  const reduce = useReducedMotion();
  const gesture = useRef({ lastWheel: 0, edgeDir: 0, lockUntil: 0, touchY: 0, touchTop: false, touchBottom: false });
  const drag = useRef({ startY: 0, startScroll: 0 });

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    // Ignore the end spacer we add while overflowing — otherwise it keeps "overflow" switched on by itself.
    const spacer = el.querySelector<HTMLElement>(":scope > [data-scroll-spacer]")?.offsetHeight ?? 0;
    const of = max - spacer > 4;
    const remaining = max - el.scrollTop;
    setOverflow(of);
    setMore(of && remaining > 8);

    // Soft edge fades instead of a hard cut: grow with distance scrolled / distance remaining.
    const top = of ? Math.round(Math.min(56, el.scrollTop)) : 0;
    const bottom = of ? Math.round(Math.min(80, Math.max(0, remaining))) : 0;
    const mask =
      top || bottom
        ? `linear-gradient(to bottom, transparent 0, #000 ${top}px, #000 calc(100% - ${bottom}px), transparent 100%)`
        : "none";
    // Only touch the mask when it changes: a new mask repaints the whole panel (costly on phones mid-scroll).
    if (el.dataset.mask !== mask) {
      el.dataset.mask = mask;
      el.style.maskImage = mask;
      el.style.webkitMaskImage = mask;
    }

    // Capsule position on the divider rail.
    const track = trackRef.current;
    const thumb = thumbRef.current;
    if (track && thumb && of) {
      const travel = track.clientHeight - thumb.offsetHeight;
      thumb.style.transform = `translateY(${(el.scrollTop / max) * travel}px)`;
      thumb.setAttribute("aria-valuenow", String(Math.round((el.scrollTop / max) * 100)));
    }
  }, []);

  const travelRatio = () => {
    const el = ref.current!;
    const travel = trackRef.current!.clientHeight - thumbRef.current!.offsetHeight;
    return (el.scrollHeight - el.clientHeight) / Math.max(1, travel);
  };

  const onThumbDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { startY: e.clientY, startScroll: ref.current!.scrollTop };
    setDragging(true);
  };
  const onThumbMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    ref.current!.scrollTop = drag.current.startScroll + (e.clientY - drag.current.startY) * travelRatio();
  };
  const onThumbUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId);
    setDragging(false);
  };
  const onTrackDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current!;
    const thumb = thumbRef.current!;
    const y = e.clientY - track.getBoundingClientRect().top - thumb.offsetHeight / 2;
    ref.current!.scrollTo({ top: y * travelRatio(), behavior: reduce ? "instant" : "smooth" });
  };
  const onThumbKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const el = ref.current!;
    const step = { ArrowDown: 60, ArrowUp: -60, PageDown: el.clientHeight * 0.8, PageUp: -el.clientHeight * 0.8 }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    el.scrollBy({ top: step, behavior: reduce ? "instant" : "smooth" });
  };

  useEffect(() => {
    onMoreChange(more);
  }, [more, onMoreChange]);

  // Every stage opens scrolled to the top, whichever direction you arrive from (set before first paint).
  // `resetKey` also changes when the Work page switches between Projects and Experience.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.scrollTop = 0;
    gesture.current.edgeDir = -1;
  }, [resetKey]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    const raf = requestAnimationFrame(measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      onMoreChange(false);
    };
  }, [measure, onMoreChange]);

  const edges = () => {
    const el = ref.current!;
    return { top: el.scrollTop <= 2, bottom: el.scrollTop + el.clientHeight >= el.scrollHeight - 2 };
  };

  const handoff = (direction: 1 | -1) => {
    const g = gesture.current;
    const now = performance.now();
    if (now < g.lockUntil) return;
    g.lockUntil = now + 1100;
    g.edgeDir = 0;
    if (direction > 0) onNext();
    else onPrev();
  };

  const onWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!overflow || e.deltaY === 0) return;
    const g = gesture.current;
    const now = performance.now();
    const gap = now - g.lastWheel;
    g.lastWheel = now;
    const d = e.deltaY > 0 ? 1 : -1;
    const { top, bottom } = edges();
    const atEdge = (d > 0 && bottom) || (d < 0 && top);
    if (!atEdge) {
      g.edgeDir = 0;
      return;
    }
    // Same-direction gesture that started after a pause at the edge → next/previous stage.
    if (g.edgeDir === d && gap > 180) handoff(d);
    else g.edgeDir = d;
  };

  const onTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const { top, bottom } = edges();
    Object.assign(gesture.current, { touchY: e.touches[0].clientY, touchTop: top, touchBottom: bottom });
  };

  const onTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!overflow) return;
    const g = gesture.current;
    const dy = g.touchY - e.changedTouches[0].clientY;
    const { top, bottom } = edges();
    if (dy > 60 && g.touchBottom && bottom) handoff(1);
    else if (dy < -60 && g.touchTop && top) handoff(-1);
  };

  // Phones: drive the panel's touch scrolling ourselves. Some mobile browsers (iOS Safari especially) hand a swipe
  // on this panel to the page — it sits in a fixed, 3D-transformed layer — so the swipe changed the page instead of
  // scrolling the text. A swipe that starts away from the edge scrolls only the panel (with a little momentum);
  // a fresh swipe that starts at the end goes on to the next / previous page as before.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let own = false;
    let decided = false;
    let edge = false; // this swipe started at the end and pushes past it: it changes the page
    let atTop = false;
    let atBottom = false;
    let lastY = 0;
    let lastT = 0;
    let vel = 0; // px per ms, positive = scrolling down
    let raf = 0;
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };
    const onStart = (e: TouchEvent) => {
      stop();
      touchScroll.active = false; // a new touch ends any coasting; it's set again once this swipe scrolls
      if (e.touches.length !== 1) {
        own = false;
        return;
      }
      const spacer = el.querySelector<HTMLElement>(":scope > [data-scroll-spacer]")?.offsetHeight ?? 0;
      own = el.scrollHeight - el.clientHeight - spacer > 4;
      decided = false;
      edge = false;
      atTop = el.scrollTop <= 2;
      atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
      lastY = e.touches[0].clientY;
      lastT = performance.now();
      vel = 0;
    };
    const onMove = (e: TouchEvent) => {
      if (!own) return;
      if (e.touches.length !== 1) {
        own = false;
        return;
      }
      const y = e.touches[0].clientY;
      const dy = lastY - y;
      if (!decided) {
        if (Math.abs(dy) < 3) return;
        decided = true;
        // Started at the end and pushing past it: this swipe changes the page (onTouchEnd → next / previous).
        // Keep the browser out of it — on phones its own page scroll started too, fought the page change and
        // snapped back, leaving you on the same page.
        if ((dy > 0 && atBottom) || (dy < 0 && atTop)) edge = true;
      }
      e.preventDefault();
      if (edge) return;
      touchScroll.active = true;
      const now = performance.now();
      el.scrollTop += dy;
      const dt = Math.max(1, now - lastT);
      vel = 0.8 * (dy / dt) + 0.2 * vel;
      lastY = y;
      lastT = now;
    };
    const onEnd = () => {
      if (!own || !decided || edge) {
        touchScroll.active = false;
        own = false;
        return;
      }
      own = false;
      if (performance.now() - lastT > 80) {
        touchScroll.active = false; // finger had stopped: no coast
        return;
      }
      let v = vel * 16; // px per frame
      const step = () => {
        const before = el.scrollTop;
        el.scrollTop += v;
        v *= 0.95;
        const more = Math.abs(v) > 0.4 && el.scrollTop !== before;
        raf = more ? requestAnimationFrame(step) : 0;
        if (!more) touchScroll.active = false;
      };
      raf = requestAnimationFrame(step);
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchmove", onMove, { passive: false });
    el.addEventListener("touchend", onEnd, { passive: true });
    el.addEventListener("touchcancel", onEnd, { passive: true });
    return () => {
      stop();
      touchScroll.active = false;
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
      el.removeEventListener("touchcancel", onEnd);
    };
  }, []);

  const scrollMore = () => {
    const el = ref.current;
    if (el) el.scrollBy({ top: el.clientHeight * 0.7, behavior: reduce ? "instant" : "smooth" });
  };

  useEffect(() => {
    // Place the capsule once the rail has rendered.
    if (!overflow) return;
    const raf = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(raf);
  }, [overflow, measure]);

  return (
    <>
      <div className="relative">
        <div
          ref={ref}
          id="stage-scroll"
          onScroll={measure}
          onWheel={onWheel}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className={`no-scrollbar -mx-4 -my-3 overflow-y-auto px-4 py-3 ${
            band ? "max-h-[calc(62svh-5.5rem)]" : "max-h-[calc(82vh+1.5rem)]"
          } ${tall ? "lg:max-h-[calc(100vh-7.25rem)]" : "lg:max-h-[calc(82vh+1.5rem)]"
          } ${overflow ? "overscroll-contain" : ""}`}
        >
          {children}
          {overflow && <div aria-hidden data-scroll-spacer className="h-10" />}
        </div>

        <AnimatePresence>
          {more && (
            <motion.button
              key="more"
              type="button"
              onClick={scrollMore}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              aria-label="Scroll for more"
              // Phones / tablets: a round arrow button inside the panel's bottom-right corner — below the panel it
              // ended up behind the mobile browser's toolbar. Desktop: the labelled pill under the panel.
              className="glass absolute right-1 bottom-1 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-bg/80 font-mono text-[11px] tracking-wider whitespace-nowrap text-fg-soft uppercase shadow-[0_0_18px_-6px_rgb(34_211_238/0.7)] transition-colors duration-200 hover:border-primary/40 hover:text-fg lg:right-auto lg:-bottom-12 lg:left-1/2 lg:h-auto lg:min-h-9 lg:w-auto lg:-translate-x-1/2 lg:gap-2 lg:bg-transparent lg:px-3.5 lg:shadow-none"
            >
              <Mouse className="hidden h-3.5 w-3.5 text-primary lg:block" aria-hidden />
              <span className="hidden lg:inline">Scroll for more</span>
              <motion.span
                aria-hidden
                animate={reduce ? undefined : { y: [0, 3, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown className="h-5 w-5 text-secondary lg:h-3.5 lg:w-3.5" />
              </motion.span>
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Scroll rail: a small outlined capsule riding on the thin divider between the two panels.
          Positioned against the stage section (this fragment has no positioned wrapper). */}
      <AnimatePresence>
        {overflow && (
          <motion.div
            key="rail"
            ref={trackRef}
            onPointerDown={onTrackDown}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute top-[12%] right-1.5 bottom-[12%] z-10 w-5 cursor-pointer lg:right-0 lg:translate-x-1/2"
          >
            {/* Track line only on small screens — on desktop the panel divider is the track. */}
            <span aria-hidden className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-primary/30 to-transparent lg:hidden" />
            <div
              ref={thumbRef}
              role="scrollbar"
              aria-controls="stage-scroll"
              aria-orientation="vertical"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={0}
              aria-label="Scroll section content"
              tabIndex={0}
              onPointerDown={onThumbDown}
              onPointerMove={onThumbMove}
              onPointerUp={onThumbUp}
              onPointerCancel={onThumbUp}
              onKeyDown={onThumbKey}
              className={`group absolute top-0 left-0 flex h-11 w-5 touch-none items-center justify-center outline-none ${dragging ? "cursor-grabbing" : "cursor-grab"}`}
            >
              <span
                aria-hidden
                className={`block h-full w-2.5 rounded-full border transition-[border-color,box-shadow] duration-200 group-hover:border-primary group-hover:shadow-[0_0_12px_2px_rgb(34_211_238/0.45)] group-focus-visible:border-primary group-focus-visible:shadow-[0_0_12px_2px_rgb(34_211_238/0.45)] ${
                  dragging ? "border-primary shadow-[0_0_14px_3px_rgb(167_139_250/0.5)]" : "border-primary/70"
                }`}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const star = (x: number, y: number, r: number, a: number, c = "255,255,255") =>
  `radial-gradient(${r}px ${r}px at ${x}px ${y}px, rgba(${c},${a}), transparent)`;
const STAR_LAYERS = [
  {
    image: [
      star(23, 41, 1, 0.7), star(97, 13, 1, 0.5), star(151, 88, 1.2, 0.6, "186,230,253"), star(212, 33, 1, 0.45),
      star(61, 152, 1, 0.55), star(189, 171, 1.3, 0.65, "196,181,253"), star(127, 206, 1, 0.5), star(238, 121, 1, 0.4),
    ].join(","),
    size: "251px 233px",
    min: 0.35, max: 0.75, d: 9,
  },
  {
    image: [
      star(44, 77, 1, 0.5), star(173, 19, 1, 0.4, "186,230,253"), star(290, 140, 1.2, 0.55), star(112, 260, 1, 0.45),
      star(251, 301, 1, 0.5, "196,181,253"), star(19, 222, 1, 0.35), star(330, 48, 1, 0.45),
    ].join(","),
    size: "347px 331px",
    min: 0.55, max: 0.25, d: 13,
  },
];

const ORB_PALETTES = [
  ["#22d3ee", "#a78bfa", "#3b82f6"],
  ["#a78bfa", "#22d3ee", "#6366f1"],
  ["#3b82f6", "#a78bfa", "#22d3ee"],
  ["#6366f1", "#22d3ee", "#8b5cf6"],
  ["#22d3ee", "#8b5cf6", "#a78bfa"],
];

/** Phones / tablets: a soft radial mask instead of a large moving blur filter (same glow, far cheaper to draw). */
const ORB_SOFT = "max-lg:[mask-image:radial-gradient(closest-side,#000,transparent)]";

function AmbientBackdrop({ progress, stage }: { progress: MotionValue<number>; stage: number }) {
  const reduce = useReducedMotion();
  // Phones / tablets: no scroll parallax on the background glow and floor grid. Repainting the large
  // perspective grid on every scroll frame was a big cost on phones; the stage itself still slides.
  const compact = useCompactUI();
  const p = useSpring(progress, { stiffness: 60, damping: 20 });
  const k = reduce || compact ? 0 : 1;

  const nearY = useTransform(p, [0, 1], [0, -320 * k]);
  const nearX = useTransform(p, [0, 1], [0, 180 * k]);
  const nearScale = useTransform(p, [0, 0.5, 1], [1, 1 + 0.25 * k, 1]);
  const midY = useTransform(p, [0, 1], [0, 200 * k]);
  const farY = useTransform(p, [0, 1], [0, -90 * k]);
  const farScale = useTransform(p, [0, 1], [1, 1 + 0.4 * k]);
  const gridShift = useTransform(p, [0, 1], [0, 480 * k]);
  const gridPos = useMotionTemplate`0px ${gridShift}px`;

  const [c1, c2, c3] = ORB_PALETTES[stage];

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className={`absolute top-[30%] left-[25%] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full opacity-[0.12] lg:blur-[120px] ${ORB_SOFT}`}
        style={{ y: farY, scale: farScale }}
        animate={{ backgroundColor: c3 }}
        transition={{ duration: 1.2 }}
      />
      <motion.div
        className={`absolute bottom-[-10%] left-[30%] h-[22rem] w-[22rem] rounded-full opacity-[0.12] lg:blur-[100px] ${ORB_SOFT}`}
        style={{ y: midY }}
        animate={{ backgroundColor: c2 }}
        transition={{ duration: 1.2 }}
      />
      <motion.div
        className={`absolute top-[-8%] left-[-8%] h-[22rem] w-[22rem] rounded-full opacity-[0.18] lg:blur-[90px] ${ORB_SOFT}`}
        style={{ y: nearY, x: nearX, scale: nearScale }}
        animate={{ backgroundColor: c1 }}
        transition={{ duration: 1.2 }}
      />
      <div className="absolute inset-x-0 bottom-0 h-[50%] [perspective:600px] lg:right-[41.667%]">
        <motion.div
          className="absolute inset-x-[-50%] bottom-[-20%] h-[160%] origin-bottom [transform:rotateX(62deg)] opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(rgb(34 211 238 / 0.35) 1px, transparent 1px), linear-gradient(90deg, rgb(34 211 238 / 0.35) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            backgroundPosition: gridPos,
            maskImage: "linear-gradient(to top, black 10%, transparent 75%)",
            WebkitMaskImage: "linear-gradient(to top, black 10%, transparent 75%)",
          }}
        />
      </div>
      {/* Deep-space starfield: two offset tile sizes so the pattern never visibly repeats. */}
      {STAR_LAYERS.map((layer, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          style={{ backgroundImage: layer.image, backgroundSize: layer.size }}
          initial={{ opacity: layer.min }}
          animate={reduce ? undefined : { opacity: [layer.min, layer.max, layer.min] }}
          transition={{ duration: layer.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--color-bg)_100%)]" />
    </div>
  );
}

const NEBULAE = [
  { c: "rgb(56 189 248 / 0.38)", cls: "top-[8%] left-[10%] h-[60%] w-[70%]", x: [0, 60, -30, 0], y: [0, 40, 70, 0], d: 140 },
  { c: "rgb(139 92 246 / 0.4)", cls: "top-[35%] right-[-10%] h-[65%] w-[65%]", x: [0, -70, -20, 0], y: [0, -50, 30, 0], d: 170 },
  { c: "rgb(99 102 241 / 0.32)", cls: "bottom-[-15%] left-[-5%] h-[55%] w-[60%]", x: [0, 50, 90, 0], y: [0, -30, -60, 0], d: 200 },
  { c: "rgb(34 211 238 / 0.24)", cls: "top-[-10%] right-[5%] h-[45%] w-[50%]", x: [0, -40, 20, 0], y: [0, 60, 20, 0], d: 156 },
];

/** Soft, slow-drifting blue/violet nebula smoke behind the canvas. */
/** Hero (portrait) shows the smoke at full strength; other stages keep it calmer and fainter. */
function NebulaSmoke({ vivid }: { vivid: boolean }) {
  const reduce = useReducedMotion();
  // Phones / tablets: hold the smoke still. Its drift is very slow (2–3 min per loop), so it isn't missed,
  // and four large moving layers are real work for a phone every frame.
  const still = useCompactUI();
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      initial={false}
      animate={{ opacity: vivid ? 0.5 : 0.32 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      {NEBULAE.map((n, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-[50%] lg:blur-[70px] ${n.cls}`}
          style={{ background: `radial-gradient(closest-side, ${n.c}, transparent)` }}
          animate={reduce || still ? undefined : { x: n.x, y: n.y, scale: [1, 1.15, 0.95, 1], rotate: [0, 25, -15, 0] }}
          transition={{ duration: n.d, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </motion.div>
  );
}

function SceneCaption({
  scene,
  gestures = false,
  targetMode = false,
  onPlay,
}: {
  scene: Scene;
  gestures?: boolean;
  targetMode?: boolean;
  /** "Let's play" button: reopen the how-to-play guide. */
  onPlay?: () => void;
}) {
  // Satellites destroyed this visit (by double-click or hand pinch).
  const [destroyed, setDestroyed] = useState(0);
  useEffect(() => {
    const onHit = () => setDestroyed((n) => n + 1);
    window.addEventListener(SAT_DESTROYED_EVENT, onHit);
    return () => window.removeEventListener(SAT_DESTROYED_EVENT, onHit);
  }, []);
  const c =
    scene.kind === "flow"
      ? { k: `flow-${scene.project}`, title: `flow.${FLOWS[scene.project].title}`, text: PROJECTS[scene.project].name }
      : scene.kind === "globe"
        ? SCENE_CAPTIONS[scene.variant]
        : SCENE_CAPTIONS[scene.kind];
  return (
    <>
    {/* Game hint on the globe screens (desktop only, where the globe can be clicked) */}
    <div className="pointer-events-none absolute top-5 left-7 hidden flex-col items-start gap-1.5 lg:flex">
      <AnimatePresence initial={false}>
        {/* Big "Let's play!" — only until they've played (any satellite destroyed) and never while playing */}
        {scene.kind === "globe" && !(gestures && targetMode) && destroyed === 0 && (
          <motion.button
            key="sat-play"
            type="button"
            onClick={onPlay}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, delay: 0.3 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            aria-label="Let's play — see how to play the satellite mini-game"
            className="group pointer-events-auto relative flex cursor-pointer items-center gap-2.5 rounded-full border border-amber-300/60 bg-[linear-gradient(135deg,rgb(60_38_6/0.85),rgb(40_16_30/0.85))] py-1.5 pr-4 pl-1.5 font-mono backdrop-blur-md"
          >
            {/* soft pulsing glow */}
            <motion.span
              aria-hidden
              className="absolute -inset-px rounded-full"
              animate={{
                boxShadow: [
                  "0 0 10px -2px rgba(252,211,77,0.45)",
                  "0 0 26px 2px rgba(251,146,60,0.75)",
                  "0 0 10px -2px rgba(252,211,77,0.45)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.span
              className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-amber-300 to-orange-500 text-bg shadow-[0_0_12px_rgb(251_146_60/0.8)]"
              animate={{ rotate: [0, -12, 12, -6, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.6 }}
            >
              <Gamepad2 className="h-[18px] w-[18px]" aria-hidden />
            </motion.span>
            <span className="relative text-left leading-tight">
              <span className="block text-[13px] font-bold text-amber-100">Let&apos;s play!</span>
              <span className="block text-[10px] text-amber-200/70 group-hover:text-amber-200">See how to play →</span>
            </span>
          </motion.button>
        )}
        {scene.kind === "globe" && ((gestures && targetMode) || destroyed > 0) && (
          <motion.div
            key="sat-status"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2"
          >
            {gestures && targetMode && (
              <motion.span
                className="flex items-center gap-2 rounded-full border border-amber-300/60 bg-[rgb(40_26_6/0.75)] py-1 pr-3 pl-2 font-mono text-[11px] font-semibold whitespace-nowrap text-amber-100 backdrop-blur-md"
                animate={{ boxShadow: ["0 0 6px rgba(252,211,77,0.3)", "0 0 16px rgba(252,211,77,0.65)", "0 0 6px rgba(252,211,77,0.3)"] }}
                transition={{ duration: 1.8, repeat: Infinity }}
                aria-live="polite"
              >
                <Gamepad2 className="h-3.5 w-3.5 text-amber-300" aria-hidden />
                Game mode on
              </motion.span>
            )}
            {/* Played before and not playing now: small "how to play" icon — opens the hand or mouse guide */}
            {destroyed > 0 && !(gestures && targetMode) && (
              <button
                type="button"
                onClick={onPlay}
                aria-label="How to play"
                title="How to play"
                className="group pointer-events-auto relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-amber-300/60 bg-[rgb(40_26_6/0.75)] text-amber-300 shadow-[0_0_12px_-2px_rgb(252_211_77/0.6)] backdrop-blur-md transition-transform duration-200 hover:scale-110"
              >
                <Gamepad2 className="h-4 w-4" aria-hidden />
                <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-amber-300 font-mono text-[9px] font-bold text-bg">
                  ?
                </span>
              </button>
            )}
            {destroyed > 0 && (
              <motion.div
            key="sat-score"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 rounded-full border border-red-400/25 bg-[rgb(24_8_10/0.55)] py-1 pr-3 pl-2 font-mono text-[10.5px] text-red-100/85 backdrop-blur-md"
            aria-live="polite"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-red-400 shadow-[0_0_8px_rgb(248_113_113/0.9)]" />
            Destroyed
            <motion.span
              key={destroyed}
              initial={{ scale: 1.6, color: "#fca5a5" }}
              animate={{ scale: 1, color: "#fef2f2" }}
              transition={{ type: "spring", stiffness: 420, damping: 18 }}
              className="inline-block min-w-[1.5ch] text-right font-bold tabular-nums"
            >
              {String(destroyed).padStart(2, "0")}
            </motion.span>
          </motion.div>
            )}
          </motion.div>
        )}
        {scene.kind === "globe" && gestures && targetMode && (
          <motion.div
            key="sat-exit"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-2 rounded-full border border-line bg-[rgb(8_12_24/0.7)] py-1 pr-1.5 pl-3 font-mono text-[10.5px] whitespace-nowrap text-fg-soft backdrop-blur-md"
          >
            <span className="text-muted">Exit game:</span>
            <span className="flex items-center gap-1.5 text-fg">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                <FingersIcon count={0} className="h-3.5 w-3.5" />
              </span>
              hold a fist
            </span>
            <span className="text-muted">or</span>
            <kbd className="rounded-md border border-white/25 border-b-[3px] bg-white/10 px-1.5 py-px font-mono text-[10px] font-bold text-fg">
              Esc
            </kbd>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    <div className="pointer-events-none absolute inset-x-0 bottom-4 hidden justify-center px-4 lg:flex">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={c.k}
          initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)", transitionEnd: { filter: "none" } }}
          exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
          transition={{ duration: 0.35 }}
          className="glass flex max-w-full min-w-0 items-center gap-3 rounded-full px-4 py-2 font-mono text-[11px]"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_rgb(34_211_238/0.9)]" />
          <span className="text-primary">{c.title}</span>
          <span className="truncate text-muted">{c.text}</span>
        </motion.div>
      </AnimatePresence>
    </div>
    </>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
 * Navigation — floating pill + side progress dots + stage counter
 * ════════════════════════════════════════════════════════════════════════════ */

/** Friendly names + icons for the section navigator (same order as STAGES). */
const NAV_ITEMS = [
  { icon: UserRound, label: "About me" },
  { icon: Layers, label: "Tech stack" },
  { icon: FolderKanban, label: "Projects" },
  { icon: BriefcaseBusiness, label: "Experience" },
  { icon: Mail, label: "Contact" },
];

function ProgressDots({
  active,
  progress,
  onNavigate,
  pulse,
  spotlight = -1,
  gestures = false,
}: {
  active: number;
  progress: MotionValue<number>;
  onNavigate: (i: number) => void;
  /** Gesture navigation: ripple the destination icon and show a small page tag beside it. */
  pulse?: GestureConfirm | null;
  /** First-visit tour: the index of the button that glows and shows its name right now (-1 = none). */
  spotlight?: number;
  /** Hand gestures are on: show how many fingers jump to each section. */
  gestures?: boolean;
}) {
  const fill = useSpring(progress, { stiffness: 120, damping: 24 });
  // After any page change (scroll, swipe, keys, a click or a gesture), show the new section's name beside its icon
  // for a moment — the same pill as on hover, on desktop and on phones.
  const [flashName, setFlashName] = useState(-1);
  const firstActive = useRef(true);
  useEffect(() => {
    if (firstActive.current) {
      firstActive.current = false;
      return;
    }
    setFlashName(active);
    const id = window.setTimeout(() => setFlashName(-1), 1800);
    return () => window.clearTimeout(id);
  }, [active]);

  return (
    <>
      {/* Tablets & desktops: a column of icon buttons on the right edge; the line between them fills as you go.
          Hover (or keyboard focus) slides the section's name out beside its icon. */}
      <nav aria-label="Sections" className="absolute top-1/2 right-2 z-30 hidden -translate-y-1/2 sm:block lg:right-4">
        <div className="relative flex flex-col items-center gap-2">
          <div className="absolute top-6 bottom-6 w-px bg-line" />
          <motion.div className="absolute top-6 bottom-6 w-px origin-top bg-gradient-to-b from-primary to-secondary" style={{ scaleY: fill }} />
          {STAGES.map((s, i) => {
            const Icon = NAV_ITEMS[i].icon;
            const on = active === i;
            const done = i < active;
            const lit = spotlight === i;
            const named = lit || (spotlight < 0 && flashName === i);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onNavigate(i)}
                aria-label={`Go to ${NAV_ITEMS[i].label}`}
                aria-current={on ? "step" : undefined}
                className="group relative flex h-11 w-11 cursor-pointer items-center justify-center outline-none"
              >
                <motion.span
                  className={`relative flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-colors duration-200 ${
                    on || lit
                      ? "border-primary/70 bg-primary/20 text-primary"
                      : done
                        ? "border-secondary/40 bg-bg-raised/80 text-secondary group-hover:border-primary/60 group-hover:text-primary"
                        : "border-line-strong bg-bg-raised/80 text-muted group-hover:border-primary/60 group-hover:text-primary"
                  } group-focus-visible:ring-2 group-focus-visible:ring-primary`}
                  animate={{
                    scale: lit ? 1.2 : on ? 1.12 : 1,
                    boxShadow: lit
                      ? "0 0 26px rgba(34,211,238,0.85)"
                      : on
                        ? "0 0 18px rgba(34,211,238,0.55)"
                        : "0 0 0 rgba(0,0,0,0)",
                  }}
                  whileHover={{ scale: on ? 1.16 : 1.08 }}
                  transition={lit || spotlight >= 0 ? { duration: 0.5, ease: "easeInOut" } : { type: "spring", stiffness: 300, damping: 22 }}
                >
                  <Icon className="h-[17px] w-[17px]" aria-hidden />
                </motion.span>
                {pulse?.stage === i &&
                  [0, 0.25].map((delay) => (
                    <motion.span
                      key={`${pulse.id}-${delay}`}
                      aria-hidden
                      className="pointer-events-none absolute h-9 w-9 rounded-full border border-primary"
                      initial={{ scale: 0.6, opacity: 0.9 }}
                      animate={{ scale: 1.9, opacity: 0 }}
                      transition={{ duration: 0.9, delay, ease: "easeOut" }}
                    />
                  ))}
                <AnimatePresence>
                  {pulse?.stage === i ? (
                    <motion.span
                      key={pulse.id}
                      className="pointer-events-none absolute right-12 flex items-center gap-1.5 rounded-lg border border-primary/50 bg-bg-raised/95 py-1 pr-2.5 pl-1.5 font-mono text-[11px] whitespace-nowrap text-fg shadow-[0_0_20px_-6px_rgb(34_211_238/0.7)]"
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 6 }}
                      transition={{ duration: 0.2 }}
                    >
                      <FingersIcon count={pulse.page} className="h-4 w-4 text-primary" />
                      {pulse.label}
                    </motion.span>
                  ) : (
                    // Part of the button and touching the icon (an invisible right padding bridges the gap), so the
                    // pointer can move onto the name without it closing; hovering it glows, clicking it navigates.
                    <span
                      className={`absolute right-[38px] flex items-center pr-2 transition-all ${named ? "duration-500" : "duration-200"} ${
                        named
                          ? "pointer-events-auto translate-x-0 opacity-100"
                          : "pointer-events-none translate-x-2 opacity-0 group-hover:pointer-events-auto group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                      }`}
                    >
                      <span
                        className={`flex items-center gap-1.5 rounded-full border bg-bg-raised/95 px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-[border-color,box-shadow,color] duration-200 group-hover:border-primary group-hover:text-primary group-hover:shadow-[0_0_22px_-4px_rgb(34_211_238/0.9)] ${
                          lit
                            ? "border-primary text-primary shadow-[0_0_22px_-4px_rgb(34_211_238/0.9)]"
                            : "border-primary/40 text-fg shadow-[0_0_18px_-8px_rgb(34_211_238/0.8)]"
                        }`}
                      >
                        {/* Gestures on: the hand sign (how many fingers jump here) beside the name — no numbers. */}
                        {gestures && <FingersIcon count={i + 1} className="h-4 w-4 text-primary" />}
                        {NAV_ITEMS[i].label}
                      </span>
                    </span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Phones: the same icons as a column on the right edge, just under the Gestures toggle. On pages 1–3 it sits
          in the graphics area beside the picture; on pages 4–5 the text panel leaves room for it. With hand gestures
          on it becomes a small row in the top-left corner instead. A name pops out to the left during the first-visit tour and briefly after each jump. */}
      <nav
        aria-label="Sections"
        className={`absolute z-40 sm:hidden ${gestures ? "top-3 left-3" : "top-[60px] right-1.5"}`}
      >
        {/* Gestures on: the gesture window takes the top-right corner, so the icons shrink into a small row top-left. */}
        <div className={`flex items-center ${gestures ? "flex-row gap-1" : "flex-col gap-1.5"}`}>
          {STAGES.map((s, i) => {
            const Icon = NAV_ITEMS[i].icon;
            const on = active === i;
            const lit = spotlight === i;
            const named = lit || (spotlight < 0 && flashName === i);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => onNavigate(i)}
                aria-label={`Go to ${NAV_ITEMS[i].label}`}
                aria-current={on ? "step" : undefined}
                className={`relative flex items-center justify-center ${gestures ? "h-7 w-7" : "h-9 w-9"}`}
              >
                <span
                  className={`relative flex items-center justify-center rounded-full border transition-all duration-500 ${
                    gestures ? "h-7 w-7" : "h-9 w-9"
                  } ${
                    on || lit
                      ? "border-primary/70 bg-[#0b2230] text-primary"
                      : i < active
                        ? "border-secondary/40 bg-bg-raised text-secondary"
                        : "border-line-strong bg-bg-raised text-fg-soft"
                  } ${lit ? "scale-110 shadow-[0_0_22px_rgb(34_211_238/0.8)]" : on ? "shadow-[0_0_14px_rgb(34_211_238/0.5)]" : ""}`}
                >
                  <Icon className={gestures ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden />
                </span>
                <span
                  className={`pointer-events-none absolute flex items-center gap-1 rounded-full border border-primary/60 bg-bg-raised px-2.5 py-1 text-[11.5px] font-medium whitespace-nowrap text-primary shadow-[0_0_16px_-4px_rgb(34_211_238/0.8)] transition-all duration-300 ${
                    gestures ? "top-9 left-0" : "right-11"
                  } ${named ? "translate-x-0 translate-y-0 opacity-100" : gestures ? "-translate-y-1 opacity-0" : "translate-x-2 opacity-0"}`}
                >
                  {gestures && <FingersIcon count={i + 1} className="h-3.5 w-3.5" />}
                  {NAV_ITEMS[i].label}
                </span>
              </button>
            );
          })}
        </div>
        <AnimatePresence>
          {spotlight >= 0 && (
            <motion.p
              key="nav-tip"
              className={`absolute top-full rounded-full border border-primary/40 bg-bg-raised px-2.5 py-1 text-[10.5px] whitespace-nowrap text-sky-200 ${gestures ? "left-0 mt-10" : "right-0 mt-2"}`}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.35 }}
            >
              Tap to jump to any section
            </motion.p>
          )}
        </AnimatePresence>
      </nav>
      <motion.div
        aria-hidden
        className="absolute inset-x-0 top-0 z-40 h-0.5 origin-left bg-gradient-to-r from-primary to-secondary sm:hidden"
        style={{ scaleX: fill }}
      />
    </>
  );
}

function StageCounter({ active }: { active: number }) {
  return (
    <div className="pointer-events-none absolute top-5 left-4 z-30 hidden items-center gap-3 font-mono text-xs text-muted sm:left-8 sm:flex">
      <span className="text-fg">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={active}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -12, opacity: 0 }}
            className="inline-block"
          >
            {String(active + 1).padStart(2, "0")}
          </motion.span>
        </AnimatePresence>
      </span>
      <span className="h-px w-8 bg-line-strong" />
      <span>{String(STAGE_COUNT).padStart(2, "0")}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={active}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 6 }}
          transition={{ duration: 0.25 }}
          className="ml-2 tracking-widest uppercase"
        >
          {STAGES[active].title}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

function ScrollHint({ visible }: { visible: boolean }) {
  const reduce = useReducedMotion();
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="pointer-events-none absolute bottom-5 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[11px] tracking-widest text-muted uppercase sm:flex"
        >
          <motion.span
            animate={reduce ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <Mouse className="h-5 w-5" />
          </motion.span>
          Scroll
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
 * Shared UI
 * ════════════════════════════════════════════════════════════════════════════ */

function TiltCard({
  children,
  className = "",
  intensity = 8,
  active = false,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
  active?: boolean;
}) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(my, [0, 1], [intensity, -intensity]), TILT_SPRING);
  const rotateY = useSpring(useTransform(mx, [0, 1], [-intensity, intensity]), TILT_SPRING);
  const gx = useTransform(mx, (v) => v * 100);
  const gy = useTransform(my, (v) => v * 100);
  const glare = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(34 211 238 / 0.12), transparent 45%)`;

  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <motion.div variants={itemVariants} className={`relative [perspective:1000px] ${className}`}>
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        whileHover={reduce ? undefined : { scale: 1.012 }}
        // A selected card (hover or hand gesture) gets the same gentle lift as hovering.
        animate={reduce ? undefined : { scale: active ? 1.015 : 1, y: active ? -2 : 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        style={{ rotateX, rotateY }}
        className={`glass group relative h-full overflow-hidden rounded-2xl transition-[border-color,box-shadow] duration-300 hover:border-primary/30 ${
          active ? "border-transparent" : ""
        }`}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: glare }}
        />
        {/* Selected (drawn on the card itself so it tilts with it): darker deep-blue background for contrast,
            crisp cyan border with a soft inner glow, and a left accent bar. */}
        <AnimatePresence>
          {active && (
            <motion.div
              key="selected"
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-2xl bg-[rgb(6_14_34/0.55)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <span className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/[0.07] to-transparent" />
              <span className="absolute inset-0 rounded-2xl border-[1.5px] border-primary shadow-[inset_0_0_18px_-6px_rgb(34_211_238/0.55)]" />
              <span className="absolute top-3 bottom-3 left-0 w-[3px] rounded-full bg-primary shadow-[0_0_8px_rgb(34_211_238/0.7)]" />
            </motion.div>
          )}
        </AnimatePresence>
        <div className="relative h-full">{children}</div>
      </motion.div>
    </motion.div>
  );
}

function Tag({ children, strong = false }: { children: ReactNode; strong?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px] leading-5 ${
        strong ? "border-primary/30 bg-primary/10 text-primary" : "border-line bg-white/[0.03] text-fg-soft"
      }`}
    >
      {children}
    </span>
  );
}

function Eyebrow({ index, children }: { index: number; children: ReactNode }) {
  return (
    <motion.p variants={itemVariants} className="mb-3 flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-primary uppercase">
      <span className="text-muted">{String(index).padStart(2, "0")}</span>
      <span className="h-px w-8 bg-primary/50" />
      {children}
    </motion.p>
  );
}

function GithubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.68 0-1.25.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
 * Stage 1 — Hero Intro
 * ════════════════════════════════════════════════════════════════════════════ */

/** Career path: one row of capsules (2×2 on phones), each with its years on top; they add up to the total. */
function CareerPath() {
  const last = PROFILE.path.length - 1;
  return (
    <motion.div variants={itemVariants} className="mt-4">
      <p className="font-mono text-[13px] text-fg-soft">
        <span className="font-semibold text-fg">{PROFILE.totalYears} years</span> in web development
        <span className="text-muted"> · career path</span>
      </p>
      {/* One row with arrows on every screen size (phones: compact steps), so it reads as a path, not separate cards. */}
      <ol aria-label="Career path" className="mt-2 grid grid-cols-4 gap-2.5 sm:gap-3">
        {PROFILE.path.map((p, i) => (
          <li
            key={p.label}
            className={`relative flex min-w-0 flex-col justify-start rounded-xl border px-2 py-1.5 sm:justify-center sm:px-3 ${
              i === last
                ? "border-primary/40 bg-primary/10 shadow-[0_0_18px_-6px_rgb(34_211_238/0.6)]"
                : "border-line bg-white/[0.03]"
            }`}
          >
            <span className={`font-mono text-[13px] leading-tight font-bold whitespace-nowrap sm:text-[15px] ${i === last ? "text-primary" : "text-fg"}`}>
              {p.years} {p.years > 1 ? "yrs" : "yr"}
              {i === last && <span className="ml-1 hidden align-middle font-mono text-[10.5px] font-medium text-secondary sm:inline">· now</span>}
            </span>
            <span className={`mt-0.5 font-mono text-[10px] leading-snug sm:text-[11.5px] ${i === last ? "text-primary/90" : "text-fg-soft"}`}>{p.label}</span>
            {i < last && (
              <ArrowRight
                aria-hidden
                className="absolute top-1/2 -right-[10px] z-10 h-2.5 w-2.5 -translate-y-1/2 text-muted sm:-right-[11px] sm:h-3 sm:w-3"
              />
            )}
          </li>
        ))}
      </ol>
    </motion.div>
  );
}

function HeroStage({ onNavigate }: { onNavigate: (i: number) => void }) {
  const v = useVariant();
  return (
    <div className="w-full">
      <motion.div variants={itemVariants} className="mb-4 flex flex-wrap items-center gap-2">
        <div className="glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-[11px] text-fg-soft sm:text-xs">
          <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden />
          Kolkata, India
          <span className="text-muted">· Remote · Hybrid · On-site</span>
        </div>
        {/* Recruiters from other cities: based in Kolkata, but happy to move anywhere in India. */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 font-mono text-[11px] text-sky-200 sm:text-xs">
          <Plane className="h-3.5 w-3.5 text-primary" aria-hidden />
          Open to relocate anywhere in India
        </div>
      </motion.div>

      <motion.h1
        variants={itemVariants}
        className="font-mono text-[40.6px] leading-[1.02] font-bold tracking-tight sm:text-[59px] xl:text-[71px]"
      >
        {PROFILE.firstName}{" "}
        <br className="hidden sm:block lg:hidden" />
        <span className="glow-text bg-gradient-to-r from-primary via-sky-300 to-secondary bg-clip-text text-transparent">
          {PROFILE.lastName}
        </span>
      </motion.h1>

      <motion.p variants={itemVariants} className="mt-3 font-mono text-sm text-primary sm:text-base">
        {v.title}
        <span className="text-muted">{" // "}</span>
        <span className="text-fg-soft">{v.specialty}</span>
      </motion.p>

      <motion.ul variants={itemVariants} aria-label="Contact" className="mt-4 flex flex-wrap gap-1.5 sm:flex-nowrap sm:gap-2">
        {CONTACT_LINKS.map((c) => {
          const external = c.href.startsWith("http");
          return (
            <li key={c.label} className={c.iconOnly ? "sm:flex-none 2xl:flex-auto" : "flex-auto"}>
              <a
                href={c.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                aria-label={`${c.label}: ${c.value}`}
                title={c.value}
                className="group flex min-h-10 w-full items-center justify-center gap-1.5 rounded-full border border-line bg-white/[0.03] px-2 font-mono text-[11px] whitespace-nowrap sm:gap-2 sm:px-3.5 sm:text-[13.5px] lg:max-xl:gap-1.5 lg:max-xl:px-3 lg:max-xl:text-[12px] text-fg-soft transition-colors duration-200 hover:border-primary/40 hover:text-fg"
              >
                <c.icon className="h-4 w-4 shrink-0 text-primary sm:h-[18px] sm:w-[18px]" aria-hidden />
                {/* Phones: compact capsules, so email sits on line 1 and phone · LinkedIn · GitHub on line 2.
                    LinkedIn / GitHub: label hidden on mid-size screens so the row stays on one line */}
                <span className={c.iconOnly ? "sm:hidden 2xl:inline" : ""}>{c.short}</span>
              </a>
            </li>
          );
        })}
      </motion.ul>

      <motion.p variants={itemVariants} className="mt-5 text-[15px] leading-[1.55] text-fg-soft">
        {v.bio}
      </motion.p>

      <CareerPath />

      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {v.stats.map((s, i) => (
          <TiltCard key={s.label} intensity={12}>
            <div className="px-3.5 py-2.5">
              <p className={`font-mono text-xl leading-none font-bold sm:text-2xl sm:leading-none ${i % 2 === 0 ? "text-primary" : "text-secondary"}`}>{s.value}</p>
              <p className="mt-1 text-[11.5px] leading-snug text-fg-soft">{s.label}</p>
            </div>
          </TiltCard>
        ))}
      </div>

      <motion.div variants={itemVariants} className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onNavigate(2)}
          className="group inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-primary to-sky-400 px-5 font-mono text-sm font-semibold text-bg shadow-[0_0_30px_-6px_rgb(34_211_238/0.7)] transition-transform duration-200 hover:-translate-y-0.5"
        >
          View my work
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate(4)}
          className="glass inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-5 font-mono text-sm text-fg transition-colors duration-200 hover:border-primary/40"
        >
          <Send className="h-4 w-4" />
          Send a message
        </button>
      </motion.div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
 * Stage 2 — Full-Stack Tech Stack
 * ════════════════════════════════════════════════════════════════════════════ */

function StackStage({ activeGroup, onGroup }: { activeGroup: number; onGroup: (g: number) => void }) {
  const v = useVariant();
  // Only genuine mouse movement may change the selection. When the panel scrolls under a resting cursor
  // (e.g. a thumb-gesture step), browsers fire synthetic hover events with zero movement — ignore those
  // so they can't steal or clear the gesture-selected card.
  const lastRealMove = useRef(0);
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (e.movementX !== 0 || e.movementY !== 0) lastRealMove.current = performance.now();
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);
  const bind = (g: number) => ({
    "data-group": g,
    onMouseEnter: () => {
      if (performance.now() - lastRealMove.current < 120) onGroup(g);
    },
    // Entering after a pause: the enter event precedes the move that caused it, so also select on real movement.
    onMouseMove: (e: React.MouseEvent) => {
      if ((e.movementX !== 0 || e.movementY !== 0) && activeGroup !== g) onGroup(g);
    },
    onMouseLeave: () => {
      if (performance.now() - lastRealMove.current < 120) onGroup(-1);
    },
    onFocus: () => onGroup(g),
    onBlur: () => onGroup(-1),
    onClick: () => onGroup(g),
    tabIndex: 0,
  });

  return (
    <div className="w-full">
      <Eyebrow index={2}>Full-Stack Tech Stack</Eyebrow>
      <motion.h2 variants={itemVariants} className="font-mono text-3xl font-bold tracking-tight sm:text-4xl">
        Frontend depth, <span className="text-secondary">full-stack reach.</span>
      </motion.h2>
      <motion.ul variants={itemVariants} className="mt-4 mb-5 flex flex-wrap gap-2">
        {v.strengths.map((s) => (
          <li key={s.title} title={s.text}>
            <Tag>{s.title}</Tag>
          </li>
        ))}
      </motion.ul>

      <div className="grid gap-3 sm:grid-cols-2">
        <div {...bind(4)} className="rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary sm:col-span-2">
          <TiltCard intensity={5} active={activeGroup === 4}>
            <div className="p-4">
              <div className="mb-3 flex items-center gap-2">
                <Code className="h-4 w-4 text-primary" aria-hidden />
                <h3 className="font-mono text-sm font-semibold">Core Expertise</h3>
              </div>
              <ul className="grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
                {v.expertise.map((s, i) => (
                  <li key={s.name}>
                    <div className="mb-1 flex items-baseline justify-between gap-2 text-[12.5px]">
                      <span className="text-fg">{s.name}</span>
                      <span className="font-mono text-[10.5px] text-muted">{s.level}</span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <motion.div
                        className="h-full origin-left rounded-full bg-gradient-to-r from-primary to-secondary"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: s.pct / 100 }}
                        transition={{ delay: 0.3 + i * 0.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </TiltCard>
        </div>

        {STACK.map((card, gi) => (
          <div
            key={card.title}
            {...bind(gi)}
            className={`rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary ${card.className ?? ""}`}
          >
            <TiltCard intensity={6} active={activeGroup === gi} className="h-full">
              <div className="p-4">
                <div className="mb-2.5 flex items-center gap-2">
                  <card.icon className={`h-4 w-4 ${activeGroup === gi ? "text-secondary" : "text-primary"}`} aria-hidden />
                  <h3 className="font-mono text-sm font-semibold">{card.title}</h3>
                  <span className="ml-auto font-mono text-[10px] text-muted">orbit {gi + 1}</span>
                </div>
                <div className={card.groups.length > 1 ? "grid gap-3 sm:grid-cols-2" : ""}>
                  {card.groups.map((g, i) => (
                    <div key={g.label} className={card.groups.length === 3 && i === 2 ? "sm:col-span-2" : ""}>
                      <p className="mb-1.5 font-mono text-[10px] tracking-[0.18em] text-secondary uppercase">{g.label}</p>
                      <ul className="flex flex-wrap gap-1.5">
                        {g.items.map((item) => (
                          <li key={item}>
                            <Tag>{item}</Tag>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </TiltCard>
          </div>
        ))}

        <div className="sm:col-span-2">
          <TiltCard intensity={4}>
            <div className="p-4">
              <div className="mb-3 flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-secondary" aria-hidden />
                <h3 className="font-mono text-sm font-semibold">Certifications & Education</h3>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {CREDENTIALS.map((c) => (
                  <li key={c.title} className="flex gap-2.5">
                    <c.icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
                    <div>
                      <p className="text-[13px] leading-snug text-fg">{c.title}</p>
                      <p className="font-mono text-[11px] text-muted">{c.meta}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </TiltCard>
        </div>
      </div>
    </div>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
 * Stage 3 — Featured Projects (+ Experience tab)
 * ════════════════════════════════════════════════════════════════════════════ */

function ProjectsStage({ activeProject, onProject }: { activeProject: number; onProject: (i: number) => void }) {
  return (
    <div className="w-full">
      <Eyebrow index={3}>Featured Projects</Eyebrow>
      <motion.h2 variants={itemVariants} className="mb-5 font-mono text-3xl font-bold tracking-tight sm:text-4xl">
        Complex UI, <span className="text-primary">shipped at scale.</span>
      </motion.h2>
      <motion.ul
        initial="enter"
        animate="center"
        variants={{ center: { transition: { staggerChildren: 0.06 } } }}
        className="grid gap-2.5"
      >
        {PROJECTS.map((p, i) => (
          <ProjectRow key={p.name} project={p} index={i} active={i === activeProject} onActivate={() => onProject(i)} />
        ))}
      </motion.ul>
    </div>
  );
}

function ExperienceStage() {
  return (
    <div className="w-full">
      <Eyebrow index={4}>Experience</Eyebrow>
      <motion.h2 variants={itemVariants} className="mb-5 font-mono text-3xl font-bold tracking-tight sm:text-4xl">
        12+ years, <span className="text-secondary">shipping for real users.</span>
      </motion.h2>
      <motion.div
        initial="enter"
        animate="center"
        variants={{ center: { transition: { staggerChildren: 0.06 } } }}
        className="grid gap-3"
      >
        {EXPERIENCE.map((r) => (
          <RoleCard key={r.company} role={r} />
        ))}
        <TiltCard intensity={4}>
          <div className="p-5">
            <h3 className="mb-4 font-mono text-sm font-semibold">Earlier experience</h3>
            <ol className="relative space-y-4 border-l border-line pl-4">
              {EARLIER_ROLES.map((r) => (
                <li key={r.company} className="relative">
                  <span className="absolute top-1.5 -left-[21px] h-2.5 w-2.5 rounded-full border border-secondary bg-bg" />
                  <p className="font-mono text-[11px] text-secondary">{r.period}</p>
                  <p className="mt-0.5 text-sm font-semibold text-fg">
                    {r.role} <span className="font-normal text-muted">· {r.company}</span>
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-fg-soft">{r.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </TiltCard>
      </motion.div>
    </div>
  );
}

function ProjectRow({
  project: p,
  index,
  active,
  onActivate,
}: {
  project: Project;
  index: number;
  active: boolean;
  onActivate: () => void;
}) {
  const reduce = useReducedMotion();
  const instant = useCompactUI();
  const details = (
    <div className="px-4 pb-4">
      <p className="text-[13px] leading-relaxed text-fg-soft">{p.summary}</p>
      {p.features && (
        <ul className="mt-3 grid gap-2">
          {p.features.map((f) => (
            <li key={f.title} className="rounded-xl border-l-2 border-primary/60 bg-white/[0.03] px-3 py-2">
              <p className="text-[13px] font-semibold text-fg">{f.title}</p>
              <p className="mt-0.5 text-[12.5px] leading-relaxed text-fg-soft">{f.text}</p>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {p.tags.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
        {p.url && (
          <a
            href={p.url.href}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex min-h-9 items-center gap-1 rounded-full px-2 font-mono text-[11px] text-primary transition-colors duration-200 hover:text-fg"
          >
            {p.url.label}
            <ArrowUpRight className="h-3 w-3" aria-hidden />
          </a>
        )}
      </div>
    </div>
  );
  return (
    <motion.li variants={itemVariants} data-project={index}>
      <TiltCard intensity={active ? 3 : 7} active={active}>
        <article>
          <h3>
            <button
              type="button"
              onClick={onActivate}
              aria-expanded={active}
              aria-controls={`project-${index}`}
              className="flex w-full cursor-pointer items-center gap-3 p-4 text-left"
            >
              <span className={`font-mono text-xs ${active ? "text-secondary" : "text-muted"}`}>{String(index + 1).padStart(2, "0")}</span>
              <span className={`font-mono text-[15px] font-semibold ${active ? "text-fg" : "text-fg-soft"}`}>{p.name}</span>
              <span
                className={`ml-auto hidden shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] tracking-wider uppercase sm:inline ${
                  active ? "bg-secondary/15 text-secondary" : "bg-primary/10 text-primary"
                }`}
              >
                {p.badge}
              </span>
              <ChevronDown
                aria-hidden
                className={`h-4 w-4 shrink-0 text-muted transition-transform duration-300 ${active ? "rotate-180" : ""}`}
              />
            </button>
          </h3>
          {instant ? (
            // Phones / tablets: open in one step with a soft fade. Animating the height re-lays out the whole list
            // every frame, which is slow on phones; the title is already at the top, so nothing visible jumps.
            active && (
              <motion.div
                id={`project-${index}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {details}
              </motion.div>
            )
          ) : (
            <AnimatePresence initial={false}>
              {active && (
                <motion.div
                  id={`project-${index}`}
                  initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  animate={reduce ? { opacity: 1 } : { height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  {details}
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </article>
      </TiltCard>
    </motion.li>
  );
}

function RoleCard({ role: r }: { role: Role }) {
  return (
    <TiltCard intensity={4}>
      <article className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="font-mono text-base font-semibold text-fg">{r.role}</h3>
            <p className="text-[13px] text-muted">
              <span className="text-fg-soft">{r.company}</span> · {r.meta}
            </p>
          </div>
          <span className="rounded-full bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary">{r.period}</span>
        </div>
        {r.note && <p className="mt-1.5 font-mono text-[11px] text-secondary">{r.note}</p>}
        <ul className="mt-3 space-y-1.5">
          {r.points.map((pt) => (
            <li key={pt} className="flex gap-2 text-[13px] leading-relaxed text-fg-soft">
              <span aria-hidden className="mt-[7px] h-1.5 w-1.5 shrink-0 rotate-45 bg-primary/80" />
              {pt}
            </li>
          ))}
        </ul>
        {r.tags && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {r.tags.map((t) => (
              <li key={t}>
                <Tag>{t}</Tag>
              </li>
            ))}
          </ul>
        )}
      </article>
    </TiltCard>
  );
}

/* ════════════════════════════════════════════════════════════════════════════
 * Stage 4 — Contact
 * ════════════════════════════════════════════════════════════════════════════ */

const CONTACT_LINKS = [
  { icon: Mail, label: "Email", short: CONTACT.email, value: CONTACT.email, href: `mailto:${CONTACT.email}` },
  { icon: Phone, label: "Phone", short: CONTACT.phone, value: CONTACT.phone, href: CONTACT.phoneHref },
  { icon: LinkedinIcon, label: "LinkedIn", short: "LinkedIn", value: CONTACT.linkedinLabel, href: CONTACT.linkedin, iconOnly: true },
  { icon: GithubIcon, label: "GitHub", short: "GitHub", value: CONTACT.githubLabel, href: CONTACT.github, iconOnly: true },
];

type FormStatus = "idle" | "sending" | "sent" | "mailto" | "error";

/** Contact form: posts to /api/contact (emails Suman). Falls back to the visitor's mail app if sending isn't set up. */
function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "", company: "" });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("sent");
        setForm({ name: "", email: "", message: "", company: "" });
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
      if (data.code === "not_configured") {
        // Sending isn't set up on the server yet: open the visitor's mail app with everything filled in.
        const body = `${form.message}\n\n— ${form.name} (${form.email})`;
        window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Portfolio message from ${form.name}`)}&body=${encodeURIComponent(body)}`;
        setStatus("mailto");
        return;
      }
      setError(data.error || "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setError("Couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-xl border border-line bg-white/[0.03] px-3.5 py-2.5 text-[14px] text-fg placeholder:text-muted/70 outline-none transition-colors duration-200 focus:border-primary/60 focus:bg-white/[0.05]";

  if (status === "sent") {
    return (
      <div className="flex flex-col items-start gap-3 p-5" role="status">
        <CircleCheck className="h-8 w-8 text-success" aria-hidden />
        <div>
          <p className="font-mono text-base font-semibold text-fg">Message sent — thank you!</p>
          <p className="mt-1 text-sm text-fg-soft">I&apos;ll get back to you at the email you gave, usually within a day.</p>
        </div>
        <button type="button" onClick={() => setStatus("idle")} className="cursor-pointer font-mono text-xs text-primary hover:underline">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-3 p-4 sm:p-5" noValidate={false}>
      <div className="flex items-center gap-2">
        <Send className="h-4 w-4 text-primary" aria-hidden />
        <h3 className="font-mono text-sm font-semibold">Send me a message</h3>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1.5">
          <span className="font-mono text-[11px] tracking-wider text-muted uppercase">Name</span>
          <input required maxLength={100} autoComplete="name" value={form.name} onChange={set("name")} placeholder="Your name" className={field} />
        </label>
        <label className="grid gap-1.5">
          <span className="font-mono text-[11px] tracking-wider text-muted uppercase">Email</span>
          <input required type="email" maxLength={200} autoComplete="email" value={form.email} onChange={set("email")} placeholder="you@company.com" className={field} />
        </label>
      </div>
      <label className="grid gap-1.5">
        <span className="font-mono text-[11px] tracking-wider text-muted uppercase">Message</span>
        <textarea
          required
          minLength={10}
          maxLength={5000}
          rows={4}
          value={form.message}
          onChange={set("message")}
          placeholder="Tell me about the role or project…"
          className={`${field} resize-y`}
        />
      </label>
      {/* Honeypot: hidden from people, bots fill it in */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" value={form.company} onChange={set("company")} className="hidden" aria-hidden />
      {status === "error" && (
        <p className="flex items-start gap-2 text-sm text-red-300" role="alert">
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {error}
        </p>
      )}
      {status === "mailto" && (
        <p className="text-sm text-fg-soft" role="status">
          Your email app should open with the message ready — just press send there.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="group inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-6 font-mono text-sm font-semibold text-bg shadow-[0_0_40px_-8px_rgb(167_139_250/0.8)] transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70"
      >
        {status === "sending" ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function ContactStage() {
  return (
    <div className="w-full">
      <Eyebrow index={5}>Contact</Eyebrow>
      <motion.h2 variants={itemVariants} className="font-mono text-4xl leading-[1.05] font-bold tracking-tight sm:text-5xl xl:text-6xl">
        Let&apos;s build something{" "}
        <span className="glow-text bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">fast.</span>
      </motion.h2>
      <motion.p variants={itemVariants} className="mt-4 leading-relaxed text-fg-soft">
        Looking for a Senior Frontend Engineer who can own complex React and Next.js products end to end? Send me a message and
        I&apos;ll get back to you.
      </motion.p>

      <motion.ul variants={itemVariants} className="mt-5 space-y-2 text-sm text-fg-soft">
        <li className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
          {PROFILE.location}
        </li>
        <li className="flex items-start gap-2">
          <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden />
          {PROFILE.relocation}
        </li>
      </motion.ul>

      <div className="mt-6 grid gap-2.5">
        <TiltCard intensity={3}>
          <ContactForm />
        </TiltCard>

      </div>

      <motion.p variants={itemVariants} className="mt-5 font-mono text-[11px] text-muted">
        © 2026 {PROFILE.name} · Built with Next.js, TypeScript, Tailwind CSS, Framer Motion & Canvas
      </motion.p>
    </div>
  );
}
