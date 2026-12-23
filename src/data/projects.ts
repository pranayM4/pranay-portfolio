export interface ThemePreset {
  id: string;
  label: string;
  value: string;       // RGB triplet for GLSL / CSS
  light: string;       // Light tint RGB triplet
  hex: string;
  lightHex: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  { id: 'white',   label: 'White',   value: '253 255 255', light: '253 255 255', hex: '#FDFFFF', lightHex: '#FDFFFF' },
  { id: 'cyan',    label: 'Cyan',    value: '61 214 245',  light: '157 234 249', hex: '#3DD6F5', lightHex: '#9DEAF9' },
  { id: 'emerald', label: 'Emerald', value: '52 211 153',  light: '152 232 203', hex: '#34D399', lightHex: '#98E8CB' },
  { id: 'amber',   label: 'Amber',   value: '255 176 32',  light: '254 214 142', hex: '#FFB020', lightHex: '#FED68E' },
  { id: 'rose',    label: 'Rose',    value: '251 113 133', light: '252 183 193', hex: '#FB7185', lightHex: '#FCB7C1' },
  { id: 'violet',  label: 'Violet',  value: '167 139 250', light: '210 196 252', hex: '#A78BFA', lightHex: '#D2C4FC' },
];

export type PerfTier = 'high' | 'medium' | 'saver';

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  role: string;
  year: string;
  tagline: string;
  description: string;
  fullStory: string;
  highlights: string[];
  stack: string[];
  metrics: ProjectMetric[];
  liveUrl: string;
  repoUrl?: string;
  repoVisibility: 'Public' | 'Private' | 'Vercel Deploy';
  thumbnail: string;
  visualType: 'image' | 'medinex' | 'console';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'medinex',
    index: '01',
    title: 'MEDINEX',
    category: 'HEALTHCARE SAAS',
    role: 'FULL-STACK & UI ARCHITECTURE',
    year: '2026',
    tagline: 'Multi-tenant cloud Hospital Management System built on official Bihar registry data.',
    description:
      'An evidence-based multi-tenant Hospital Management System built with Next.js 14, TypeScript, and Tailwind CSS — integrating 186 verified private hospitals from the State Health Society Bihar registry with real-time bed inventories.',
    fullStory:
      'Medinex was built to model practical, high-clarity clinical software for Tier-2 and Tier-3 hospitals in India. Instead of placeholder cards, it indexes 186 real government-verified facilities across 19 Bihar districts — exposing live capacities across 2,873 general beds and 1,549 ICU beds, complete with instant multi-tenant hospital switching, emergency call/WhatsApp channels, and structured clinical modules.',
    highlights: [
      '3-tier cascading location filter: State → City/Town → District with live aggregate bed counters',
      'Instant multi-tenant theming and hospital switcher across verified Bihar facilities',
      'Clinical HMS modules: Patient Registry (ABHA-ready), Live Bed Matrix, and Emergency Triage Scoring',
      'Direct incharge medical officer directory with one-click call and WhatsApp inquiry links',
    ],
    stack: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Lucide Icons', 'SHSB Dataset'],
    metrics: [
      { label: 'Verified Hospitals', value: '186' },
      { label: 'Districts Covered', value: '19' },
      { label: 'Total Bed Capacity', value: '4,422' },
      { label: 'ICU Beds Tracked', value: '1,549' },
    ],
    liveUrl: 'https://medinex-silk.vercel.app',
    repoVisibility: 'Private',
    thumbnail: '',
    visualType: 'medinex',
  },
  {
    id: 'medinex-console',
    index: '02',
    title: 'MEDINEX CONSOLE',
    category: 'CLINICAL OPS CONSOLE',
    role: 'FRONTEND & SYSTEMS DESIGN',
    year: '2026',
    tagline: 'High-density command center for hospital operations, ABDM, labs, and AI copilots.',
    description:
      'A dedicated clinical command console crafted with React 19, Vite 6, Tailwind v4, Motion, and Recharts. Unifies AI Copilot workflows, ABDM compliance views, lab queues, telemedicine, WhatsApp ops, and live Bihar hospital telemetry.',
    fullStory:
      'Designed as the operational cockpit paired with the Medinex platform, Medinex Console prioritizes keyboard velocity and clean information density. Built on a fast Vite + React 19 architecture with Recharts analytics and smooth Motion transitions, it organizes complex multi-department clinical workflows inside a single navigable command shell.',
    highlights: [
      'Keyboard-first Command Palette for instant navigation across clinical departments',
      'Dedicated workspaces for AI Copilot, ABDM, Laboratory, Ops Monitor, Patients & Providers',
      'Telemedicine and WhatsApp communication modules alongside Bihar Hospitals directory',
      'Data visualization layer built with Recharts and subtle state transitions via Motion',
    ],
    stack: ['React 19', 'Vite 6', 'TypeScript', 'Tailwind CSS v4', 'Motion', 'Recharts', 'Phosphor Icons'],
    metrics: [
      { label: 'Clinical Modules', value: '12+' },
      { label: 'UI Runtime', value: 'Vite 6' },
      { label: 'Chart Engine', value: 'Recharts' },
      { label: 'Command Nav', value: 'Enabled' },
    ],
    liveUrl: 'https://medinex-console.vercel.app',
    repoVisibility: 'Vercel Deploy',
    thumbnail: '',
    visualType: 'console',
  },
  {
    id: 'ccd-atlas',
    index: '03',
    title: 'CCD 3D ATLAS',
    category: '3D WEB EXPERIENCE',
    role: 'CREATIVE DEV & 3D ENGINEERING',
    year: '2026',
    tagline: 'Scroll-driven 3D coffee experience & interactive All-India relief map of 428 outlets.',
    description:
      'An unofficial Café Coffee Day concept redesign powered by Next.js 15, React 19, Three.js / React Three Fiber, and GSAP ScrollTrigger — paired with a conformal Mercator 3D India café atlas covering 428 cleaned outlets.',
    fullStory:
      'CCD 3D Atlas merges WebGL storytelling with rigorous data engineering. The landing page choreographs roasted coffee beans, espresso stream dynamics, and a sculpted cup along scroll progress, while the atlas page maps 428 deduplicated Café Coffee Day and The Square outlets across 27 Indian States & Union Territories with automatic 2D SVG and reduced-motion fallbacks.',
    highlights: [
      'Three.js / React Three Fiber hero orchestrated with GSAP ScrollTrigger',
      '3D Mercator India relief map covering 36 States/UTs with automatic 2D SVG fallback',
      'Validated dataset of 428 cleaned outlets with live Asia/Kolkata open/closed status',
      'Debounced search, dependent State/City comboboxes, Zod validation & demo table passes',
    ],
    stack: ['Next.js 15', 'React 19', 'Three.js', 'React Three Fiber', 'GSAP', 'Framer Motion', 'Zod', 'Tailwind v4'],
    metrics: [
      { label: 'Cleaned Outlets', value: '428' },
      { label: 'States & UTs', value: '27' },
      { label: '3D Engine', value: 'R3F / WebGL' },
      { label: 'Fallback', value: '2D SVG' },
    ],
    liveUrl: 'https://ccd-ebon.vercel.app',
    repoVisibility: 'Private',
    thumbnail: '/images/ccd-atlas.jpg',
    visualType: 'image',
  },
  {
    id: 'crave-store',
    index: '04',
    title: 'CRAVE FOOD STORE',
    category: 'E-COMMERCE STOREFRONT',
    role: 'DESIGN & DEVELOPMENT',
    year: '2026',
    tagline: 'Multi-page modern food storefront with dynamic cart, offers, and checkout flow.',
    description:
      'A sleek, fast-loading food e-commerce web application built with vanilla HTML, CSS, and JavaScript. Features bold editorial typography, dynamic menu browsing, promotional drops, live cart state, checkout, and order confirmation.',
    fullStory:
      'Crave Food Store focuses on speed, expressive visual rhythm, and clean client-side e-commerce fundamentals without framework overhead. Every step of the ordering journey — from ambient landing drops and filterable menu categories to persistent cart calculations, promo offers, checkout validation, and order confirmation — is hand-crafted across focused modular scripts.',
    highlights: [
      'Complete multi-page journey: Home, Menu, Offers, About, Checkout & Confirmation',
      'Client-side cart state management with instant subtotal and delivery calculations',
      'Expressive pairing of Syne & Plus Jakarta Sans with ambient lighting effects',
      'Zero-build static architecture deployed directly on Vercel for instant load times',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Lucide Icons', 'Vercel'],
    metrics: [
      { label: 'Pages Shipped', value: '06' },
      { label: 'Cart State', value: 'Live' },
      { label: 'Bundle Weight', value: 'Zero-FW' },
      { label: 'Repo Status', value: 'Public' },
    ],
    liveUrl: 'https://crave-food-store.vercel.app',
    repoUrl: 'https://github.com/pranayM4/CRAVE-FOOD-STORE',
    repoVisibility: 'Public',
    thumbnail: '/images/crave-store.jpg',
    visualType: 'image',
  },
];

