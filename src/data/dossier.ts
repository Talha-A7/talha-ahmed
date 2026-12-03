// All portfolio content lives here. Edit this file to update the site.

export const subject = {
  name: "Talha Ahmed",
  first: "Talha",
  last: "Ahmed",
  fileNo: "TA-024",
  ref: "TA/FSD/24",
  opened: "07·2024",
  role: "Full Stack Developer",
  tagline:
    "Full stack developer. Ships production web & mobile apps — from the first sketch to the last deploy.",
  location: "Lahore, Pakistan",
  posting: "TectSoft",
  status: "Open to new assignments",
  email: "talhaahmed0776@gmail.com",
  phone: "+92 302 0487283",
  phoneHref: "tel:+923020487283",
  photo: "/assets/subject.jpg",
  resume: "/assets/Talha-Ahmed-Resume.pdf",
};

export const stats = [
  { value: 2, suffix: "+", label: "Years in the field" },
  { value: 3, label: "Postings" },
  { value: 12, label: "Case files" },
  { value: 2, label: "Platforms" },
];

export const sections = [
  { id: "file", label: "File" },
  { id: "summary", label: "Summary" },
  { id: "operations", label: "Operations" },
  { id: "cases", label: "Case files" },
  { id: "arsenal", label: "Arsenal" },
  { id: "training", label: "Training" },
  { id: "contact", label: "Contact" },
];

export const assessment = [
  { label: "Frontend architecture", value: 0.95 },
  { label: "Mobile (React Native)", value: 0.92 },
  { label: "Backend & cloud", value: 0.82 },
  { label: "AI integration", value: 0.86 },
  { label: "Unblocking the team", value: 1 },
];

export type Operation = {
  year: string;
  period: string;
  place: string;
  active?: boolean;
  promoted?: boolean;
  title: string;
  titleEm?: string;
  org: string;
  findings: { lead: string; text: string }[];
};

export const operations: Operation[] = [
  {
    year: "2025",
    period: "06/2025 — Present",
    place: "Lahore",
    active: true,
    title: "Full Stack Developer",
    org: "TectSoft",
    findings: [
      { lead: "End-to-end delivery", text: "Owns features across web (Next.js) and mobile (React Native) — from UI architecture to backend integration and deployment." },
      { lead: "A real component library", text: "Turns Figma designs into a reusable Tailwind CSS library, replacing one-off styling and cutting time to build new screens." },
      { lead: "Predictable state", text: "Architects app state with Redux Toolkit, turning tangled user flows into logic that stays easy to debug as features grow." },
      { lead: "Graceful failure", text: "Integrates REST APIs and third-party services with layered error handling, so apps degrade gracefully instead of breaking." },
      { lead: "Backend without a backend team", text: "Combines Supabase (auth, PostgreSQL, storage, realtime) and Firebase (auth, notifications, analytics)." },
      { lead: "AI in production", text: "Ships OpenAI and Google Gemini features, including voice-driven interactions and in-app AI assistants." },
      { lead: "Control for stakeholders", text: "Builds admin dashboards with role-based access control, giving non-technical teams visibility without engineering." },
      { lead: "Performance & debt", text: "Debugs and refactors existing codebases to resolve bottlenecks and reduce technical debt as apps scale." },
    ],
  },
  {
    year: "2026",
    period: "02/2026 — 10/2026",
    place: "Remote",
    title: "Full Stack Developer",
    org: "EastWood International School",
    findings: [
      { lead: "Institutional web", text: "Developed websites for the institution, including student portals, learning management systems and training platforms." },
      { lead: "Learning platforms", text: "Contributed to building and rolling out student portals, LMS solutions and online training programs." },
    ],
  },
  {
    year: "2024",
    period: "07/2024 — 06/2025",
    place: "Lahore",
    promoted: true,
    title: "Frontend Developer",
    titleEm: "Intern",
    org: "TectSoft",
    findings: [
      { lead: "Shipped from day one", text: "Built web and mobile features end-to-end with React.js, Next.js, Redux and Redux Toolkit — groundwork for the full ownership that followed." },
      { lead: "Early backend work", text: "Integrated Supabase and Firebase for authentication and realtime features early in the product lifecycle." },
    ],
  },
];

export type CaseFile = {
  letter: "A" | "B" | "C" | "D";
  /** which line drawing to show */
  sketch: "mesh" | "scan" | "venn" | "molecule";
  area: string;
  title: string;
  kind: string;
  points: string[];
  tags: string[];
  stamp?: string;
  figure: string;
  figureNote?: string;
  shots?: { src: string; alt: string }[];
  metric?: { value: string; label: string };
  tilt: string;
};

