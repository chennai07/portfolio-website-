export const PERSONAL_INFO = {
  name: 'Venkatesan C',
  monogram: 'VC',
  title: 'Development',
  subtitle: 'Full-Stack & Creative Frontend Engineer',
  location: 'Chennai, India',
  availability: 'Available for select projects & full-time roles',
  email: 'venkatesanchandran132@gmail.com',
  phone: '+91 99405 94742',
  resumeUrl: '/Venkatesan_C_Resume.pdf',
  profileImage: '/images/profile-portrait.png',
  heroIntro:
    'I architect and build resilient full-stack web applications, interactive 3D commerce experiences, and precision-crafted interfaces where engineering rigor meets expressive visual design.',
  about: {
    headline: 'Bridging systems architecture with expressive, human-centered digital craft.',
    paragraphs: [
      'I am a software developer passionate about crafting fast, accessible, and visually unforgettable products for the modern web. Over the past several years, my journey has spanned building scalable React & Node.js applications, designing modular component libraries, and bringing spatial 3D experiences to e-commerce.',
      'I obsess over the subtle details that elevate software from merely functional to memorable — crisp typographic hierarchy, sub-100ms UI responsiveness, purposeful motion choreography, and clean backend APIs built to scale effortlessly.',
    ],
    highlights: [
      { label: 'Years Building', value: '4+' },
      { label: 'Shipped Products', value: '24+' },
      { label: 'Performance Focus', value: '99 Lighthouse' },
      { label: 'UI Components', value: '180+' },
    ],
    strengths: [
      {
        title: 'Product-Minded Engineering',
        description:
          'Translating ambiguous user problems into clean, maintainable React architectures and dependable APIs.',
      },
      {
        title: 'Motion & Micro-Interactions',
        description:
          'Using Framer Motion and GPU-composited transitions to guide attention without sacrificing performance.',
      },
      {
        title: 'Design System Architecture',
        description:
          'Creating accessible, token-driven component libraries with strict visual consistency and WCAG compliance.',
      },
      {
        title: 'End-to-End Ownership',
        description:
          'Comfortable moving from Figma wireframes and database schemas to CI/CD deployment and telemetry.',
      },
    ],
  },
  socials: [
    {
      name: 'GitHub',
      handle: '@chennai07',
      url: 'https://github.com/chennai07',
      icon: 'github',
    },
    {
      name: 'LinkedIn',
      handle: 'in/venkatesan-chandran',
      url: 'https://www.linkedin.com/in/venkatesan-chandran-8571ab24a/',
      icon: 'linkedin',
    },
    {
      name: 'Dribbble',
      handle: '@venkat07',
      url: 'https://dribbble.com/venkat07',
      icon: 'dribbble',
    },
  ],
};

