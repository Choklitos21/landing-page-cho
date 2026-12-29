import type { ImageMetadata } from "astro";
import baltoLogo from "../assets/projects/balto/Balto.png";
import baltoCover from "../assets/projects/balto/cover.jpeg";
import baltoDetail1 from "../assets/projects/balto/detail-1.jpeg";
import baltoDetail2 from "../assets/projects/balto/detail-2.jpeg";
import baltoDetail3 from "../assets/projects/balto/detail-3.jpeg";
import baltoDetail4 from "../assets/projects/balto/detail-4.jpeg";
import teamUpCover from "../assets/projects/team-up/cover.png";
import teamUpDetail1 from "../assets/projects/team-up/detail-1.png";
import teamUpDetail2 from "../assets/projects/team-up/detail-2.png";
import teamUpDetail3 from "../assets/projects/team-up/detail-3.png";

/** Imported raster image, or the path of an SVG in public/. */
export type ProjectImageSource = ImageMetadata | string;

export const site = {
  name: "Diego Morales",
  role: "Software Developer",
  logo: "DIEGO MORALES",
  email: "diego.mm09@hotmail.com",
};

export const about = {
  heading: "Hi, I'm Diego",
  paragraphs: [
    "I'm a full-stack developer based in Colombia. I build web platforms that turn complicated processes into tools people find easy to use.",
    "I work on the whole product: designing REST APIs and business logic, building the interface, and setting up deployments and continuous integration. I care about clean architecture and performance, so what works today can keep growing tomorrow.",
    "At Riwi I worked on Órbita, the single sign-on platform that connects its apps, and on TeamUp, which helps teams organize hackathons and projects. I love programming as much as I love cats, which you may have guessed from Balto, a pet-care app I helped design and build.",
    "I'm open to professional and freelance opportunities, especially in SaaS, artificial intelligence, logistics and event management.",
  ],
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
  image?: ProjectImageSource;
  imageAlt?: string;
  tags?: string[];
  featured: boolean;
  description?: string;
  problem?: string;
  solution?: string;
  results?: string;
  images?: ImageMetadata[];
  /** Phone screenshots shown side by side on the projects page. */
  previews?: ImageMetadata[];
  /** Background behind the preview on the projects page. */
  stageColor?: string;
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
    stageColor: "#10261d",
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
    role: "Full-stack developer, working on frontend and backend",
    year: 2026,
    tags: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Authlib", "JWT"],
  },
  {
    slug: "balto",
    title: "Balto",
    stageColor: "#0b3a52",
    previews: [baltoCover, baltoDetail4, baltoDetail3],
    meta: "Pet-Care Platform",
    image: baltoLogo,
    imageAlt: "Balto app cover with pet-care interface",
    featured: true,
    galleryLayout: "mobile",
    heroMediaMaxWidth: "16rem",
    heroMediaAspectRatio: "1 / 1",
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
      baltoCover,
      baltoDetail1,
      baltoDetail2,
      baltoDetail3,
      baltoDetail4,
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
    stageColor: "#2a2360",
    meta: "Project Management Platform",
    image: teamUpCover,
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
      teamUpDetail1,
      teamUpDetail2,
      teamUpDetail3,
    ],
    links: {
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
  { name: ".NET", icon: "dotnet" },
  { name: "C#", icon: "csharp" },
  { name: "JavaScript", icon: "javascript" },
  { name: "TypeScript", icon: "typescript" },
  { name: "SQL", icon: "mysql" },
  { name: "NoSQL", icon: "mongodb" },
  { name: "Python", icon: "python" },
  { name: "FastAPI", icon: "fastapi" },
  { name: "NestJS", icon: "nestjs" },
  { name: "Angular", icon: "angular" },
  { name: "CSS", icon: "css" },
  { name: "SASS", icon: "sass" },
  { name: "DevOps", icon: "azuredevops" },
  { name: "AWS", icon: "aws" },
  { name: "Azure", icon: "azure" },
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
    { value: "80+", label: "Public repositories" },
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