export const cases: CaseFile[] = [
  {
    letter: "A",
    area: "Mobile · Safety",
    sketch: "mesh",
    title: "Made It Home",
    kind: "React Native safety & social check-in app",
    points: [
      "Temporary location-sharing events, group chats with friends and family, and automated safety check-ins and arrival alerts.",
      "Voice-driven event creation via Gemini, plus a Bluetooth mesh “Festival Mode” for offline peer discovery at low-signal venues.",
    ],
    tags: ["React Native", "Gemini", "Bluetooth mesh", "Location", "Realtime chat"],
    stamp: "Pre-release",
    figure: "Fig. A — mesh / festival mode",
    shots: [
      { src: "/assets/live-map.jpg", alt: "Made It Home live map screen" },
      { src: "/assets/dashboard.png", alt: "Made It Home dashboard screen" },
    ],
    tilt: "-.6deg",
  },
  {
    letter: "B",
    area: "Mobile · iOS & Android",
    sketch: "venn",
    title: "FollowBuddy",
    kind: "Instagram unfollower tracking · iOS & Android",
    metric: { value: "400K+", label: "Downloads" },
    points: [
      "Instagram unfollower-tracking app with 400K+ downloads across iOS and Android.",
      "Led frontend and UI for an app that shows who isn’t following back.",
      "Lets users manage connections securely, without ever asking for their account password.",
    ],
    tags: ["React Native", "iOS", "Android", "Frontend lead"],
    figure: "Fig. B — following ∖ followers",
    shots: [
      { src: "/assets/followbuddy-onboarding.jpg", alt: "FollowBuddy onboarding screen" },
      { src: "/assets/followbuddy-toast.jpg", alt: "FollowBuddy marking a deactivated account" },
    ],
    tilt: ".5deg",
  },
  {
    letter: "C",
    area: "Platform · Experience",
    sketch: "scan",
    title: "Living Image",
    kind: "Interactive digital experience platform",
    points: [
      "Visitors scan and explore physical collection objects — no QR codes, signage or hardware modifications.",
      "A centralized console for instant content management and personalized visitor experiences.",
    ],
    tags: ["Web platform", "Content console", "Personalization"],
    figure: "Fig. C — scan, no QR",
    figureNote: "No signage · no hardware",
    tilt: ".45deg",
  },
  {
    letter: "D",
    area: "SaaS · AI",
    sketch: "molecule",
    title: "My PD Buddy",
    kind: "Full-stack AI SaaS platform",
    points: [
      "Built frontend, backend and AI model training for a platform that automates cosmetics ingredient safety analysis and global regulatory compliance checks.",
      "Shipped an integrated AI chat assistant for formulation guidance.",
    ],
    tags: ["Full stack", "AI training", "AI assistant", "Compliance"],
    figure: "Fig. D — ingredient safety + assistant",
    tilt: "-.5deg",
  },
];

export const arsenal = [
  { title: "Languages", qty: "03", grade: "Core", items: ["JavaScript ES6+", "TypeScript"], light: ["Kotlin (native modules)"] },
  { title: "Frontend", qty: "08", grade: "Primary", items: ["React.js", "Next.js", "React Native CLI", "Redux", "Redux Toolkit", "Tailwind CSS"], light: ["reanimated", "react-native-svg"] },
  { title: "Backend & cloud", qty: "05", grade: "Primary", items: ["Node.js", "Supabase", "Firebase"], light: ["AWS AppSync", "REST API design"] },
  { title: "AI integration", qty: "03", grade: "Active", items: ["OpenAI API", "Google Gemini API"], light: ["AI feature development"] },
  { title: "Mobile & native", qty: "06", grade: "Field-tested", items: ["iOS & Android native modules", "FCM · Notifee · APNs", "RevenueCat IAP", "Mapbox", "Bluetooth / BLE"], light: [] },
  { title: "Tools & workflow", qty: "05", grade: "Daily", items: ["Git", "Jira", "Postman", "Figma"], light: ["Agile / Scrum · Kanban"] },
];

export const training = [
  { degree: "Bachelor of Science in Computer Science", institution: "Lahore Garrison University", period: "10/2021 — 06/2025", place: "Lahore" },
  { degree: "Intermediate", institution: "Punjab Group of Colleges", period: "05/2018 — 05/2020", place: "Lahore" },
];

export const hellos: { word: string; lang: string; whole?: boolean; rtl?: boolean }[] = [
  { word: "Hello", lang: "EN" },
  { word: "Hola", lang: "ES" },
  { word: "Bonjour", lang: "FR" },
  { word: "Ciao", lang: "IT" },
  { word: "Hallo", lang: "DE" },
  { word: "Olá", lang: "PT" },
  { word: "Merhaba", lang: "TR" },
  { word: "Привет", lang: "RU" },
  { word: "Γειά σου", lang: "EL" },
  { word: "नमस्ते", lang: "HI", whole: true },
  { word: "こんにちは", lang: "JA" },
  { word: "안녕하세요", lang: "KO" },
  { word: "你好", lang: "ZH" },
  { word: "مرحبا", lang: "AR", whole: true, rtl: true },
  { word: "السلام علیکم", lang: "UR", whole: true, rtl: true },
];