export const TOOLKIT_SECTORS = [
  {
    code: 'SECTOR_01',
    title: 'FRONTEND & 3D',
    items: ['React 19', 'Next.js 14 / 15', 'TypeScript', 'Three.js', 'React Three Fiber', 'GLSL Shaders'],
  },
  {
    code: 'SECTOR_02',
    title: 'MOTION & VISUALIZATION',
    items: ['GSAP ScrollTrigger', 'Motion / Framer', 'WebGL Canvas', 'Recharts', 'Tailwind CSS v4', 'SVG Fallbacks'],
  },
  {
    code: 'SECTOR_03',
    title: 'CORE & TOOLING',
    items: ['HTML5 / CSS3', 'JavaScript (ES2024)', 'Vite 6', 'Zod', 'Git & GitHub', 'Vercel Deploy'],
  },
  {
    code: 'SECTOR_04',
    title: 'PRODUCT FOCUS',
    items: ['3D Web Experiences', 'Healthcare SaaS', 'Interactive Maps', 'E-Commerce Flows', 'UI Systems', 'Performance'],
  },
];

export const PRINCIPLES = [
  {
    num: '01',
    title: 'Ship real products',
    body: 'Every project here is live in production on Vercel — built end to end, verified, and meant to be clicked through.',
  },
  {
    num: '02',
    title: 'Depth without lag',
    body: 'WebGL shaders, particle fields, and motion only earn their place if frame times stay smooth and fallbacks remain clean.',
  },
  {
    num: '03',
    title: 'Data before chrome',
    body: 'From 186 verified Bihar hospitals to 428 mapped cafés, real datasets make interfaces feel grounded and purposeful.',
  },
  {
    num: '04',
    title: 'Learn by building',
    body: 'First-year CS student turning curiosity across 3D graphics, full-stack systems, and AI tooling into tangible software.',
  },
];

export const PROFILE = {
  name: 'Pranay Ranjan',
  shortName: 'Pranay.',
  handle: '@pranayM4',
  email: 'pranayranjan145@gmail.com',
  github: 'https://github.com/pranayM4',
  linkedin: 'https://www.linkedin.com/in/dev-pranay132807',
  location: 'Bengaluru, IN',
  cityLabel: 'Bengaluru',
  school: 'Newton School of Technology',
  role: 'CS Student & Creative Dev',
};