export const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export const SKILL_CATEGORIES = [
  {
    id: 'frontend',
    category: 'Frontend Development',
    accent: 'from-blue-500 to-cyan-400',
    description: 'Crafting fluid, responsive, and high-frame-rate user interfaces.',
    items: [
      { name: 'React.js', level: 'Expert', proficiency: 96 },
      { name: 'Next.js', level: 'Advanced', proficiency: 90 },
      { name: 'Tailwind CSS', level: 'Expert', proficiency: 95 },
      { name: 'Framer Motion', level: 'Advanced', proficiency: 92 },
      { name: 'Three.js / R3F', level: 'Intermediate', proficiency: 82 },
      { name: 'Vite', level: 'Expert', proficiency: 93 },
    ],
  },
  {
    id: 'backend',
    category: 'Backend Development',
    accent: 'from-violet-500 to-purple-400',
    description: 'Designing resilient server architectures, APIs, and real-time services.',
    items: [
      { name: 'Node.js', level: 'Advanced', proficiency: 90 },
      { name: 'Express.js', level: 'Advanced', proficiency: 89 },
      { name: 'REST & GraphQL', level: 'Advanced', proficiency: 88 },
      { name: 'FastAPI', level: 'Intermediate', proficiency: 80 },
      { name: 'WebSockets', level: 'Advanced', proficiency: 85 },
      { name: 'JWT / OAuth 2.0', level: 'Advanced', proficiency: 87 },
    ],
  },
  {
    id: 'mobile',
    category: 'Mobile Development',
    accent: 'from-cyan-500 to-blue-500',
    description: 'Cross-platform iOS & Android apps, native performance tuning, and bug fixing.',
    items: [
      { name: 'Mobile Application Development', level: 'Expert', proficiency: 92 },
      { name: 'React Native', level: 'Advanced', proficiency: 90 },
      { name: 'Flutter', level: 'Advanced', proficiency: 88 },
      { name: 'Expo & Native APIs', level: 'Advanced', proficiency: 87 },
      { name: 'Mobile Bug Fixing & QA', level: 'Expert', proficiency: 94 },
      { name: 'iOS & Android Deployment', level: 'Advanced', proficiency: 86 },
    ],
  },
  {
    id: 'languages',
    category: 'Programming Languages',
    accent: 'from-sky-500 to-indigo-500',
    description: 'Strongly typed and expressive languages across web, mobile, and systems.',
    items: [
      { name: 'JavaScript (ES2024)', level: 'Expert', proficiency: 96 },
      { name: 'TypeScript', level: 'Advanced', proficiency: 91 },
      { name: 'Dart', level: 'Advanced', proficiency: 87 },
      { name: 'Python', level: 'Advanced', proficiency: 86 },
      { name: 'HTML5 / Semantic', level: 'Expert', proficiency: 97 },
      { name: 'SQL', level: 'Advanced', proficiency: 85 },
    ],
  },
  {
    id: 'database',
    category: 'Database',
    accent: 'from-emerald-500 to-teal-400',
    description: 'Structured relational modeling, caching layers, and document stores.',
    items: [
      { name: 'PostgreSQL', level: 'Advanced', proficiency: 88 },
      { name: 'MongoDB', level: 'Advanced', proficiency: 87 },
      { name: 'Redis', level: 'Intermediate', proficiency: 80 },
      { name: 'Prisma ORM', level: 'Advanced', proficiency: 86 },
      { name: 'Supabase', level: 'Advanced', proficiency: 85 },
      { name: 'Firebase', level: 'Intermediate', proficiency: 82 },
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Technologies',
    accent: 'from-amber-500 to-orange-400',
    description: 'Modern DevOps, debugging, root-cause bug fixing, and QA automation.',
    items: [
      { name: 'Git & GitHub', level: 'Expert', proficiency: 94 },
      { name: 'Debugging & Bug Fixing', level: 'Expert', proficiency: 95 },
      { name: 'Docker', level: 'Intermediate', proficiency: 81 },
      { name: 'AWS & Vercel', level: 'Advanced', proficiency: 86 },
      { name: 'GitHub Actions CI/CD', level: 'Advanced', proficiency: 84 },
      { name: 'Playwright & Jest', level: 'Advanced', proficiency: 85 },
    ],
  },
  {
    id: 'uiux',
    category: 'UI/UX Design',
    accent: 'from-pink-500 to-violet-500',
    description: 'Human-centered workflows, wireframing, tokens, and visual polish.',
    items: [
      { name: 'Figma', level: 'Advanced', proficiency: 91 },
      { name: 'Design Systems', level: 'Advanced', proficiency: 90 },
      { name: 'Interactive Prototyping', level: 'Advanced', proficiency: 88 },
      { name: 'Typography & Grid', level: 'Expert', proficiency: 93 },
      { name: 'WCAG Accessibility', level: 'Advanced', proficiency: 89 },
      { name: 'User Research', level: 'Intermediate', proficiency: 80 },
    ],
  },
];

export const PROJECTS = [
  {
    slug: 'veloce-3d-commerce',
    name: 'Veloce 3D — Spatial E-Commerce Studio',
    category: '3D Web & Full-Stack',
    featured: true,
    year: '2026',
    thumbnail: '/images/project-spatial-commerce.jpg',
    shortDescription:
      'Interactive 3D product configurator and headless storefront enabling real-time material swaps, studio lighting presets, and sub-second cart checkout.',
    fullDescription:
      'Veloce 3D reimagines flagship hardware e-commerce by replacing static product carousels with an interactive real-time configurator. Engineered with React, Three.js, and a headless Node/Stripe checkout API, the storefront streams compressed Draco GLB assets with progressive LOD loading so mobile users enjoy 60fps interaction.',
    technologies: ['React', 'Three.js', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'PostgreSQL'],
    metrics: [
      { label: 'Conversion Lift', value: '+38%' },
      { label: 'Frame Rate', value: '60 FPS' },
      { label: 'Asset Load', value: '0.9s' },
    ],
    highlights: [
      'Built custom shader presets for anodized aluminum, matte carbon, and brushed titanium finishes.',
      'Implemented URL-synchronized camera angles and variant states for shareable configurations.',
      'Reduced initial 3D bundle weight by 64% using Draco geometry compression and lazy chunking.',
    ],
    liveUrl: '/demos/veloce-3d',
    githubUrl: 'https://github.com/venkatesan-c/veloce-3d-commerce',
  },
  {
    slug: 'nexuspulse-fintech-analytics',
    name: 'NexusPulse — FinTech Telemetry Platform',
    category: 'SaaS & Data Visualization',
    featured: true,
    year: '2025',
    thumbnail: '/images/project-nexus-analytics.jpg',
    shortDescription:
      'Real-time financial telemetry & cloud spend intelligence dashboard processing 50k+ streaming events per minute with instant anomaly alerts.',
    fullDescription:
      'NexusPulse empowers engineering and finance leads to track unit economics, API latency, and multi-cloud burn rate from a unified command center. Features keyboard-first command palettes, virtualized tables, and WebSocket-driven spline charts.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'WebSockets', 'Express', 'Redis'],
    metrics: [
      { label: 'Event Throughput', value: '50k/min' },
      { label: 'UI Latency', value: '<16ms' },
      { label: 'Active Teams', value: '120+' },
    ],
    highlights: [
      'Engineered windowed time-series aggregation over WebSockets with zero main-thread jank.',
      'Designed dark/light token-based theme system with accessible high-contrast chart palettes.',
      'Added Cmd+K global command navigation and saved filter views persisted in PostgreSQL.',
    ],
    liveUrl: '/demos/nexuspulse',
    githubUrl: 'https://github.com/venkatesan-c/nexuspulse-analytics',
  },
  {
    slug: 'aether-design-system',
    name: 'Aether UI — Motion-First Design System',
    category: 'UI/UX & Open Source',
    featured: true,
    year: '2025',
    thumbnail: '/images/project-aether-design.jpg',
    shortDescription:
      'Accessible React & Framer Motion component kit featuring 45+ composable primitives, live token playground, and zero-runtime CSS variables.',
    fullDescription:
      'Aether UI bridges Figma design tokens and production React code. Every primitive ships with full keyboard navigation, ARIA compliance, spring physics presets, and an interactive documentation studio.',
    technologies: ['React', 'Framer Motion', 'Tailwind CSS', 'Figma Tokens', 'Vite', 'Playwright'],
    metrics: [
      { label: 'Components', value: '45+' },
      { label: 'A11y Score', value: '100%' },
      { label: 'Bundle Size', value: '14 kB' },
    ],
    highlights: [
      'Automated Figma-to-CSS variable pipeline syncing typography, radii, and elevation scales.',
      'Verified focus traps, screen-reader announcements, and reduced-motion fallbacks across browsers.',
      'Built an interactive split-pane live code & preview playground for rapid prototyping.',
    ],
    liveUrl: '/demos/aether-ui',
    githubUrl: 'https://github.com/venkatesan-c/aether-design-system',
  },
  {
    slug: 'kinetix-architecture-canvas',
    name: 'Kinetix Flow — Multiplayer System Canvas',
    category: 'Full-Stack & Collaboration',
    featured: false,
    year: '2024',
    thumbnail: '/images/project-pulse-collab.jpg',
    shortDescription:
      'Collaborative cloud architecture diagramming workspace with live multiplayer cursors, auto-layout graphs, and Terraform code export.',
    fullDescription:
      'Kinetix Flow enables distributed engineering teams to sketch microservice topologies together in real time. Powered by CRDT conflict-free state sync, an infinite pan/zoom SVG canvas, and deterministic export pipelines.',
    technologies: ['React', 'Node.js', 'WebSockets', 'MongoDB', 'Tailwind CSS', 'Docker'],
    metrics: [
      { label: 'Sync Latency', value: '28ms' },
      { label: 'Canvas Nodes', value: '2,000+' },
      { label: 'Uptime', value: '99.95%' },
    ],
    highlights: [
      'Implemented smooth 60fps infinite canvas zooming, magnetic snapping, and bezier edge routing.',
      'Added live presence cursors, selection rings, and instant undo/redo history stacks.',
      'Built one-click export to clean SVG, PNG, and infrastructure starter templates.',
    ],
    liveUrl: '/demos/kinetix-flow',
    githubUrl: 'https://github.com/venkatesan-c/kinetix-flow',
  },
];

export const EXPERIENCE = [
  {
    id: 'exp-1',
    role: 'Senior Frontend & Creative Developer',
    company: 'PrismScale Digital Labs',
    location: 'Chennai (Hybrid)',
    duration: 'Mar 2024 — Present',
    type: 'Full-Time',
    summary:
      'Leading frontend architecture and interactive 3D e-commerce initiatives for high-growth D2C and SaaS brands.',
    achievements: [
      'Architected a modular React + Tailwind design system adopted across 6 client storefronts, cutting UI delivery time by 42%.',
      'Built an interactive WebGL/3D product customizer that lifted average session engagement by 2.4x and improved checkout conversion by 31%.',
      'Improved Core Web Vitals (LCP < 1.3s, CLS < 0.02) via code-splitting, route prefetching, and image pipeline automation.',
      'Mentored 4 junior frontend engineers through structured code reviews and accessibility audits.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js', 'Node.js'],
  },
  {
    id: 'exp-2',
    role: 'Full-Stack Software Engineer',
    company: 'Veridian Cloud Systems',
    location: 'Chennai, India',
    duration: 'Jul 2022 — Feb 2024',
    type: 'Full-Time',
    summary:
      'Developed customer-facing analytics dashboards, REST/GraphQL APIs, and automated CI/CD workflows.',
    achievements: [
      'Engineered real-time telemetry dashboards in React and WebSockets handling 35k+ concurrent metric updates.',
      'Designed PostgreSQL schemas and Redis caching layers that reduced p95 API latency from 480ms to 85ms.',
      'Integrated OAuth 2.0 + RBAC access controls across multi-tenant enterprise workspaces.',
      'Reduced production regression incidents by 55% by introducing Playwright end-to-end test suites.',
    ],
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    id: 'exp-3',
    role: 'UI/UX & Frontend Engineering Intern',
    company: 'CraftLoop Studio',
    location: 'Remote',
    duration: 'Jan 2022 — Jun 2022',
    type: 'Internship',
    summary:
      'Collaborated closely with product designers to translate Figma prototypes into responsive, animated React interfaces.',
    achievements: [
      'Shipped 18+ responsive marketing and SaaS onboarding flows with pixel-accurate Figma parity.',
      'Created reusable micro-interaction patterns with Framer Motion and CSS keyframe choreography.',
      'Conducted cross-browser QA and mobile viewport optimization across iOS and Android.',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Figma', 'Git'],
  },
];

export const EDUCATION = [
  {
    id: 'edu-1',
    degree: 'B.E. in Computer Science & Engineering',
    institution: 'Anna University — College of Engineering',
    duration: '2018 — 2022',
    grade: 'First Class with Distinction (8.9 CGPA)',
    highlights: [
      'Specialized in Distributed Systems, Human-Computer Interaction, and Web Architecture.',
      'Led the campus Web & Design Club, organizing annual UI/UX and full-stack hackathons.',
    ],
  },
  {
    id: 'edu-2',
    degree: 'Higher Secondary (Computer Science & Mathematics)',
    institution: 'National Public Senior Secondary School',
    duration: '2016 — 2018',
    grade: '94.6% Aggregate',
    highlights: [
      'Top 2% cohort merit award in Computer Science & Algorithmic Problem Solving.',
    ],
  },
];

export const CERTIFICATIONS = [
  {
    id: 'cert-1',
    title: 'Meta Front-End & React Specialization',
    issuer: 'Coursera / Meta',
    year: '2024',
    credentialId: 'META-FE-94821',
  },
  {
    id: 'cert-2',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2024',
    credentialId: 'AWS-CCP-30291',
  },
  {
    id: 'cert-3',
    title: 'Google UX Design Professional Certificate',
    issuer: 'Google',
    year: '2023',
    credentialId: 'GUX-77410',
  },
  {
    id: 'cert-4',
    title: 'Three.js Journey & WebGL Shaders',
    issuer: 'Bruno Simon Academy',
    year: '2025',
    credentialId: 'TJS-2025-VC',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'ach-1',
    title: '1st Place — National Spatial Commerce Hackathon',
    year: '2025',
    description:
      'Built an interactive browser-based 3D storefront prototype in 36 hours, recognized for performance and UX craft.',
  },
  {
    id: 'ach-2',
    title: 'Awwwards / Design Showcase Nominee',
    year: '2025',
    description:
      'Recognized for typographic clarity, dark-mode surface layering, and smooth motion choreography on client showcase.',
  },
  {
    id: 'ach-3',
    title: 'Open Source Contributor — React Ecosystem',
    year: '2023 — Present',
    description:
      'Authored accessibility fixes, motion utilities, and documentation improvements across popular community UI packages.',
  },
];
