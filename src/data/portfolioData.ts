export type ProjectCategory =
  | 'All'
  | 'Full-Stack Platforms'
  | 'Interactive & 3D'
  | 'Brand & UI';

export interface ProjectCaseStudy {
  problem: string;
  architecture: string[];
  outcome: string;
  deliverables: string[];
  timeline: string;
  clientRegion: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  categoryLabel: string;
  summary: string;
  stack: string[];
  liveUrl?: string;
  liveLabel?: string;
  featured?: boolean;
  previewType: 'laycon' | 'sunken-ruins' | 'brand-systems';
  caseStudy: ProjectCaseStudy;
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  turnaround: string;
}

export interface DeliveryStep {
  step: string;
  title: string;
  description: string;
}

export const STUDIO_EMAIL = 'Opssyweb@gmail.com';
export const STUDIO_PHONE = '+234 813 949 6263';
export const STUDIO_PHONE_RAW = '2348139496263';
export const FOUNDER_PORTRAIT_URL =
  '/assets/aistudio/file_0000000010e48246b5bacd3ec81219f9_94f0d09b.png';
export const STUDIO_LOGO_ARTWORK_URL =
  '/assets/aistudio/Gemini_Generated_Image_cbfwtucbfwtucbfw_70c862c7.jpeg';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack Platforms',
  'Interactive & 3D',
  'Brand & UI',
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'laycon-luxury-drive',
    title: 'LAYCON LUXURY-DRIVE',
    subtitle: 'Executive Fleet Booking & Dispatch Platform',
    category: 'Full-Stack Platforms',
    categoryLabel: 'Full-Stack Web Platform · Booking & Fleet System',
    summary:
      'VIP car rental and charter platform built for Lagos transit, airport transfers, and regional trips. Engineered with a streamlined customer reservation flow, multi-currency Naira/USD pricing, customer booking history, and a protected back-office fleet and WhatsApp dispatch console.',
    stack: [
      'React',
      'TypeScript',
      'Supabase',
      'PostgreSQL',
      'Tailwind CSS',
      'Netlify',
    ],
    liveUrl: 'https://laycondrive.netlify.app/',
    liveLabel: 'View Live Build',
    featured: true,
    previewType: 'laycon',
    caseStudy: {
      problem:
        'Executive car charter bookings in Lagos relied on fragmented WhatsApp chats, manual spreadsheet quotes, and unclear currency conversions for diaspora and corporate travelers.',
      architecture: [
        'Relational PostgreSQL schema in Supabase tracking fleet availability, route tiers, and customer reservation logs with Row-Level Security.',
        'Real-time Naira (NGN) and USD currency calculation across airport transfers, daily charters, and inter-state corridors.',
        'Protected operator console generating formatted WhatsApp dispatch briefs and instant booking reference numbers.',
      ],
      outcome:
        'Replaced multi-message back-and-forth with a self-serve reservation flow under 60 seconds, giving dispatch operators structured trip manifests ready for chauffeur assignment.',
      deliverables: [
        'Customer Booking Engine',
        'Multi-Currency Pricing Logic',
        'Protected Fleet & Dispatch Console',
        'Mobile-First UI & Brand Direction',
      ],
      timeline: '4 Weeks · Production Launch',
      clientRegion: 'Lagos, Nigeria & Diaspora Travelers',
    },
  },
  {
    id: 'sunken-ruins-3d',
    title: 'SUNKEN RUINS — 3D Endless Runner Web & Offline App',
    subtitle: 'Browser 3D Game & Installable PWA',
    category: 'Interactive & 3D',
    categoryLabel: 'Interactive & 3D · Browser Game & Offline PWA',
    summary:
      'Browser-based 3D temple runner game engineered with custom procedural obstacles, collectible power-ups, and offline mobile installation.',
    stack: ['Three.js', 'WebGL', 'JavaScript', 'PWA'],
    previewType: 'sunken-ruins',
    caseStudy: {
      problem:
        'Mobile web gamers on variable network connections often lose sessions mid-play or struggle with bloated downloads before reaching gameplay.',
      architecture: [
        'Lightweight Three.js WebGL render loop with object pooling for procedural stone ruins, traps, and dynamic corridor segments.',
        'Service Worker asset caching and Web App Manifest allowing home-screen installation and full offline replayability.',
        'Responsive touch-swipe and keyboard lane controls tuned for 60fps mobile and desktop frame pacing.',
      ],
      outcome:
        'Delivered instant browser launch with zero app-store friction and reliable offline play once cached on Android and iOS devices.',
      deliverables: [
        'Three.js Scene & Procedural Obstacles',
        'Power-Up & Score Persistence System',
        'Offline Service Worker & PWA Packaging',
      ],
      timeline: '3 Weeks · Interactive Build',
      clientRegion: 'Cross-Platform Web & Mobile',
    },
  },
  {
    id: 'brand-identity-ui-systems',
    title: 'Brand Identity & UI Systems',
    subtitle: 'Visual Identities, Credentials & Auth Flows',
    category: 'Brand & UI',
    categoryLabel: 'Brand & UI · Visual Identity & Design Systems',
    summary:
      'Custom logos, driver credentials, promotional campaigns, and responsive mobile authentication UI flows crafted for growing brands.',
    stack: ['Visual Identity', 'Marketing Collateral', 'Design Systems'],
    previewType: 'brand-systems',
    caseStudy: {
      problem:
        'Growing service businesses often launch with mismatched templates, generic stock icons, and inconsistent print-to-web brand touchpoints.',
      architecture: [
        'Vector-first geometric logo construction paired with strict dark and light surface contrast tokens.',
        'Print-ready operational assets including executive driver ID badges, fleet livery cards, and launch campaign graphics.',
        'Reusable responsive UI component kits covering sign-in, OTP verification, and onboarding flows.',
      ],
      outcome:
        'Unified visual trust across digital storefronts, customer touchpoints, and physical field credentials without hiring separate design and engineering teams.',
      deliverables: [
        'Logo Marks & Typography Rules',
        'Driver Credentials & Campaign Collateral',
        'Responsive Mobile Auth UI Screens',
      ],
      timeline: '2–3 Weeks · Identity & System',
      clientRegion: 'Lagos & Remote Founders',
    },
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'full-stack-engineering',
    index: '01',
    title: 'Full-Stack Web & App Engineering',
    summary:
      'Custom booking engines, e-commerce platforms, real-time databases, authentication, and admin dashboards.',
    deliverables: [
      'React, Next.js & TypeScript web applications',
      'PostgreSQL & Supabase schema design with RLS',
      'Role-based operator & admin consoles',
      'Multi-currency checkout & WhatsApp workflow hooks',
    ],
    idealFor: 'Service platforms, mobility fleets, marketplaces, and SaaS founders',
    turnaround: '3–6 Weeks',
  },
  {
    id: 'brand-identity-design',
    index: '02',
    title: 'Brand Identity & Graphic Design',
    summary:
      'Logos, promotional assets, custom UI design systems, and cohesive visual direction free of cookie-cutter templates.',
    deliverables: [
      'Bespoke geometric logo marks & brand guidelines',
      'UI/UX component systems & interactive prototypes',
      'Launch campaign graphics & digital flyers',
      'Field credentials, ID cards & branded collateral',
    ],
    idealFor: 'New ventures, rebrands, and digital products seeking visual authority',
    turnaround: '1–3 Weeks',
  },
  {
    id: 'interactive-offline-web',
    index: '03',
    title: 'Interactive & Offline Mobile Web',
    summary:
      '3D browser experiences, high-speed PWAs, and mobile-first interfaces built for real-world network conditions.',
    deliverables: [
      'Three.js & WebGL interactive scenes and showcases',
      'Installable PWAs with offline Service Worker caching',
      'Low-bandwidth asset optimization & fast initial load',
      'Touch-native mobile interactions & motion physics',
    ],
    idealFor: 'Interactive product launches, browser games, and mobile-first audiences',
    turnaround: '2–4 Weeks',
  },
];

export const DELIVERY_STEPS: DeliveryStep[] = [
  {
    step: '01',
    title: 'Discovery & Visual Direction',
    description:
      'Scope the core business workflow, user journey, and bespoke visual language before writing a line of production code.',
  },
  {
    step: '02',
    title: 'Rapid Full-Stack Build',
    description:
      'Design and engineer frontend interfaces, database schemas, auth, and motion systems in tight weekly milestones.',
  },
  {
    step: '03',
    title: 'Launch, Domain & Handover',
    description:
      'Deploy to production with custom domains, SSL, performance audits, and clear documentation for your team.',
  },
];

export const STUDIO_HIGHLIGHTS = [
  {
    label: 'Architecture',
    value: 'Full-Stack Web Apps',
  },
  {
    label: 'Craft',
    value: 'Custom UI/UX & Brand Systems',
  },
  {
    label: 'Execution',
    value: 'Fast Turnaround',
  },
];
