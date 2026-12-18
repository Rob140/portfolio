export const DEVELOPER_PROFILE = {
  name: 'Haileab Habte',
  role: 'Frontend Developer · React & Next.js',
  location: 'Open to Remote & On-Site Roles',
  email: 'fiseha.haileab@gmail.com',
  githubUrl: 'https://github.com/Rob140',
  vercelUrl: 'https://vercel.com/haileab27',
  headline:
    'Frontend developer building fast, responsive web applications with React and Next.js.',
  bio: 'I taught myself frontend development by building complete applications from scratch, debugging real edge cases, and shipping them to production. My recent work includes a real-time crypto market tracker and a multi-department online store.',
  quickFacts: [
    { label: 'Live apps', value: '2' },
    { label: 'Core stack', value: 'Next.js' },
    { label: 'Deployment', value: 'Vercel' },
    { label: 'Workflow', value: 'Git' },
  ],
  skills: [
    {
      group: 'Core Web',
      items: [
        'Semantic HTML5 & Accessible Markup',
        'Modern CSS (Grid, Flexbox, Light/Dark Themes)',
        'JavaScript (ES2023+, Async/Await, Array Methods)',
        'Responsive Mobile-First Layouts',
        'Keyboard Navigation & ARIA Patterns',
      ],
    },
    {
      group: 'React & Next.js',
      items: [
        'React Hooks (useState, useEffect, useReducer, useContext)',
        'Next.js App Router, Shared Layouts & Route Groups',
        'Dynamic ([id]) & Optional Catch-All ([[...slug]]) Routes',
        'URL-Based Search, Filter, Sort & Pagination (searchParams)',
        'Server Components, Client Components & Server Actions',
        'Caching (use cache) & On-Demand Revalidation',
        'Loading Skeletons, Suspense & Custom 404 / Error Pages',
        'Image, Font & Dynamic SEO Metadata Optimization',
      ],
    },
    {
      group: 'Tools & APIs',
      items: [
        'Tailwind CSS',
        'REST APIs, Parallel Fetch (Promise.all) & API Routes',
        'Real-Time WebSockets (Live Price Streams)',
        'Client State Persistence (localStorage)',
        'Git & GitHub Workflows',
        'Vercel Production Deployment',
      ],
    },
  ],
};

export const PORTFOLIO_PROJECTS = [
  {
    slug: 'crypto-pulse',
    title: 'CryptoPulse',
    tagline:
      'Cryptocurrency market dashboard tracking live spot prices, 24h market breadth, multi-timeframe charts, and personal portfolio returns.',
    category: 'Market & Portfolio App',
    year: '2026',
    accent: '#7c3aed',
    liveUrl: 'https://cryptodashboard-app.vercel.app/',
    repoUrl: 'https://github.com/Rob140/cryptodashboard',
    stack: ['Next.js 16', 'React 19', 'Tailwind CSS', 'WebSockets', 'REST API', 'SVG Charts'],
    highlights: [
      'Streams real-time price updates over Binance WebSockets with a pause/resume toggle and multi-currency display (USD, EUR, GBP).',
      'Server-cached market data with automatic API failover so pages stay available even during upstream rate limits.',
      'Interactive 7D/14D/30D SVG price chart, instant coin converter, watchlist, and portfolio tracker with allocation weights.',
    ],
  },
  {
    slug: 'nextshop',
    title: 'Haileab Shop',
    tagline:
      'Multi-department e-commerce storefront with URL-driven search and filters, server-cached product pages, and a persistent shopping cart.',
    category: 'E-Commerce Storefront',
    year: '2026',
    accent: '#2563eb',
    liveUrl: 'https://haileab-shop.vercel.app/',
    repoUrl: 'https://github.com/Rob140/nextshop',
    stack: ['Next.js 16', 'React 19', 'Tailwind CSS', 'REST API', 'useReducer', 'useContext'],
    highlights: [
      'Keeps search keywords, star-rating filters, sorting, and pagination in URL query parameters so every filtered view is bookmarkable.',
      'Handles department and subcategory hierarchies through an optional catch-all route with loading skeletons and custom 404 pages.',
      'Global cart built with useReducer and useContext, persisted to localStorage with stock caps and automatic shipping/tax totals.',
    ],
  },
];

export const LEARNING_JOURNEY = [
  {
    period: 'Foundations',
    title: 'HTML & Responsive CSS',
    text: 'Started with semantic HTML, Flexbox, CSS Grid, and mobile-first layouts by rebuilding multi-page interfaces from scratch.',
  },
  {
    period: 'Core Language',
    title: 'JavaScript & REST APIs',
    text: 'Focused on DOM events, array transformations, async/await, error handling, and working with real JSON APIs in smaller apps like a weather tracker and quiz app.',
  },
  {
    period: 'Component UI',
    title: 'React & State Architecture',
    text: 'Moved into reusable components, hooks, controlled forms, and predictable shared state using useReducer, useContext, and localStorage.',
  },
  {
    period: 'Full Framework',
    title: 'Next.js App Router & Tailwind CSS',
    text: 'Learned Server vs. Client Components, dynamic and catch-all routing, URL searchParams filtering, server caching, and built-in image/SEO optimization.',
  },
  {
    period: 'Recent Work',
    title: 'Shipping Production Apps',
    text: 'Built, debugged, and deployed Haileab Shop and CryptoPulse on Vercel with Git and GitHub version control.',
  },
];

export const TEAM_VALUES = [
  {
    step: '01',
    title: 'End-to-End Execution',
    text: 'I take features from layout and API wiring through error states, loading skeletons, and production deployment.',
  },
  {
    step: '02',
    title: 'Responsive & Accessible UI',
    text: 'I test every screen across mobile and desktop viewports, semantic HTML landmarks, and keyboard navigation.',
  },
  {
    step: '03',
    title: 'Self-Directed Debugging',
    text: 'Learning on my own taught me how to read official documentation, trace bugs systematically, and unblock myself.',
  },
  {
    step: '04',
    title: 'Clean Git Habits',
    text: 'I keep components focused, use clear commit messages, and look forward to learning fast through team code reviews.',
  },
];
