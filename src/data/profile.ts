export const profile = {
  firstName: "Talha",
  lastName: "Ahmed",
  name: "Talha Ahmed",
  role: "Full Stack Developer",
  tagline: "Web + mobile apps. AI inside. Shipped to production.",
  status: "Open to Full-Time Roles",
  city: "Lahore",
  country: "Pakistan",
  timezone: "Asia/Karachi",
  email: "talhaahmed0776@gmail.com",
  phoneDisplay: "+92 302 0487283",
  whatsapp: "https://wa.me/923020487283",
  linkedin: "https://www.linkedin.com/in/talha-ahmed-04aa1343b",
  github: "https://github.com/Talha-542",
  resume: "/Talha_Ahmed_Resume.pdf",
  degree: "BS Computer Science · Lahore Garrison University",
  experience: "2+ years",
  summary:
    "Full Stack Developer with 2+ years of experience shipping production web and mobile apps in React.js, Next.js and React Native. I own the full lifecycle (architecture, UI, backend integration and deployment) and turn unclear requirements into shipped features.",
};

export type Category = "frontend" | "mobile" | "backend" | "ai & tools";

export type Tech = { name: string; icon: string; category: Category; note: string };

export const techStack: Tech[] = [
  { name: "Next.js", icon: "nextjs", category: "frontend", note: "App Router & SSR" },
  { name: "React", icon: "react", category: "frontend", note: "Component architecture" },
  { name: "TypeScript", icon: "typescript", category: "frontend", note: "Type-safe codebases" },
  { name: "JavaScript", icon: "javascript", category: "frontend", note: "ES6+" },
  { name: "Redux Toolkit", icon: "redux", category: "frontend", note: "Predictable state" },
  { name: "Tailwind CSS", icon: "tailwind", category: "frontend", note: "Component libraries from Figma" },
  { name: "React Native", icon: "reactnative", category: "mobile", note: "CLI · iOS & Android" },
  { name: "Kotlin", icon: "kotlin", category: "mobile", note: "Native modules" },
  { name: "Bluetooth LE", icon: "bluetooth", category: "mobile", note: "Offline peer discovery" },
  { name: "Mapbox", icon: "mapbox", category: "mobile", note: "Live location & maps" },
  { name: "RevenueCat", icon: "revenuecat", category: "mobile", note: "In-app subscriptions" },
  { name: "FCM / APNs", icon: "firebase", category: "mobile", note: "Push notifications" },
  { name: "Node.js", icon: "node", category: "backend", note: "APIs & services" },
  { name: "Supabase", icon: "supabase", category: "backend", note: "Auth · Postgres · Realtime" },
  { name: "Firebase", icon: "firebase", category: "backend", note: "Auth · Analytics · FCM" },
  { name: "PostgreSQL", icon: "postgres", category: "backend", note: "Relational data" },
  { name: "AWS AppSync", icon: "aws", category: "backend", note: "GraphQL · real-time" },
  { name: "GraphQL", icon: "graphql", category: "backend", note: "Typed APIs" },
  { name: "OpenAI API", icon: "openai", category: "ai & tools", note: "Assistants in production" },
  { name: "Gemini API", icon: "gemini", category: "ai & tools", note: "Voice-driven features" },
  { name: "Git", icon: "git", category: "ai & tools", note: "Version control" },
  { name: "Figma", icon: "figma", category: "ai & tools", note: "Design to code" },
  { name: "Postman", icon: "postman", category: "ai & tools", note: "API testing" },
  { name: "Jira", icon: "jira", category: "ai & tools", note: "Agile / Scrum" },
];

export type Job = {
  role: string;
  company: string;
  place: string;
  period: string;
  current?: boolean;
  points: string[];
};

