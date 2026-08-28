export const site = {
  name: "Diego Morales",
  role: "Software Developer",
  logo: "DIEGO MORALES",
  email: "diego.mm09@hotmail.com",
};

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Projects", href: "/project" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/diego-morales-montoya/en/" },
  { label: "GitHub", href: "https://github.com/Choklitos21" },
];

export interface Work {
  slug: string;
  title?: string;
  meta?: string;
  image?: string;
  imageAlt?: string;
  tags?: string[];
  featured: boolean;
  description?: string;
  problem?: string;
  solution?: string;
  results?: string;
  images?: string[];
  galleryLayout?: "default" | "mobile";
  heroMediaMaxWidth?: string;
  heroMediaAspectRatio?: string;
  heroMediaFit?: "cover" | "contain";
  links?: {
    demo?: string;
    repo?: string;
    backendRepo?: string;
    mobileRepo?: string;
    caseStudy?: string;
  };
  role?: string;
  duration?: string;
  year?: number;
}

export const works: Work[] = [
  {
    slug: "orbita-backend",
    title: "Órbita",
    meta: "Central Identity Backend",
    image: "/landing-icono.svg",
    imageAlt: "Órbita logo icon",
      featured: true,
      heroMediaMaxWidth: "16rem",
    heroMediaAspectRatio: "1 / 1",
    heroMediaFit: "contain",
    description:
      "Central identity backend and internal SSO provider for the Riwi ecosystem, built with FastAPI and PostgreSQL.",
    problem:
      "Riwi apps needed centralized authentication, session management, and a secure internal SSO flow with auditable app and role control.",
    solution:
      "Built a monolithic FastAPI backend with Microsoft OAuth, local login, RS256 JWT sessions, and app-scoped token exchange for internal SSO.",
    results:
      "Provided a shared identity layer with discovery/JWKS endpoints, strict token and redirect invariants, modular services, and startup seeding.",
    links: {
      backendRepo: "https://github.com/Riwi-io-Medellin/orbita-backend",
    },
    role:
      "Central Identity provider and internal SSO authorization server for Riwi apps; platform-admin interface for user/app/role management.",
    year: 2026,
    tags: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Authlib", "JWT"],
  },
  {
    slug: "balto",
    title: "Balto",
    meta: "Pet-Care Platform",
    image: "/images/projects/balto/Balto.png",
    imageAlt: "Balto app cover with pet-care interface",
    featured: true,
    galleryLayout: "mobile",
    heroMediaMaxWidth: "24rem",
    heroMediaAspectRatio: "9 / 16",
    heroMediaFit: "contain",
    description:
      "Pet-care platform pairing a Clean Architecture .NET 10 API with a Flutter mobile app for pet management and adoption.",
    problem:
      "Pet-care services needed one system for owners, walkers, businesses, authentication, real-time tracking, and adoption flows.",
    solution:
      "Built a modular .NET 10 backend with Minimal APIs, PostgreSQL, Identity, JWT, and SignalR, plus a Flutter mobile client for Android and iOS.",
    results:
      "Delivered a scalable platform base with clean separation between domain, application, infrastructure, and API layers, plus a shared mobile experience.",
    images: [
      "/images/projects/balto/cover.jpeg",
      "/images/projects/balto/detail-1.jpeg",
      "/images/projects/balto/detail-2.jpeg",
      "/images/projects/balto/detail-3.jpeg",
      "/images/projects/balto/detail-4.jpeg",
    ],
    links: {
      backendRepo: "https://github.com/integrador-riwi/back-end-pets",
      mobileRepo: "https://github.com/integrador-riwi/mobile-pets",
    },
    role: "Backend Developer & Architect / Mobile App Developer",
    year: 2026,
    tags: [".NET 10", "Flutter", "PostgreSQL", "SignalR", "JWT", "Clean Architecture"],
  },
  {
    slug: "teamup",
    title: "TeamUp",
    meta: "Project Management Platform",
    image: "/images/projects/team-up/cover.png",
    imageAlt: "TeamUp dashboard with event and project management views",
    featured: true,
    description:
      "A lightweight SPA for managing teams, projects, evaluations, and public QR voting at tech events.",
    problem:
      "Hackathons and integrator projects needed one place for team setup, rubric evaluations, ranking, and live public voting.",
    solution:
      "Built a Vite SPA with a vanilla JS shell and React + TypeScript islands, backed by Node/Express APIs and Socket.IO realtime flows.",
    results:
      "Centralized event workflows, live ranking updates, and QR voting with anti-fraud checks, GitHub automation, and AI duplicate detection.",
    images: [
      "/images/projects/team-up/detail-1.png",
      "/images/projects/team-up/detail-2.png",
      "/images/projects/team-up/detail-3.png",
    ],
    links: {
      demo: "https://team-up.crudzaso.com",
      repo: "https://github.com/integrador-riwi/front-end",
      backendRepo: "https://github.com/integrador-riwi/back-end",
    },
    role: "Front-end developer / contributor + backend contributor",
    duration: "2 months",
    year: 2026,
    tags: ["JavaScript", "React", "TypeScript", "Socket.IO", "Vite"],
  },
];

export const techStack = [
  { name: ".NET", icon: "dotnet", color: "#512BD4" },
  { name: "C#", icon: "csharp", color: "#239120" },
  { name: "JavaScript", icon: "javascript", color: "#F7DF1E" },
  { name: "TypeScript", icon: "typescript", color: "#3178C6" },
  { name: "SQL", icon: "mysql", color: "#4479A1" },
  { name: "NoSQL", icon: "mongodb", color: "#47A248" },
  { name: "Python", icon: "python", color: "#3776AB" },
  { name: "FastAPI", icon: "fastapi", color: "#009688" },
  { name: "NestJS", icon: "nestjs", color: "#E0234E" },
  { name: "Angular", icon: "angular", color: "#DD0031" },
  { name: "CSS", icon: "css", color: "#264DE4" },
  { name: "SASS", icon: "sass", color: "#CC6699" },
  { name: "DevOps", icon: "azuredevops", color: "#0078D7" },
  { name: "AWS", icon: "amazon", color: "#FF9900" },
  { name: "Azure", icon: "azure", color: "#0089D6" },
];

export interface Experience {
  period: string;
  role: string;
  company: string;
  summary: string;
  tags: string[];
}

export const github = {
  user: "Choklitos21",
  stats: [
    { value: "500+", label: "Contributions" },
    { value: "30+", label: "Repositories" },
  ],
};

export const experience: Experience[] = [
  {
    period: "2026-08 — 2026-09",
    role: "Full-Stack Developer",
    company: "Riwi",
    summary:
      "Built SSO platform unifying auth across Riwi's app ecosystem using FastAPI (Python) and React + Vite",
    tags: ["Python", "FastAPI", "React", "Vite", "TypeScript"],
  },
  {
    period: "2026-07 — 2026-08",
    role: "Frontend Developer",
    company: "Blackbird",
    summary:
      "Developed client dashboard with React + Vite + Tailwind, TypeScript frontend; SQL backend",
    tags: ["React", "Vite", "Tailwind", "TypeScript", "SQL"],
  },
  {
    period: "2026-02 — 2026-03",
    role: "Full-Stack Developer",
    company: "Riwi",
    summary:
      "Built TeamUp — team/project/hackathon management app with vanilla JS, SQL, Supabase",
    tags: ["JavaScript", "SQL", "Supabase"],
  },
];