export const experience: Job[] = [
  {
    role: "Full Stack Developer",
    company: "TectSoft",
    place: "Lahore",
    period: "06/2025 – Present",
    current: true,
    points: [
      "Own end-to-end delivery across web (Next.js) and mobile (React Native), from UI architecture through backend integration and deployment.",
      "Built a reusable Tailwind CSS component library from Figma designs, cutting the time to build new screens.",
      "Architected state with Redux Toolkit and integrated REST APIs with layered error handling, making flows predictable and easy to debug.",
      "Combined Supabase (auth, PostgreSQL, storage, real-time) and Firebase (auth, notifications, analytics) to give products a reliable backend without a dedicated backend team.",
      "Shipped AI features with OpenAI and Google Gemini in production, including voice-driven interactions and in-app assistants.",
      "Built admin dashboards with role-based access control, and refactored codebases to remove performance bottlenecks.",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "EastWood International School",
    place: "Remote",
    period: "02/2026 – 10/2026",
    points: [
      "Developed the institution's websites, including student portals, Learning Management Systems (LMS) and online training platforms.",
    ],
  },
  {
    role: "Frontend Developer Intern",
    company: "TectSoft",
    place: "Lahore",
    period: "07/2024 – 06/2025",
    points: [
      "Built and shipped web and mobile features end-to-end with React.js, Next.js and Redux Toolkit, integrating Supabase and Firebase for auth and real-time features.",
    ],
  },
];

export type Project = {
  title: string;
  kind: string;
  short: string;
  description: string[];
  stack: string[];
  metric?: string;
  platform: "mobile" | "web";
  accent: string;
};

export const projects: Project[] = [
  {
    title: "FollowBuddy",
    kind: "Mobile App · iOS & Android",
    short: "Instagram unfollower tracking, with 400K+ downloads.",
    description: [
      "Led frontend and UI development in React Native (CLI) with Reanimated and react-native-svg animations for an app that shows who isn't following users back, without asking for their password.",
      "Integrated RevenueCat for in-app subscriptions and Firebase for analytics and notifications.",
    ],
    stack: ["React Native", "Reanimated", "RevenueCat", "Firebase"],
    metric: "400K+ downloads",
    platform: "mobile",
    accent: "#f472b6",
  },
  {
    title: "Made It Home",
    kind: "Safety & Social · React Native",
    short: "Location-sharing events, live group chat and automatic safety check-ins.",
    description: [
      "Built temporary location-sharing events on Mapbox, real-time group chat on Supabase Realtime and AWS AppSync (GraphQL), and automated safety check-ins and arrival alerts with FCM, Notifee and APNs.",
      "Built voice-driven event creation with Google Gemini, and a Bluetooth mesh “Festival Mode” using custom Kotlin native modules over BLE for offline peer discovery at low-connectivity venues.",
    ],
    stack: ["React Native", "Mapbox", "Supabase", "AppSync", "Gemini", "Kotlin BLE"],
    platform: "mobile",
    accent: "#34d399",
  },
  {
    title: "My PD Buddy",
    kind: "AI SaaS · Next.js",
    short: "AI platform for cosmetics ingredient safety and regulatory compliance.",
    description: [
      "Built the Next.js + TypeScript frontend, the Supabase (PostgreSQL) backend and the AI model training for a platform that automates cosmetics ingredient safety analysis and global regulatory compliance checks.",
      "Added an OpenAI-powered chat assistant for formulation guidance.",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "OpenAI"],
    platform: "web",
    accent: "#a78bfa",
  },
  {
    title: "Living Image",
    kind: "Interactive Experience · Mobile + Web",
    short: "Scan and explore physical collection objects without QR codes or hardware.",
    description: [
      "React Native app that lets visitors scan and explore physical collection objects without QR codes, signage or hardware, backed by AWS AppSync (GraphQL) and Firebase.",
      "Built a Next.js / React.js admin console for instant content management and personalised visitor experiences.",
    ],
    stack: ["React Native", "AppSync", "Firebase", "Next.js"],
    platform: "mobile",
    accent: "#38bdf8",
  },
];

export const education = [
  { title: "BS Computer Science", school: "Lahore Garrison University, Lahore", period: "10/2021 – 06/2025" },
  { title: "Intermediate", school: "Punjab Group of Colleges, Lahore", period: "05/2018 – 05/2020" },
];
